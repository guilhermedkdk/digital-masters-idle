import { fill, texts } from '@dmi/content'
import type { InvitedView } from '@dmi/protocol'
import { type FormEvent, useCallback, useRef, useState } from 'react'
import type { Api } from '../api'
import { formatNumber, PortraitArt, RemoveButton } from '../ui'
import type { Run } from './Game'
import { useLive } from './live'
import { Handle, handleOf, PlayerAccount, Presence } from './player'

const words = texts.ui.admin.allowlist

/**
 * The alpha's guest list in the admin panel: who signs in through Discord. An entry shows the
 * handle, lit once its player made an account, the note and that account, which a click opens and
 * where the note is rewritten; taking one off the list signs that player out.
 */
export function AllowlistTab(props: {
  api: Api
  run: Run
  say: (text: string) => void
  serverNow: () => number
}) {
  const { api, run, say } = props
  const [list, setList] = useState<InvitedView[] | null>(null)
  const [who, setWho] = useState('')
  const [note, setNote] = useState('')
  const [opened, setOpened] = useState<string | null>(null)
  const head = useRef<HTMLDivElement>(null)

  // An answer from before the owner's own change would undo it on the screen.
  const changes = useRef(0)
  const read = useCallback(async () => {
    const before = changes.current
    const answer = await api.allowlist()
    return before === changes.current ? answer : null
  }, [api])
  useLive(run, read, (answer) => answer && setList(answer), opened === null)

  const change = (next: InvitedView[]) => {
    changes.current += 1
    setList(next)
  }

  async function invite(event: FormEvent) {
    event.preventDefault()
    const next = await run(() => api.invite(who.trim(), note))
    if (!next) return
    // Named as the server stored it, which is not always as it was typed.
    const added = next.find(({ id }) => !list?.some((entry) => entry.id === id))
    change(next)
    setWho('')
    setNote('')
    if (added) say(fill(words.invited, { who: handleOf(added) }))
  }

  async function remove(entry: InvitedView) {
    const next = await run(() => api.uninvite(entry.id))
    if (!next) return
    change(next)
    say(fill(words.removed, { who: handleOf(entry) }))
  }

  async function rewrite(entry: InvitedView, text: string) {
    const next = await run(() => api.setInviteNote(entry.id, text))
    if (next) change(next)
    return next !== null
  }

  const open = (id: string) => {
    const scroller = head.current?.closest('.screen-scroll')
    if (scroller) scroller.scrollTop = 0
    setOpened(id)
  }
  const guest = list?.find(({ account }) => account !== null && account.id === opened)
  if (guest?.account) {
    return (
      <PlayerAccount
        api={api}
        run={run}
        account={guest.account.id}
        guest={guest}
        onNote={(text) => rewrite(guest, text)}
        onBack={() => setOpened(null)}
      />
    )
  }

  const now = props.serverNow()
  const joined = list?.filter(({ account }) => account !== null).length ?? 0
  return (
    <>
      <div className="admin-head" ref={head}>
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
            const name = handleOf(entry)
            const { account } = entry
            const who = (
              <span className="allowlist-who">
                <Handle entry={entry} />
                {entry.note ? <small>{entry.note}</small> : null}
              </span>
            )
            return (
              <li key={entry.id} className="allowlist-entry">
                {account ? (
                  <button
                    type="button"
                    className="allowlist-person"
                    aria-label={fill(texts.ui.admin.player.open, { nickname: account.nickname })}
                    onClick={() => open(account.id)}
                  >
                    {who}
                    <span className="allowlist-account">
                      <span>
                        <b>{account.nickname}</b>
                        <Presence lastSeenAt={account.lastSeenAt} now={now} />
                      </span>
                      <span className="allowlist-face">
                        <PortraitArt portrait={account.portrait} size={40} />
                      </span>
                    </span>
                  </button>
                ) : (
                  <span className="allowlist-person">{who}</span>
                )}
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
