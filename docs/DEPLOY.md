# Deploy

Como o jogo roda na internet. Há dois caminhos com o mesmo código:

- **Alfa grátis** (o de agora): Render roda o jogo, Supabase guarda o banco, Cloudflare fica na
  frente com o domínio. Só o domínio é pago.
- **VPS** (quando crescer): uma máquina própria sobe o `deploy/compose.yml`, servidor no Brasil e
  sempre ligado. Seções 1 a 9.

# Alfa grátis

```
jogador ──HTTPS──► Cloudflare (domínio, cache, proteção) ──► Render (site + API) ──► Supabase
```

- **Um processo só no Render:** a mesma API serve o site (`WEB_ROOT`), pela imagem
  `deploy/render.Dockerfile`. O `render.yaml` descreve o serviço e cada push na `main` com o CI verde
  publica sozinho.
- **O servidor dorme** depois de 15 minutos sem pedido e leva cerca de um minuto para acordar. Nada se
  perde: o farm é acertado pelo tempo que passou, no pedido seguinte. Uma aba visível pede a cada
  batalha e a cada 30 s, então com alguém jogando ele não dorme; o Worker `deploy/keepalive` o
  acorda a cada 10 minutos das 6h às 3h.
- **Render e Supabase ficam no leste dos EUA**, um ao lado do outro, porque cada pedido conversa com o
  banco várias vezes; do Brasil até lá são uns 120 ms.
- **Backup diário** pelo GitHub Actions (`.github/workflows/backup.yml`) no Cloudflare R2.

## A1. Supabase

1. Em [supabase.com/dashboard](https://supabase.com/dashboard), _New project_ `dmi`, região
   **East US (North Virginia)**, com senha forte do banco.
2. _Connect › Session pooler_: a URL do banco. O Render não chega no endereço direto, que é só IPv6.
3. _Project Settings › Database › SSL Configuration › Download certificate_.

O plano grátis pausa o projeto depois de 7 dias sem uso do banco; basta reativar no painel.

## A2. Render

1. Em [dashboard.render.com](https://dashboard.render.com), entre com o GitHub e use um workspace só
   do DMI: as 750 horas grátis do mês são por workspace, e quando acabam o Render suspende todos os
   serviços grátis dele até o mês seguinte.
2. _New › Blueprint_, escolha o repositório: ele lê o `render.yaml` e pede os valores:

   | Variável                | Valor                                                                                     |
   | ----------------------- | ----------------------------------------------------------------------------------------- |
   | `DATABASE_URL`          | a URL do Session pooler + `?sslmode=verify-full&sslrootcert=/etc/secrets/supabase-ca.crt` |
   | `DISCORD_CLIENT_ID`     | portal do Discord, aba OAuth2                                                             |
   | `DISCORD_CLIENT_SECRET` | idem                                                                                      |
   | `DISCORD_REDIRECT_URI`  | `https://SEU-DOMINIO/api/auth/discord/callback`                                           |
   | `OWNER_DISCORD_IDS`     | o seu ID do Discord (seção 4)                                                             |

3. No serviço, _Environment › Secret Files_: arquivo `supabase-ca.crt` com o conteúdo do certificado
   baixado do Supabase. Depois, _Manual Deploy_.
4. Confira `https://dmi-XXXX.onrender.com/api/health` (o endereço aparece no topo do serviço).

## A3. Cloudflare

Na conta que tem o domínio.

1. No Render, _Settings › Custom Domains_: adicione o domínio. Na Cloudflare, _DNS_: um `CNAME` `@`
   para o endereço `onrender.com` do serviço, **DNS only** (nuvem cinza) até o Render mostrar
   _Verified_ e o certificado; depois ligue o proxy (nuvem laranja). Sem ele o jogo funciona, mas a
   Cloudflare não guarda as imagens nem aplica as proteções abaixo. Confira pedindo duas vezes um
   arquivo de `/assets/` (o nome está no HTML da página): na segunda, `cf-cache-status` diz `HIT`.
2. _SSL/TLS_: modo _Full (strict)_; ligue _Always Use HTTPS_ e TLS mínimo 1.2.
3. Os itens 3 a 5 da seção 3 valem igual: nada que injete script, _Bot Fight Mode_ desligado,
   _Hotlink Protection_ e a regra de teto do `/api/`.
4. **R2:** bucket `dmi-backups`, com uma regra em _Settings › Object lifecycle rules_ que apaga
   objetos com mais de 7 dias, e um token _Object Read & Write_ só nele.
5. **Keepalive:** em `deploy/keepalive/wrangler.jsonc`, troque `SEU-DOMINIO`; depois, nessa pasta,
   `npx wrangler login` e `npx wrangler deploy`. Mudar o arquivo não muda nada sem novo deploy.

## A4. Discord

O mesmo da seção 4: o redirect `https://SEU-DOMINIO/api/auth/discord/callback` no portal.

## A5. Backup

No GitHub, _Settings › Secrets and variables › Actions_, crie:

| Segredo                | Valor                                        |
| ---------------------- | -------------------------------------------- |
| `BACKUP_DATABASE_URL`  | a URL do Session pooler + `?sslmode=require` |
| `R2_ACCOUNT_ID`        | o Account ID da Cloudflare                   |
| `R2_ACCESS_KEY_ID`     | do token do R2                               |
| `R2_SECRET_ACCESS_KEY` | do token do R2                               |
| `R2_BUCKET`            | `dmi-backups`                                |

Rode uma vez à mão em _Actions › Backup › Run workflow_ e confira o arquivo no bucket. O GitHub pausa
agendamentos de repositório público sem atividade por 60 dias.

Para restaurar, baixe o `.dump` pelo painel do R2 e, com o PostgreSQL 17 instalado no PC:

```bash
pg_restore --clean --if-exists --no-owner -d "URL-DO-SESSION-POOLER" dmi-AAAA-MM-DDTHHMMSSZ.dump
```

## A6. Convidados e atualizações

A lista de convidados é só pelo jogo, em **Opções › Admin** (seção 6): o Render grátis não abre
terminal. Atualizar é fazer merge na `main`; o Render publica sozinho quando o CI passa.

# VPS

```
jogador ──HTTPS──► Cloudflare ──túnel──► cloudflared ──► web (nginx) ──► api (Fastify) ──► postgres
                                                       site e sprites
```

- **Nenhuma porta fica aberta no servidor.** O tráfego entra só pelo Cloudflare Tunnel, que o
  `cloudflared` abre de dentro para fora. O IP do servidor fica escondido e o HTTPS é da Cloudflare.
- **Uma máquina só:** Hostinger VPS KVM 1 no Brasil (1 vCPU, 4 GB, Ubuntu 24.04 LTS).
- **Backup diário** do banco no Cloudflare R2, guardado por 7 dias.
- As migrations rodam sozinhas quando a API sobe.

## 1. O que contratar

| O quê            | Onde                                                                           | Observação                                    |
| ---------------- | ------------------------------------------------------------------------------ | --------------------------------------------- |
| VPS KVM 1        | [hostinger.com/br/hospedagem-vps](https://www.hostinger.com/br/hospedagem-vps) | servidor no Brasil, Ubuntu 24.04 sem painel   |
| Domínio          | Cloudflare Registrar                                                           | já comprado; o DNS fica na própria Cloudflare |
| Conta Cloudflare | a mesma que tem o domínio                                                      | túnel e R2 (o R2 pede cartão, 10 GB grátis)   |

O túnel só publica domínio da própria conta. Para gerenciar de outro login, convide-o em _Manage
Account › Members_ da conta do domínio, como Administrador.

## 2. Servidor

Na configuração do VPS, escolha o **servidor no Brasil**, o sistema **Ubuntu 24.04** puro (sem painel
nem aplicativo) e uma senha forte de root.

Entre como root uma vez e crie o usuário do dia a dia:

```bash
adduser dmi
usermod -aG sudo dmi
```

No seu PC (PowerShell), crie a chave se ainda não tiver (`ssh-keygen -t ed25519`), mande para o
servidor e confira que `ssh dmi@IP-DO-VPS` entra sem senha:

```powershell
type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh dmi@IP-DO-VPS "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
```

Depois, no servidor, feche a senha e o root em `/etc/ssh/sshd_config`:

```
PasswordAuthentication no
PermitRootLogin no
```

```bash
sudo systemctl restart ssh
sudo ufw allow OpenSSH
sudo ufw enable
sudo apt update && sudo apt install -y unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades
# Docker, pelo script oficial
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker dmi
# 2 GB de swap: folga para o build das imagens, que roda no próprio servidor
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile
sudo swapon /swapfile && echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

Saia e entre de novo para o grupo `docker` valer.

> O Docker abre as portas publicadas por fora do `ufw`. Por isso o `deploy/compose.yml` não publica
> nenhuma: se um dia publicar, o `nginx-realip.conf` passa a aceitar IP forjado.

## 3. Cloudflare

Tudo na conta que tem o domínio.

1. **SSL/TLS:** modo _Full_; ligue _Always Use HTTPS_ e TLS mínimo 1.2.
2. **Túnel:** Zero Trust › Networks › Tunnels › _Create a tunnel_ (cloudflared). Copie o token para o
   `TUNNEL_TOKEN`. Em _Public hostname_: o domínio, serviço `HTTP`, URL `web:8080`.
3. **Desligue** o que injeta script na página, porque a CSP do site bloqueia: _Rocket Loader_,
   _Email Address Obfuscation_ e a injeção automática do _Web Analytics_. Deixe o _Bot Fight Mode_
   desligado: ele desafia os pedidos que o jogo faz sozinho e trava a tela.
4. **Ligue** _Scrape Shield › Hotlink Protection_: outros sites não exibem nossas imagens.
5. **Teto contra enxurrada** (Security › WAF › Rate limiting rules, uma regra grátis): URI começa com
   `/api/`, 300 pedidos em 10 s por IP, bloquear por 10 s. É alto de propósito: operadoras de celular
   põem muita gente num IP só, e o limite fino fica na API, por sessão.
6. **R2:** crie o bucket `dmi-backups` e um token de API _Object Read & Write_ só nele. Anote o
   Account ID, o Access Key ID e o Secret.

## 4. Discord

No [portal de desenvolvedores](https://discord.com/developers/applications), na aplicação do jogo,
aba OAuth2: adicione o redirect `https://SEU-DOMINIO/api/auth/discord/callback` e copie o Client ID e
o Client Secret.

`OWNER_DISCORD_IDS` leva o seu ID do Discord (Configurações › Avançado › Modo desenvolvedor; depois,
clique no seu perfil › Copiar ID do usuário). Vários IDs vão separados por vírgula. Essas contas
entram sempre e são as únicas que veem **Opções › Admin** no site hospedado.

## 5. Primeira subida

```bash
git clone https://github.com/guilhermedkdk/digital-masters-idle.git ~/dmi
cd ~/dmi
cp deploy/.env.example deploy/.env
chmod 600 deploy/.env
nano deploy/.env          # preencha tudo; senha do banco: openssl rand -hex 32
docker compose -f deploy/compose.yml up -d --build
docker compose -f deploy/compose.yml ps
docker compose -f deploy/compose.yml logs -f api
```

Se o repositório for privado, gere uma chave só para o servidor (`ssh-keygen -t ed25519`), cadastre a
pública em GitHub › Settings › Deploy keys, só leitura, e clone por `git@github.com:...`.

## 6. Convidados do alfa

Entre com o seu Discord e abra **Opções › Admin**: a lista aceita o `@` da pessoa ou o ID, com uma
nota. Quem é tirado da lista perde a sessão na hora e não entra mais; a conta fica guardada e volta
com um convite novo. Quem já joga abre a própria conta ao clique: Digimon, ovos, itens, bits e o
Histórico dos últimos 30 dias, que começa na versão que trouxe o recurso. A lista também sai pelo
terminal:

```bash
docker compose -f deploy/compose.yml exec api node dist/allowlist.mjs add @fulano nota
docker compose -f deploy/compose.yml exec api node dist/allowlist.mjs list
docker compose -f deploy/compose.yml exec api node dist/allowlist.mjs remove @fulano
```

## 7. Backup

Rode uma vez à mão (`~/dmi/deploy/backup.sh`) e confira o arquivo no bucket. Depois agende com
`crontab -e`, às 3h30 de Brasília (o cron do servidor está em UTC):

```
30 6 * * * /home/dmi/dmi/deploy/backup.sh >> /home/dmi/backup.log 2>&1
```

Para restaurar, baixe o `.dump` pelo painel do R2, mande para o servidor (`scp`) e:

```bash
docker compose -f deploy/compose.yml exec -T postgres \
  pg_restore -U dmi -d dmi --clean --if-exists < dmi-AAAA-MM-DDTHHMMSSZ.dump
```

## 8. Atualizar

```bash
~/dmi/deploy/update.sh
```

Puxa a `main`, refaz só as imagens que mudaram e reinicia. A API fica alguns segundos fora enquanto
reinicia.

## 9. Antes de abrir ao público

- A página de privacidade está fora do ar no alfa fechado. Antes de abrir, preencher no texto dela
  (`packages/content/src/texts.ts`, `privacy`) o responsável, o contato e o prazo dos registros, e
  devolver a página e os links (docs/SPEC.md, Conta e acesso). Os logs dos containers giram por tamanho: até 5 arquivos de 20 MB.
- Decidir se o repositório fica privado. Público, qualquer um lê o código e baixa as sprites pelo
  GitHub.

## Quando crescer

1. Plano maior na Hostinger (KVM 2 ou 4), sem mudar nada no compose.
2. Postgres numa máquina ou serviço próprio; a API passa a apontar o `DATABASE_URL` para lá.
3. Mais de uma API: o limite de pedidos sai da memória do processo (Redis no `@fastify/rate-limit`).
