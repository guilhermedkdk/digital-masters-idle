# Digital Masters Idle

Jogo idle de navegador no mundo de Digimon, projeto de fã. O que o jogo faz está em
[`docs/SPEC.md`](docs/SPEC.md) e como o código se organiza em [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).
Como o trabalho se divide entre desenvolvimento e game design, para pessoas e agentes, está no
[`AGENTS.md`](AGENTS.md).

## Requisitos

- Node 24 e pnpm 10 (`corepack enable` instala a versão do `package.json`)
- Docker, para o PostgreSQL de desenvolvimento e para subir o sistema inteiro

## Desenvolvimento

```powershell
pnpm install
pnpm db:up
pnpm dev
```

O site abre em http://localhost:5173 e encaminha `/api` para o servidor em http://localhost:3000.
`.env.example` lista as variáveis; copie para `.env` só se quiser mudar algum padrão.

| Comando                       | O que faz                                                       |
| ----------------------------- | --------------------------------------------------------------- |
| `pnpm check`                  | Biome, type-check de todos os pacotes e todos os testes         |
| `pnpm format`                 | Corrige formatação e organiza imports                           |
| `pnpm build`                  | Gera o site (`apps/web/dist`) e o servidor (`apps/server/dist`) |
| `pnpm db:up` / `pnpm db:down` | Sobe ou para só o PostgreSQL                                    |

## Convidados do alfa

Pelo Discord só entra quem está na lista de convidados, pelo `@` ou pelo ID. Quem sai da lista perde
a sessão e a entrada; a conta fica guardada. Para convidar:

```bash
pnpm allowlist add @fulano amigo do time
pnpm allowlist list
pnpm allowlist remove @fulano
```

No jogo, a mesma lista fica em **Opções › Admin › Convidados**. No site hospedado ela abre só para as
contas do Discord em `OWNER_DISCORD_IDS`, que entram sempre. Clicar em quem já joga abre a conta dele,
só para olhar, com o Histórico do que fez.

No desenvolvimento, `DEV_LOGIN=true` no `.env` libera `POST /api/auth/dev`, que entra sem Discord. O
servidor recusa `DEV_LOGIN` com `NODE_ENV=production`.

## Painel de admin

Com `ADMIN_TOOLS=true` no `.env`, o servidor abre os atalhos de `/api/admin` e o jogo mostra **Admin**
nas Opções com as abas Relógio (chefe agora ou em instantes, ausência, cota offline, chocar agora),
Conta (nível, Tamers, chefes vencidos, conta de teste), Digimon (adicionar, mudar grade, nível e
tamanho, tirar), Ovos, Recursos (bits, itens, DNA) e Convidados. A conta de teste descartável entra
na hora; o apelido dela (`teste_…`) serve depois como usuário no login de desenvolvimento. As listas
saem do conteúdo, então espécie, linha, mapa ou chip novo aparece no painel sem mudar código. O
servidor recusa `ADMIN_TOOLS` com `NODE_ENV=production`; lá o painel só tem a aba Convidados.

## Só com Docker

```powershell
docker compose up --build
```

Abre em http://localhost:8080: nginx serve o site e encaminha `/api` para o servidor.

## Arte

A arte original fica em `assets/`, fora do git. O jogo usa só os sprites preparados a partir dela
(`docs/ARCHITECTURE.md`, seção Assets).
