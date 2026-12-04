// Data for the MFGA Pro Bowl page (East vs West all-star game).
// The game itself is scored on a separate ESPN league - set SCOREBOARD_URL
// once it exists, and fill in FINAL_SCORE after the game.

export const SCOREBOARD_URL = "https://fantasy.espn.com/football/team?leagueId=1408676568&teamId=1&seasonId=2026" // leave empty to hide the Watch Live button

/** Set after the game, e.g. { east: 142.36, west: 128.9 }. Leave null until then. */
export const FINAL_SCORE: { east: number; west: number } | null = null

export const POSITIONS = ["QB", "RB", "WR", "TE", "D/ST", "K"] as const
export type Position = (typeof POSITIONS)[number]

/** Positions whose players are announced. Everything else shows as TBA. Add positions here to reveal them. */
export const REVEALED: Position[] = ["QB", "RB", "WR", "TE", "D/ST", "K"]
export const isRevealed = (pos: Position) => REVEALED.includes(pos)
export const fullyRevealed = () => POSITIONS.every(isRevealed)

export const STARTERS:Record<Position, number> = { QB: 2, RB: 2, WR: 2, TE: 2, "D/ST": 1, K: 1 }

/** Add `starter: true` to a player once their coach confirms they start - their name turns gold. */
export type ProBowlPlayer = { pos: Position; name: string; team: string; starter?: boolean }

export type VoteRow = { name: string; first: number; second: number; third: number; coach?: boolean }

export type ProBowlSide = {
  key: "east" | "west"
  label: string
  accent: string
  coach: { name: string; team: string }
  /** Every MFGA team in the division, so teams with 0 selections still show. */
  teams: string[]
  players: ProBowlPlayer[]
  votes: VoteRow[]
}

export const EAST: ProBowlSide = {
  key: "east",
  label: "East",
  accent: "#1A4A7A",
  coach: { name: "Miles Hughes", team: "Beer / Pavel Dorofeyev" },
  teams: ["Gc7de", "Pakistan Bombers", "Beer", "Mount Olympus", "Chicago Zestiest", "Fort Bragg", "Starving Ethiopians"],
  players: [
    { pos: "QB", name: "Dak Prescott", team: "Mount Olympus" },
    { pos: "QB", name: "C.J. Stroud", team: "Beer" },
    { pos: "QB", name: "Patrick Mahomes", team: "Fort Bragg" },
    { pos: "QB", name: "Jayden Daniels", team: "Pakistan Bombers" },
    { pos: "RB", name: "Chuba Hubbard", team: "Pakistan Bombers" },
    { pos: "RB", name: "Christian McCaffrey", team: "Mount Olympus" },
    { pos: "RB", name: "Bijan Robinson", team: "Pakistan Bombers" },
    { pos: "RB", name: "James Cook III", team: "Beer" },
    { pos: "WR", name: "DeVonta Smith", team: "Gc7de" },
    { pos: "WR", name: "Amon-Ra St. Brown", team: "Beer" },
    { pos: "WR", name: "Zay Flowers", team: "Gc7de" },
    { pos: "WR", name: "Mike Evans", team: "Chicago Zestiest" },
    { pos: "TE", name: "Trey McBride", team: "Pakistan Bombers" },
    { pos: "TE", name: "Isaiah Likely", team: "Gc7de" },
    { pos: "TE", name: "Harold Fannin Jr.", team: "Beer" },
    { pos: "TE", name: "T.J. Hockenson", team: "Mount Olympus" },
    { pos: "D/ST", name: "Steelers D/ST", team: "Chicago Zestiest" },
    { pos: "D/ST", name: "Seahawks D/ST", team: "Beer" },
    { pos: "D/ST", name: "Buccaneers D/ST", team: "Gc7de" },
    { pos: "K", name: "Cam Little", team: "Gc7de" },
    { pos: "K", name: "Tyler Bass", team: "Fort Bragg" },
  ],
  votes: [
    { name: "Miles Hughes", first: 2, second: 0, third: 1, coach: true },
    { name: "Lucas Fawcett", first: 1, second: 2, third: 0 },
    { name: "Liam Hughes", first: 1, second: 2, third: 0 },
    { name: "Zach Ehrig", first: 1, second: 1, third: 1 },
    { name: "Steve Cerquone", first: 1, second: 0, third: 0 },
    { name: "Evan Brockway", first: 0, second: 0, third: 3 },
    { name: "Harrison Bragg", first: 0, second: 1, third: 0 },
  ],
}

export const WEST: ProBowlSide = {
  key: "west",
  label: "West",
  accent: "#2D8B4E",
  coach: { name: "Matt Gingrich", team: "Doob's Agency" },
  teams: ["I Heart Gingers", "Doob's Agency", "Englewood", "Watermark", "Pluto", "VancouverPanties", "Amon Ra Dawgin"],
  players: [
    { pos: "QB", name: "Joe Burrow", team: "Doob's Agency" },
    { pos: "QB", name: "Brock Purdy", team: "Englewood" },
    { pos: "QB", name: "Josh Allen", team: "Pluto" },
    { pos: "QB", name: "Caleb Williams", team: "Watermark" },
    { pos: "RB", name: "Jahmyr Gibbs", team: "Watermark" },
    { pos: "RB", name: "Kenneth Walker III", team: "Doob's Agency" },
    { pos: "RB", name: "Bucky Irving", team: "Doob's Agency" },
    { pos: "RB", name: "D'Andre Swift", team: "Watermark" },
    { pos: "WR", name: "Jaxon Smith-Njigba", team: "Englewood" },
    { pos: "WR", name: "CeeDee Lamb", team: "VancouverPanties" },
    { pos: "WR", name: "Ja'Marr Chase", team: "I Heart Gingers" },
    { pos: "WR", name: "Tee Higgins", team: "I Heart Gingers" },
    { pos: "TE", name: "Brock Bowers", team: "Englewood" },
    { pos: "TE", name: "George Kittle", team: "I Heart Gingers" },
    { pos: "TE", name: "Travis Kelce", team: "Pluto" },
    { pos: "TE", name: "Sam LaPorta", team: "I Heart Gingers" },
    { pos: "D/ST", name: "Vikings D/ST", team: "VancouverPanties" },
    { pos: "D/ST", name: "49ers D/ST", team: "Englewood" },
    { pos: "D/ST", name: "Broncos D/ST", team: "I Heart Gingers" },
    { pos: "K", name: "Ka'imi Fairbairn", team: "Pluto" },
    { pos: "K", name: "Chase McLaughlin", team: "Watermark" },
  ],
  votes: [
    { name: "Matt Gingrich", first: 2, second: 3, third: 0, coach: true },
    { name: "Shrey", first: 2, second: 0, third: 0 },
    { name: "Drew Flynn", first: 0, second: 2, third: 2 },
    { name: "Preston", first: 1, second: 0, third: 1 },
    { name: "Carter Cole", first: 1, second: 0, third: 1 },
    { name: "Josh P", first: 0, second: 0, third: 1 },
    { name: "Andrew Grossman", first: 0, second: 0, third: 0 },
  ],
}

export const votePoints = (v: VoteRow) => v.first * 5 + v.second * 3 + v.third

/** Players contributed per MFGA team, counted from the roster so it can't drift. */
export function teamCounts(side: ProBowlSide) {
  return side.teams
    .map((team) => ({ team, count: side.players.filter((p) => p.team === team).length }))
    .sort((a, b) => b.count - a.count)
}
