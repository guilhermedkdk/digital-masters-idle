import { fill, texts } from '@dmi/content'
import type { InvitedView } from '@dmi/protocol'
import { type FormEvent, useEffect, useState } from 'react'
import type { Api } from '../api'
import { ArtIcon, DiscordMark, formatNumber, RemoveButton } from '../ui'
import type { Run } from './Game'

const words = texts.ui.admin.allowlist

const nameOf = (entry: InvitedView) =>
  entry.username ? `@${entry.username}` : (entry.discordId ?? '')

/**
 * The alpha's guest list in the admin panel: who signs in through Discord. An entry shows the
 * handle, the note and the account its player made; taking one off the list signs that player out.
 */
export function AllowlistTab(props: { api: Api; run: Run; say: (text: string) => void }) {
  const { api, run, say } = props
  const [list, setList] = useState<InvitedView[] | null>(null)
  const [who, setWho] = useState('')
  const [note, setNote] = useState('')

  useEffect(() => {
    let live = true
    void run(() => api.allowlist()).then((answer) => {
      if (live && answer) setList(answer)
    })
    return () => {
      live = false
    }
  }, [api, run])

  async function invite(event: FormEvent) {
    event.preventDefault()
    const next = await run(() => api.invite(who.trim(), note))
    if (!next) return
    // Named as the server stored it, which is not always as it was typed.
    const added = next.find(({ id }) => !list?.some((entry) => entry.id === id))
    setList(next)
    setWho('')
    setNote('')
    if (added) say(fill(words.invited, { who: nameOf(added) }))
  }

  async function remove(entry: InvitedView) {
    const next = await run(() => api.uninvite(entry.id))
    if (!next) return
    setList(next)
    say(fill(words.removed, { who: nameOf(entry) }))
  }

  const joined = list?.filter(({ nickname }) => nickname !== null).length ?? 0
  return (
    <>
      <div className="admin-head">
        <h3>{words.title}</h3>
        {list?.length ? (
          <p className="numeric">
            {fill(words.joined, {
              joined: formatNumber(joined),
              count: formatNumber(list.length),
            })}
          </p>
        ) : null}
      </div>
      <form className="allowlist-add" onSubmit={invite}>
        <input
          className="admin-search"
          value={who}
          placeholder={words.who}
          aria-label={words.who}
          maxLength={40}
          autoCapitalize="none"
          autoComplete="off"
          spellCheck={false}
          required
          onChange={(event) => setWho(event.target.value)}
        />
        <input
          className="admin-search"
          value={note}
          placeholder={words.note}
          aria-label={words.note}
          maxLength={60}
          autoComplete="off"
          onChange={(event) => setNote(event.target.value)}
        />
        <button className="button button-primary" type="submit" disabled={!who.trim()}>
          {words.invite}
        </button>
      </form>
      {list && list.length === 0 ? <p className="admin-empty">{words.empty}</p> : null}
      {list?.length ? (
        <ul className="allowlist-entries">
          {list.map((entry) => {
            const name = nameOf(entry)
            return (
              <li key={entry.id} className="allowlist-entry" data-joined={entry.nickname !== null}>
                <span className="allowlist-mark">
                  <DiscordMark size={18} />
                </span>
                <span className="allowlist-who">
                  <b className={entry.username ? undefined : 'numeric'}>{name}</b>
                  {entry.note ? <small title={entry.note}>{entry.note}</small> : null}
                </span>
                {entry.nickname ? (
                  <span
                    className="allowlist-account"
                    title={fill(words.playsAs, { nickname: entry.nickname })}
                  >
                    <ArtIcon name="account" size={22} />
                    <span className="visually-hidden">
                      {fill(words.playsAs, { nickname: entry.nickname })}
                    </span>
                    <span aria-hidden="true">{entry.nickname}</span>
                  </span>
                ) : null}
                <RemoveButton
                  label={fill(words.remove, { who: name })}
                  confirm={words.confirm}
                  cancel={texts.ui.admin.cancel}
                  onRemove={() => void remove(entry)}
                />
              </li>
            )
          })}
        </ul>
      ) : null}
    </>
  )
}
