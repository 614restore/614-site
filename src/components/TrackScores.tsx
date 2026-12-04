import { Trophy } from 'lucide-react'
import type { DayScores } from '@/lib/offthepage/scores'

type Labels = { best: string; anonymous: string; empty: string; bestAria: (score: number) => string; more: (count: number) => string }

/** One track's card on the High Score page: the best score marked at the top, then every other post by score. */
export default function TrackScores({ title, scores, labels }: { title: string; scores: DayScores; labels: Labels }) {
  const [best, ...rest] = scores.posts
  return (
    <div className="rounded-2xl border border-steel-200 p-5">
      <p className="text-sm font-semibold text-steel-500">{title}</p>
      {best ? (
        <>
          <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#d6fa29] px-2 py-0.5 text-xs font-bold text-[#1b1030]">
            <Trophy className="w-3.5 h-3.5" aria-hidden /> {labels.best}
          </p>
          <p className="mt-1 text-5xl font-heading font-bold text-[#3a1660]" aria-label={labels.bestAria(best.score)}>{best.score}</p>
          <p className="mt-1 text-steel-600">{best.nick || labels.anonymous}</p>
          {rest.length > 0 && (
            <ol start={2} className="mt-4 border-t border-steel-200 pt-3 space-y-1 text-sm">
              {rest.map((post, i) => (
                <li key={i} className="flex items-baseline gap-2">
                  <span className="w-5 text-right text-steel-400">{i + 2}.</span>
                  <span className="flex-1 truncate text-steel-600">{post.nick || labels.anonymous}</span>
                  <span className="font-semibold text-[#3a1660]">{post.score}</span>
                </li>
              ))}
            </ol>
          )}
          {scores.total > scores.posts.length && (
            <p className="mt-2 text-xs text-steel-500">{labels.more(scores.total - scores.posts.length)}</p>
          )}
        </>
      ) : (
        <p className="mt-3 text-steel-500">{labels.empty}</p>
      )}
    </div>
  )
}
