import type { Metadata } from "next"
import { SiteHeader } from "@/components/home/site-header"
import { SiteFooter } from "@/components/home/site-footer"
import { SubNav } from "@/components/home/sub-nav"
import { SectionHeading } from "@/components/home/section-heading"
import {
  EAST,
  WEST,
  FINAL_SCORE,
  POSITIONS,
  fullyRevealed,
  isRevealed,
  SCOREBOARD_URL,
  STARTERS,
  teamCounts,
  votePoints,
  type ProBowlSide,
} from "@/lib/pro-bowl"

export const metadata: Metadata = {
  title: "Pro Bowl - MFGA",
  description: "MFGA Pro Bowl - East vs West All-Star Showdown.",
}

const GOLD = "#D4A017"

function FinalScore() {
  if (!FINAL_SCORE) return null
  const eastWon = FINAL_SCORE.east > FINAL_SCORE.west
  const westWon = FINAL_SCORE.west > FINAL_SCORE.east
  return (
    <div className="mb-8 rounded-xl border border-gold/40 bg-white/[0.03] p-6 text-center">
      <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-gold">Final</p>
      <div className="mt-3 flex items-center justify-center gap-6 font-display text-4xl font-bold md:text-6xl">
        <span style={{ color: eastWon ? "#fff" : "#ffffff80" }}>
          <span className="block text-sm tracking-widest" style={{ color: EAST.accent }}>EAST</span>
          {FINAL_SCORE.east.toFixed(2)}
        </span>
        <span className="text-2xl text-white/30">-</span>
        <span style={{ color: westWon ? "#fff" : "#ffffff80" }}>
          <span className="block text-sm tracking-widest" style={{ color: WEST.accent }}>WEST</span>
          {FINAL_SCORE.west.toFixed(2)}
        </span>
      </div>
    </div>
  )
}

function RosterColumn({ side }: { side: ProBowlSide }) {
  return (
    <div
      className="overflow-hidden rounded-xl border bg-white/[0.02]"
      style={{ borderColor: `${side.accent}80` }}
    >
      <div className="px-5 py-5" style={{ backgroundColor: side.accent }}>
        <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-white">
          {side.label} All-Stars
        </h2>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-sm text-white/90">
            Coach: <span className="font-semibold text-white">{side.coach.name}</span>
            <span className="text-white/70"> - {side.coach.team}</span>
          </span>
        </div>
      </div>

      <div className="divide-y divide-white/5">
        {POSITIONS.map((pos) => {
          const players = side.players.filter((p) => p.pos === pos)
          return (
            <div key={pos} className="px-5 py-4">
              <div className="mb-2 flex items-baseline justify-between">
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em]" style={{ color: GOLD }}>
                  {pos}
                </h3>
                <span className="text-xs text-white/40">Starts {STARTERS[pos]}</span>
              </div>
              <ul className="space-y-1.5">
                {players.map((p, i) =>
                  isRevealed(pos) ? (
                    <li key={p.name} className="flex items-center justify-between gap-3 text-sm">
                      <span
                        className={`flex items-center gap-2 ${p.starter ? "font-bold" : "font-medium"}`}
                        style={{ color: p.starter ? GOLD : "#fff" }}
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: side.accent }} />
                        {p.name}
                      </span>
                      <span className="text-right text-xs text-white/50">{p.team}</span>
                    </li>
                  ) : (
                    <li key={`tba-${i}`} className="flex items-center gap-2 text-sm font-medium tracking-widest text-white/35">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/20" />
                      TBA
                    </li>
                  ),
                )}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function VoteTable({ side }: { side: ProBowlSide }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
      <div className="px-4 py-3" style={{ borderBottom: `2px solid ${side.accent}` }}>
        <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">{side.label} Voting</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left font-display text-[11px] uppercase tracking-widest text-white/50">
              <th className="px-4 py-2 font-semibold">Manager</th>
              <th className="px-2 py-2 text-right font-semibold">Pts</th>
              <th className="px-2 py-2 text-right font-semibold">1st</th>
              <th className="px-2 py-2 text-right font-semibold">2nd</th>
              <th className="px-4 py-2 text-right font-semibold">3rd</th>
            </tr>
          </thead>
          <tbody>
            {side.votes.map((v) => (
              <tr
                key={v.name}
                className="border-t border-white/5"
                style={v.coach ? { backgroundColor: `${side.accent}33` } : undefined}
              >
                <td className="px-4 py-2 text-white">
                  {v.name}
                  {v.coach && (
                    <span
                      className="ml-2 rounded px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest"
                      style={{ backgroundColor: GOLD, color: "#0A0A0A" }}
                    >
                      Coach
                    </span>
                  )}
                </td>
                <td className="px-2 py-2 text-right font-semibold text-white">{votePoints(v)}</td>
                <td className="px-2 py-2 text-right text-white/70">{v.first}</td>
                <td className="px-2 py-2 text-right text-white/70">{v.second}</td>
                <td className="px-4 py-2 text-right text-white/70">{v.third}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-white/5 px-4 py-2 text-xs text-white/50">Tiebreaker: most first place votes</p>
    </div>
  )
}

function RepresentationCard({ side }: { side: ProBowlSide }) {
  const counts = teamCounts(side)
  const max = Math.max(...counts.map((c) => c.count), 1)
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <h3 className="mb-3 font-display text-lg font-bold uppercase tracking-wide text-white">{side.label}</h3>
      <ul className="space-y-2">
        {counts.map(({ team, count }) => (
          <li key={team} className="grid grid-cols-[minmax(0,9rem)_1fr_1.5rem] items-center gap-3 text-sm">
            <span className="truncate text-white/80">{team}</span>
            <span className="h-2 overflow-hidden rounded-full bg-white/5">
              <span
                className="block h-full rounded-full"
                style={{ width: `${(count / max) * 100}%`, backgroundColor: side.accent }}
              />
            </span>
            <span className="text-right font-semibold text-white">{count}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ProBowlPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <SiteHeader />
      <SubNav />

      <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
        <FinalScore />

        <section className="mb-10 text-center">
          <h1 className="font-display text-5xl font-bold uppercase leading-[0.9] tracking-tight text-balance text-white md:text-6xl">
            MFGA <span className="text-gold">Pro Bowl</span> - <span style={{ color: EAST.accent }}>East</span> vs{" "}
            <span style={{ color: WEST.accent }}>West</span>
          </h1>
          <p className="mt-4 font-display text-lg uppercase tracking-[0.3em] text-white/60">All-Star Showdown</p>
          {SCOREBOARD_URL && (
          <a
            href={SCOREBOARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-lg px-10 py-4 font-display text-lg font-bold uppercase tracking-[0.2em] shadow-lg transition-transform hover:scale-[1.03]"
            style={{ backgroundColor: GOLD, color: "#0A0A0A", boxShadow: `0 0 30px ${GOLD}55` }}
          >
            Watch Live Scoreboard
          </a>
          )}
          <p className="mt-4 text-sm text-white/50">
            Each side starts 2 QB, 2 RB, 2 WR, 2 TE, 1 D/ST and 1 K. The coach picks the starters from the full
            roster.
          </p>
          <p className="mt-2 text-sm text-white/50">
            Starters are shown in <span className="font-bold text-gold">gold</span> and will be added as coaches set
            their lineups.
          </p>
        </section>

        <section className="mb-16 grid gap-6 md:grid-cols-2">
          <RosterColumn side={EAST} />
          <RosterColumn side={WEST} />
        </section>

        {/* Hidden until every position is revealed - the counts would give away the TBA picks. */}
        {fullyRevealed() && (
          <section className="mb-16">
            <SectionHeading title="Team Representation" />
            <div className="grid gap-6 md:grid-cols-2">
              <RepresentationCard side={EAST} />
              <RepresentationCard side={WEST} />
            </div>
          </section>
        )}

        <section className="mb-16">
          <SectionHeading title="Coach Vote Results" />
          <div className="grid gap-6 md:grid-cols-2">
            <VoteTable side={EAST} />
            <VoteTable side={WEST} />
          </div>
        </section>

        <section>
          <SectionHeading title="Selection Criteria" />
          <p className="max-w-3xl text-pretty leading-relaxed text-white/70">
            Pro Bowl selections based on ESPN average fantasy points per game through Week 13. Coaches selected by
            league-wide player vote with tiebreaker going to most first place votes. Voting scored at 5 points for 1st
            place, 3 points for 2nd place, 1 point for 3rd place.
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
