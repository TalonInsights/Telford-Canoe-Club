import { Users } from 'lucide-react'

import { formatTime } from '@/lib/format'
import { Badge } from '@/components/ui/badge'

/**
 * Who is at Jackfield today.
 *
 * The week's board answers "when could I go down?"; this answers the question
 * members actually ask on the day, which is "is anybody there now?". It leads
 * the page for that reason.
 *
 * Only ever rendered behind the members-only gate, and it shows the same
 * first-name-plus-initial the rest of the feature does: the table never stores
 * a full name to begin with.
 */

type TodaySession = {
  id: string
  startsAt: string
  endsAt: string
  note: string | null
  who: string
  isMine: boolean
}

export function OnSiteToday({ sessions }: { sessions: TodaySession[] }) {
  const count = sessions.length

  return (
    <section
      aria-labelledby="on-site-today"
      className="rounded-xl border border-river/40 bg-foam p-5"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Users aria-hidden="true" className="size-5 text-river" />
        <h2 id="on-site-today" className="text-lg">
          On site today
        </h2>
        {count > 0 && (
          <Badge variant="success">
            {count === 1 ? '1 member' : `${count} members`}
          </Badge>
        )}
      </div>

      {count === 0 ? (
        <p className="mt-2 text-sm text-ink-muted">
          Nobody has put their name up for today yet. If you are heading down, say so below and
          others can join you.
        </p>
      ) : (
        <>
          <p className="mt-2 text-sm text-ink-muted">
            {count === 1
              ? 'One member expects to be at Jackfield today.'
              : `${count} members expect to be at Jackfield today.`}
          </p>
          <ul className="mt-3 grid gap-2">
            {sessions.map((session) => (
              <li
                key={session.id}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-stone bg-card px-3 py-2 text-sm"
              >
                <span className="font-medium text-ink">{session.who}</span>
                {session.isMine && <span className="text-micro text-river">you</span>}
                <span className="text-ink-muted">
                  {formatTime(session.startsAt)} to {formatTime(session.endsAt)}
                </span>
                {session.note && (
                  <span className="w-full text-micro text-ink-muted sm:w-auto">{session.note}</span>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
