import React, { useState, useEffect } from 'react'
import { ConferenceLogo } from './conferenceLogo'

const MEDAL = ['🥇', '🥈', '🥉']

export const TEAM_ESPN_IDS = {
  'Indiana': 84, 'Boise St': 68, 'Toledo': 2649, 'Clemson': 228,
  'Louisiana': 309, 'UCF': 2116, 'Mississippi St': 344, 'Michigan St': 127,
  'Miami': 2390, 'Vanderbilt': 238, 'Cincinnati': 2132, 'Cal': 25,
  'Texas St': 326, 'Florida': 57, 'Bowling Green': 189, 'UCLA': 26,
  'Ohio St': 194, 'Duke': 150, 'NC St': 152, 'USF': 58,
  'Memphis': 235, 'Kansas St': 2306, 'Boston College': 103, 'South Carolina': 2579,
  'UTSA': 2636, 'USC': 30, 'LSU': 99, 'Baylor': 239,
  'Liberty': 2335, 'San Jose St': 23, 'Northern Illinois': 2459, 'Virginia Tech': 259,
  'Ole Miss': 145, 'BYU': 252, 'Oklahoma': 201, 'Michigan': 130,
  'Stanford': 24, 'Auburn': 2, 'Wisconsin': 275, 'Colorado': 38,
  'James Madison': 256, 'Jacksonville St': 55, 'Texas A&M': 245, 'Navy': 2426,
  'Minnesota': 135, 'Notre Dame': 87, 'Georgia Tech': 59, 'West Virginia': 277,
  'Georgia': 61, 'Ohio': 195, 'Hawaii': 62, 'Iowa St': 66,
  'Nebraska': 158, 'Florida St': 52, 'Kansas': 2305, 'South Alabama': 6,
  'Houston': 248, 'Iowa': 2294, 'Missouri': 142, 'Arizona St': 9,
  'UTEP': 2472, 'Syracuse': 183, 'Colorado St': 36, 'Arkansas': 8,
  'Texas Tech': 2641, 'Oregon': 2483, 'Tulane': 2655, 'UNLV': 2439,
  'Louisiana Tech': 2348, 'Pitt': 221, 'Tennessee': 2633, 'Buffalo': 2084,
  'Utah': 254, 'Louisville': 97, 'Troy': 2653, 'Fresno St': 278,
  'Penn St': 213, 'Kentucky': 96, 'App St': 2026, 'Marshall': 276,
  'Texas': 251, 'TCU': 2628, 'Washington': 264, 'SMU': 2567,
  'Washington St': 265, 'Arizona': 12, 'Coastal Carolina': 324, 'Oregon St': 204,
  'Alabama': 333, 'Illinois': 356, 'Miami OH': 193, 'Western Kentucky': 98,
  'Georgia Southern': 290, 'Air Force': 2005, 'UNC': 153, 'Oklahoma St': 197,
  'Southern Miss': 2572, 'Army': 349, 'Purdue': 2509,
  'Utah St': 328, 'Rice': 242, 'Wyoming': 2751, 'Western Michigan': 2711,
  'Virginia': 258, 'Kennesaw St': 338,
  'San Diego St': 21, 'Northwestern': 77, 'Wake Forest': 154,
  'North Texas': 249, 'East Carolina': 151, 'Old Dominion': 295,
  'Maryland': 120, 'Rutgers': 164, 'New Mexico': 167,
  'Central Michigan': 2117, 'UAB': 5,
  'New Mexico St': 2464, 'Sam Houston': 2698,
  'Tarleton St': 2623, 'Montana': 2447, 'Chattanooga': 2065,
  'Gardner Webb': 2261, 'Sacred Heart': 2678, 'Stony Brook': 2754,
  'Duquesne': 2226, 'East Tennessee St': 2229,
  'SE Louisiana': 2449, 'Alabama A&M': 2006,
  'Alcorn St': 2029, 'Prairie View A&M': 2546, 'McNeese St': 2341,
  'Alabama St': 2016, 'North Carolina A&T': 2502, 'Idaho': 231,
  'Montana St': 202, 'Missouri St': 2415, 'Murray St': 2453,
  'Rhode Island': 311, 'Abilene Christian': 2032, 'Austin Peay': 2046,
  'Davidson': 2197, 'Lehigh': 119, 'Maine': 160, 'Lafayette': 113,
  'Bucknell': 70, 'UC Davis': 2198, 'North Dakota St': 2803,
  'Tennessee St': 2634, 'Massachusetts': 166, 'Mercer': 2433,
  'Morgan St': 2450, 'Texas Southern': 2638, 'Portland St': 292,
  'Mississippi Valley St': 2440,
  // Corrected/additional FCS and non-Power opponents
  'Florida International': 2247,
  'Eastern Michigan': 2169,
  'Nevada': 2429,
  'Delaware': 41, 'Fordham': 48, 'Connecticut': 79,
  'Hampton': 218, 'Illinois St': 233, 'Rhode Island': 311,
  'Louisiana Monroe': 2382, 'UL Monroe': 2382, 'New Hampshire': 2460,
  'Drake': 2199, 'Jacksonville': 2681,
  // FCS and non-Power opponents — complete list
  'Bucknell': 2083,
  'East Tennessee St': 2193,
  'Florida A&M': 50,
  'Chattanooga': 93,
  'Northern Colorado': 2458,
  'SE Louisiana': 2449, 'Southeastern Louisiana': 2449,
  'Middle Tennessee': 2393,
  'Sam Houston': 2534,
  'Eastern Washington': 331,
  'Colgate': 2184,
  'Cal Poly': 16,
  'Wofford': 2241,
  'Tulsa': 2630,
  'Monmouth': 2405,
  'Merrimack': 2394,
  'Samford': 2073,
  'Idaho': 231,
  'Montana St': 2330,
  'North Carolina A&T': 2452,
  'McNeese St': 2390,
  'Abilene Christian': 2000,
  'Tarleton St': 2623,
  'Duquesne': 2226,
  'Kent State': 2309,
  'SE Louisiana': 2449, 'Alabama A&M': 2006,
  'North Dakota': 2805,
  'North Dakota St': 2803,
  'Sacramento St': 2725,
  'Portland St': 292,
  'McNeese': 2377, 'McNeese St': 2377, 'North Carolina A&T': 155, 'Texas St': 326, 'Texas State': 326,
  'Western Carolina': 2717,
  'Bryant': 2863, 'Ball State': 2050,
  'Prairie View A&M': 2504,
  'NC Central': 2428, 'North Carolina Central': 2428,
  'Virginia': 258,
  'Northern Iowa': 2535,
  'Harvard': 108,
  'Tennessee Tech': 2635,
  'Indiana St': 2210,
  'Nevada': 2429,
  'New Mexico St': 2464,
  'Mississippi Valley St': 2440,
  'Georgia Southern': 290,
  'North Carolina A&T': 2452,
  'Wisconsin': 275,
  'Eastern Michigan': 2169,
  'Florida International': 2247,
  'Rhode Island': 311,
  'Maine': 160,
  'Lafayette': 113,
  'Lehigh': 119,
  'Connecticut': 79,
  // Remaining unknown IDs from schedules
  'Kennesaw St': 338,
  'Elon': 2210,
  'UT Martin': 2535,
  'Villanova': 2729,
  'Central Arkansas': 2142,
  'Jacksonville St': 55,
  'Ohio Valley': 2127,
  'Stephen F. Austin': 2755,
  'East Texas A&M': 2277,
  'Texas A&M-Commerce': 2277,
  'Gardner Webb': 2261,
  'Coastal Carolina': 324,
  'Miami OH': 193,
  'UC Davis': 2198,
  'Hampton': 218,
  'Morgan St': 2450,
  'Alabama St': 2016,
  'Tennessee St': 2634,
  'Fordham': 48,
  'Illinois St': 233,
  'Texas Southern': 2638,
  'Mississippi Valley St': 2440,
  'North Dakota': 2805,
  'Southern Illinois': 77,
  'Indiana': 84,
  'Bowling Green': 189,
  'Ohio': 195,
  'Toledo': 2649,
  'Central Michigan': 2117,
}

function teamLogoUrl(school) {
  const id = TEAM_ESPN_IDS[school]
  if (!id) return null
  return `https://a.espncdn.com/i/teamlogos/ncaa/500/${id}.png`
}

function TeamLogo({ school, size = 22 }) {
  const url = teamLogoUrl(school)
  return (
    <div style={{
      width: size + 8, height: size + 8,
      borderRadius: 6,
      background: '#f2f2f7',
      border: '0.5px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0, overflow: 'hidden'
    }}>
      {url ? (
        <img src={url} alt={school}
          style={{ width: size, height: size, objectFit: 'contain' }}
          onError={e => { e.target.style.display = 'none' }} />
      ) : (
        <span style={{ fontSize: 7, fontWeight: 900, fontFamily: 'var(--font-display)', color: '#c9920e' }}>
          {school?.substring(0, 4).toUpperCase()}
        </span>
      )}
    </div>
  )
}

function getWinLabel(game) {
  if (game.isConfChamp) return game.result === 'W' ? 'CCG Win' : 'CCG Appearance'
  if (game.isCfp) {
    if (game.cfpRound === 'championship') return 'CFP Championship'
    if (game.cfpRound === 'semifinal') return 'CFP Semifinal Win'
    if (game.cfpRound === 'quarterfinal') return 'CFP Quarterfinal Win'
    if (game.cfpRound === 'firstround') return 'CFP Round 1 Win'
    return 'CFP Win'
  }
  if (game.isBowl) return 'Bowl Win'
  if (game.isRival && game.opponentRank) return 'Ranked Rival Win'
  if (game.isRival) return 'Rivalry Win'
  if (game.opponentRank) return `Top 25 Win (#${game.opponentRank})`
  return null
}

function ScheduleList({ schedule, espnId, season, bonuses = [] }) {
  const [fullSchedule, setFullSchedule] = React.useState(null)
  const [loadingSchedule, setLoadingSchedule] = React.useState(false)

  useEffect(() => {
    if (!espnId || !season) return
    setLoadingSchedule(true)
    const url = (st) => `https://site.web.api.espn.com/apis/site/v2/sports/football/college-football/teams/${espnId}/schedule?season=${season}&seasontype=${st}`
    const get = (st) => fetch(url(st), { headers: { 'Accept': 'application/json' } })
      .then(r => r.json()).then(d => (d.events || []).map(ev => ({ ...ev, __st: st }))).catch(() => [])
    Promise.all([get(2), get(3)])
      .then(([reg, post]) => {
        const events = [...reg, ...post]
        const parsed = events.map(e => {
          const comp = e.competitions?.[0]
          if (!comp) return null
          // Find which competitor is our team — try both ID formats
          const allComps = comp.competitors || []
          const me = allComps.find(c => String(c.team?.id) === String(espnId))
          const opp = allComps.find(c => String(c.team?.id) !== String(espnId))
          const isHome = me?.homeAway === 'home'
          const oppName = opp?.team?.displayName || opp?.team?.name || ''
          const oppSchool = Object.entries(TEAM_ESPN_IDS).find(([s, id]) => id === Number(opp?.team?.id))?.[0] || oppName
          const completed = comp.status?.type?.completed === true
          // ESPN team schedule uses winner boolean — more reliable than score comparison
          const won = completed && (me?.winner === true)
          // ESPN team schedule stores scores in multiple possible locations
          // Try score, then linescores total, then homeScore/awayScore on competition
          const parseScore = (competitor) => {
            if (competitor?.score != null && competitor.score !== '' && !isNaN(parseInt(competitor.score, 10)))
              return parseInt(competitor.score, 10)
            const linescores = competitor?.linescores
            if (linescores?.length) {
              return linescores.reduce((sum, q) => sum + (parseInt(q.value || q.displayValue || 0, 10)), 0)
            }
            return null
          }
          const myScore = completed ? parseScore(me) : null
          const oppScore = completed ? parseScore(opp) : null
          const notes = (comp.notes?.[0]?.headline || e.name || '').toLowerCase()
          const isCfp = notes.includes('cfp') || notes.includes('first round') || notes.includes('quarterfinal') || notes.includes('semifinal') || notes.includes('national championship')
          const isConfChamp = !isCfp && e.week?.number >= 14 && notes.includes('championship')
          const isBowl = !isCfp && !isConfChamp && (e.season?.type === 3 || e.__st === 3)
          // Only show result if truly completed with valid scores
          const result = completed
            ? (me?.winner === true ? 'W' : opp?.winner === true ? 'L' : null)
            : null
          return {
            week: e.week?.number || 0,
            opponent: oppSchool,
            home: isHome,
            result,
            schoolScore: myScore,
            opponentScore: oppScore,
            isCfp, isConfChamp, isBowl,
            cfpRound: null,
            espnGameId: String(e.id),
            date: comp.date,
            // Merge points from Supabase schedule
            pointsEarned: null,
            isRival: false,
            opponentRank: opp?.curatedRank?.current <= 25 ? opp.curatedRank.current : null,
          }
        }).filter(Boolean)
        setFullSchedule(parsed)
      })
      .catch(() => setFullSchedule(null))
      .finally(() => setLoadingSchedule(false))
  }, [espnId, season])

  // Saved Supabase games are the base (results + points). ESPN only adds games not yet saved.
  const mergedSchedule = React.useMemo(() => {
    const saved = schedule || []
    if (!fullSchedule) return saved
    const savedIds = new Set(saved.map(g => g.espnGameId).filter(Boolean))
    const extras = fullSchedule.filter(e => {
      if (savedIds.has(e.espnGameId)) return false
      return !saved.some(g => g.week === e.week && !!g.isCfp === !!e.isCfp && !!g.isBowl === !!e.isBowl &&
        (g.opponent === e.opponent || e.opponent?.includes(g.opponent) || g.opponent?.includes(e.opponent)))
    })
    return [...saved, ...extras]
  }, [fullSchedule, schedule])

  if (loadingSchedule) {
    return <div style={{ fontSize: 9, color: 'var(--text-muted)', padding: '8px 0' }}>Loading schedule...</div>
  }

  const displaySchedule = mergedSchedule.length > 0 ? mergedSchedule : (schedule || [])

  if (displaySchedule.length === 0) {
    return (
      <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontStyle: 'italic' }}>
        No games recorded yet.
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {[...displaySchedule]
        .sort((a, b) => {
          const typeOrder = (g) => g.isCfp ? 3 : g.isBowl ? 2 : g.isConfChamp ? 1 : 0
          if (typeOrder(a) !== typeOrder(b)) return typeOrder(a) - typeOrder(b)
          return a.week - b.week
        })
        .map((game, i, arr) => {
          const isPostseason = game.isCfp || game.isBowl || game.isConfChamp
          const prevIsPostseason = i > 0 && (arr[i-1].isCfp || arr[i-1].isBowl || arr[i-1].isConfChamp)
          const showDivider = isPostseason && !prevIsPostseason
          const weekLabel = game.isConfChamp ? 'CCG'
            : game.isBowl ? 'Bowl'
            : game.isCfp && game.cfpRound === 'firstround' ? 'CFP R1'
            : game.isCfp && game.cfpRound === 'quarterfinal' ? 'CFP QF'
            : game.isCfp && game.cfpRound === 'semifinal' ? 'CFP SF'
            : game.isCfp && game.cfpRound === 'championship' ? 'CFP NC'
            : game.isCfp ? 'CFP'
            : `Wk ${game.week}`
          const winLabel = getWinLabel(game)
          const firstCfpIdx = arr.findIndex(g => g.isCfp)
          const bonusPts = (game.isConfChamp ? (bonuses.find(b => b.type === 'conf_champ_appearance')?.points || 0) : 0)
            + (game.isCfp && i === firstCfpIdx ? (bonuses.find(b => b.type === 'cfp_appearance')?.points || 0) : 0)
          const bonusTxt = game.isConfChamp ? 'CCG Appearance' : 'CFP Appearance'
          return (
            <div key={i}>
              {showDivider && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '6px 0 4px' }}>
                  <div style={{ flex: 1, height: 0.5, background: '#e5e5ea' }} />
                  <span style={{ fontSize: 8, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Postseason</span>
                  <div style={{ flex: 1, height: 0.5, background: '#e5e5ea' }} />
                </div>
              )}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '5px 0',
                borderBottom: i < arr.length - 1 ? '0.5px solid #f0f0f0' : 'none',
                opacity: game.result === null && !game.completed ? 0.6 : 1,
              }}>
                <span style={{
                  fontSize: 9, color: isPostseason ? '#c9920e' : 'var(--text-muted)',
                  width: 36, flexShrink: 0, fontWeight: isPostseason ? 700 : 400
                }}>{weekLabel}</span>
                <span style={{ fontSize: 9, color: 'var(--text-secondary)', width: 16, flexShrink: 0 }}>
                  {game.home ? 'vs' : 'at'}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1, minWidth: 0 }}>
                  {teamLogoUrl(game.opponent) && (
                    <img src={teamLogoUrl(game.opponent)} alt={game.opponent}
                      style={{ width: 14, height: 14, objectFit: 'contain', flexShrink: 0 }}
                      onError={e => { e.target.style.display = 'none' }} />
                  )}
                  {game.opponentRank && (
                    <span style={{ fontSize: 8, color: '#c9920e', fontWeight: 700 }}>#{game.opponentRank}</span>
                  )}
                  <span style={{ fontSize: 10, color: '#1c1c1e', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {game.opponent}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                  {game.result ? (
                    <>
                      {game.schoolScore != null && game.opponentScore != null && (
                        <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>
                          {game.schoolScore}–{game.opponentScore}
                        </span>
                      )}
                      <span style={{
                        fontSize: 10, fontWeight: 700,
                        color: game.result === 'W' ? '#2d7a3a' : '#c0392b',
                        background: game.result === 'W' ? '#eaf5ec' : '#fdf0ef',
                        padding: '1px 6px', borderRadius: 4
                      }}>{game.result}</span>
                      {(bonusPts > 0 || (game.result === 'W' && game.pointsEarned > 0 && winLabel)) && (
                        <span style={{
                          fontSize: 9, color: '#c9920e', fontWeight: 700,
                          background: '#fdf6e3', padding: '1px 5px', borderRadius: 4,
                          whiteSpace: 'nowrap', display: 'flex', flexDirection: 'column',
                          alignItems: 'flex-end', lineHeight: 1.3
                        }}>
                          {bonusPts > 0 && <span>+{bonusPts} {bonusTxt}</span>}
                          {game.result === 'W' && game.pointsEarned > 0 && winLabel && (
                            <span>+{game.pointsEarned} {winLabel}</span>
                          )}
                        </span>
                      )}
                    </>
                  ) : (
                    <span style={{ fontSize: 9, color: 'var(--text-muted)', fontStyle: 'italic' }}>
                      {game.date ? new Date(game.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Upcoming'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
    </div>
  )
}

function TeamDetailGrid({ team }) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 8, paddingBottom: 12,
      borderBottom: '0.5px solid var(--border)', marginBottom: 12
    }}>
      <div>
        <div style={{ fontSize: 8, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 4 }}>Conference</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          {team.conference !== 'Independent' && <ConferenceLogo conference={team.conference} size={16} />}
          <span style={{ fontSize: 10, fontWeight: 600, color: '#1c1c1e' }}>{team.conference}</span>
        </div>
      </div>
      <div>
        <div style={{ fontSize: 8, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 4 }}>Top 25 Wins</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 900, color: '#1c1c1e', lineHeight: 1 }}>
          {team.top25Wins !== null ? team.top25Wins : '—'}
        </div>
        {team.top25Wins === null && <div style={{ fontSize: 9, color: 'var(--text-secondary)' }}>Off-season</div>}
      </div>
      <div>
        <div style={{ fontSize: 8, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 4 }}>Rivals</div>
        {team.rival_1 ? (
          <div style={{ display: 'flex', flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {[team.rival_1, team.rival_2].map(rival => (
              <div key={rival} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                {teamLogoUrl(rival) && (
                  <img src={teamLogoUrl(rival)} alt={rival}
                    style={{ width: 14, height: 14, objectFit: 'contain' }}
                    onError={e => { e.target.style.display = 'none' }} />
                )}
                <span style={{ fontSize: 10, fontWeight: 600, color: '#1c1c1e' }}>{rival}</span>
              </div>
            ))}
          </div>
        ) : (
          <span style={{ fontSize: 10, color: 'var(--text-secondary)' }}>—</span>
        )}
      </div>
    </div>
  )
}

function TeamRow({ team, openTeam, setOpenTeam, season }) {
  const open = openTeam === team.school
  const record = team.record || null

  return (
    <div style={{ borderBottom: '0.5px solid var(--border)' }}>
      <div
        onClick={() => setOpenTeam(open ? null : team.school)}
        style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', cursor: 'pointer' }}
      >
        <TeamLogo school={team.school} size={26} />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2, flexWrap: 'wrap' }}>
            {team.currentRank && (
              <span style={{
                fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 900,
                color: '#c9920e', letterSpacing: '0.02em', flexShrink: 0
              }}>#{team.currentRank}</span>
            )}
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 900,
              color: 'var(--text-primary)', letterSpacing: '0.04em', textTransform: 'uppercase'
            }}>{team.school}</span>
            {record && (
              <span style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 500 }}>({record})</span>
            )}
            {team.cfpProjected && (
              <span title={team.cfpNote || undefined} style={{
                fontSize: 8, fontWeight: 800, color: '#fff', background: '#c9920e',
                borderRadius: 4, padding: '1px 5px', letterSpacing: '0.06em'
              }}>{team.cfpNote ? 'CFP · G6' : 'CFP'}</span>
            )}
            {team.conference !== 'Independent' && (
              <ConferenceLogo conference={team.conference} size={14} />
            )}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-secondary)' }}>
            {team.nextOpponent ? `Next: ${team.nextOpponent}` : team.lastGame ? `Last: ${team.lastGame}` : 'No games yet'}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 900, color: '#1c1c1e' }}>
            {team.points}
          </span>
          <span style={{
            fontSize: 11, color: 'var(--text-muted)',
            display: 'inline-block', transition: 'transform 0.2s',
            transform: open ? 'rotate(90deg)' : 'rotate(0deg)'
          }}>›</span>
        </div>
      </div>

      {open && (
        <div className="dropdown-animate" style={{
          background: '#fafafa', borderRadius: 8, padding: '12px',
          marginBottom: 10, border: '0.5px solid var(--border)'
        }}>
          <TeamDetailGrid team={team} />
          <div>
            <div style={{ fontSize: 8, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 8 }}>
              Schedule
            </div>
            <ScheduleList schedule={team.schedule} espnId={TEAM_ESPN_IDS[team.school]} season={season} bonuses={team.bonuses} />
          </div>
        </div>
      )}
    </div>
  )
}

function ManagerRow({ mgr, rank, maxPoints, seasonComplete, openManager, setOpenManager, season }) {
  const [openTeam, setOpenTeam] = useState(null)
  const open = openManager === mgr.name
  const isLeader = rank === 1 && seasonComplete
  const barWidth = Math.round((mgr.totalPoints / maxPoints) * 100)
  const topTeam = mgr.topTeam
  const logoUrl = topTeam ? teamLogoUrl(topTeam.school) : null
  const cfpTeams = mgr.teams
    .filter(t => t.cfpProjected)
    .sort((a, b) => (a.cfpRank ?? 99) - (b.cfpRank ?? 99))
  const cfpCount = cfpTeams.length
  // One shared style so every CFP message matches in size, weight and color
  const cfpTextStyle = {
    fontSize: 9, fontWeight: 800, color: 'var(--text-secondary)',
    whiteSpace: 'nowrap', flexShrink: 0,
  }

  function handleToggle() {
    if (open) {
      setOpenManager(null)
      setOpenTeam(null)
    } else {
      setOpenManager(mgr.name)
      setOpenTeam(null)
    }
  }

  return (
    <div style={{
      background: (isLeader || open) ? '#fdf8ef' : 'var(--bg-card)',
      border: `1.5px solid ${(isLeader || open) ? '#c9920e' : 'var(--border)'}`,
      borderRadius: 'var(--radius)',
      overflow: 'hidden',
      position: 'relative',
      transition: 'background 0.3s ease, border-color 0.3s ease',
    }}>
      {(isLeader || open) && (
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 3,
          background: '#c9920e',
        }} />
      )}

      <div
        onClick={handleToggle}
        style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '11px 13px', cursor: 'pointer' }}
      >
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 900,
          color: (isLeader || open) ? '#c9920e' : 'var(--text-muted)',
          width: 18, textAlign: 'center', flexShrink: 0,
        }}>
          {seasonComplete && rank <= 3 ? MEDAL[rank - 1] : rank}
        </div>

        <div style={{
          width: 36, height: 36, borderRadius: 'var(--radius-sm)',
          background: (isLeader || open) ? '#fdf6e3' : '#f2f2f7',
          border: `0.5px solid ${(isLeader || open) ? '#e5c96a' : 'var(--border)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, overflow: 'hidden',
        }}>
          {logoUrl ? (
            <img src={logoUrl} alt={topTeam?.school}
              style={{ width: 26, height: 26, objectFit: 'contain' }}
              onError={e => { e.target.style.display = 'none' }} />
          ) : (
            <span style={{ fontSize: 8, fontWeight: 900, fontFamily: 'var(--font-display)', color: '#c9920e' }}>
              {topTeam?.school?.substring(0, 4).toUpperCase()}
            </span>
          )}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 900,
            color: 'var(--text-primary)', letterSpacing: '0.06em',
            textTransform: 'uppercase', lineHeight: 1, marginBottom: 4
          }}>
            {mgr.name}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4, flexWrap: 'wrap' }}>
            {cfpCount > 0 ? (
              <>
                <span style={cfpTextStyle}>
                  {cfpCount} {cfpCount === 1 ? 'team' : 'teams'} in CFP
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                  {cfpTeams.map(t => (
                    <img key={t.school}
                      src={teamLogoUrl(t.school)}
                      alt={t.school}
                      title={(t.cfpRank ? `#${t.cfpRank} ${t.school}` : t.school) + (t.cfpNote ? ` — ${t.cfpNote}` : '')}
                      style={{
                        width: 18, height: 18, objectFit: 'contain', borderRadius: '50%',
                        background: '#fff', padding: 1, boxShadow: '0 0 0 1.5px #c9920e'
                      }}
                      onError={e => { e.target.style.display = 'none' }} />
                  ))}
                </div>
              </>
            ) : (
              <span style={cfpTextStyle}>
                {mgr.cfpAvailable === false ? 'CFP rankings unavailable' : 'No teams in CFP'}
              </span>
            )}
          </div>
          <div style={{ height: 3, background: '#f2f2f7', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: `${barWidth}%`, borderRadius: 2,
              background: (isLeader || open) ? '#c9920e' : '#e5e5ea',
            }} />
          </div>
        </div>

        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 900, color: '#1c1c1e', lineHeight: 1 }}>
            {mgr.totalPoints.toLocaleString()}
          </div>
          <div style={{ fontSize: 8, color: 'var(--text-secondary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>pts</div>
        </div>

        <span style={{
          color: open ? '#c9920e' : 'var(--text-muted)', fontSize: 12, flexShrink: 0,
          display: 'inline-block',
          transition: 'transform 0.3s ease, color 0.3s ease',
          transform: open ? 'rotate(90deg)' : 'rotate(0deg)'
        }}>›</span>
      </div>

      {open && (
        <div className="dropdown-animate" style={{ padding: '0 13px 10px 40px', borderTop: '0.5px solid #e5c96a' }}>
          {mgr.teams.map(team => (
            <TeamRow key={team.school} team={team} openTeam={openTeam} setOpenTeam={setOpenTeam} season={season} />
          ))}
        </div>
      )}
    </div>
  )
}

function GlobalTeamRow({ team, managerName, rank, season }) {
  const [open, setOpen] = useState(false)
  const record = team.record || null

  return (
    <div style={{ borderBottom: '0.5px solid var(--border)' }}>
      <div
        onClick={() => setOpen(o => !o)}
        style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', cursor: 'pointer' }}
      >
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 900,
          color: 'var(--text-muted)', width: 20, textAlign: 'center', flexShrink: 0
        }}>{rank}</div>

        <TeamLogo school={team.school} size={26} />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2, flexWrap: 'wrap' }}>
            {team.currentRank && (
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 900, color: '#c9920e', flexShrink: 0 }}>
                #{team.currentRank}
              </span>
            )}
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 900,
              color: 'var(--text-primary)', letterSpacing: '0.04em', textTransform: 'uppercase'
            }}>{team.school}</span>
            {record && (
              <span style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 500 }}>({record})</span>
            )}
            {team.conference !== 'Independent' && (
              <ConferenceLogo conference={team.conference} size={14} />
            )}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-secondary)' }}>
            {managerName ? `Owned by ${managerName}` : ''}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 900, color: '#1c1c1e' }}>
            {team.points}
          </span>
          <span style={{
            fontSize: 11, color: 'var(--text-muted)',
            display: 'inline-block', transition: 'transform 0.2s',
            transform: open ? 'rotate(90deg)' : 'rotate(0deg)'
          }}>›</span>
        </div>
      </div>

      {open && (
        <div className="dropdown-animate" style={{
          background: '#fafafa', borderRadius: 8, padding: '12px',
          marginBottom: 10, border: '0.5px solid var(--border)'
        }}>
          <TeamDetailGrid team={team} />
          <div>
            <div style={{ fontSize: 8, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 8 }}>
              Schedule
            </div>
            <ScheduleList schedule={team.schedule} espnId={TEAM_ESPN_IDS[team.school]} season={season} bonuses={team.bonuses} />
          </div>
        </div>
      )}
    </div>
  )
}

// Set to true at end of season to enable gold highlight, medals, and final standings styling
const SEASON_COMPLETE = false

export default function Standings({ standings, maxPoints, season, currentWeek, weeklyLeader, upcomingGames = [] }) {
  const featuredPageRef = React.useRef(0)
  const [featuredPageState, setFeaturedPageState] = React.useState(0)
  const [openManager, setOpenManager] = useState(null)
  const [showTeamLeaderboard, setShowTeamLeaderboard] = useState(false)

  if (standings.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-secondary)' }}>
        No data found for the {season} season.
      </div>
    )
  }

  const leader = standings[0]
  const topTeam = leader?.globalTopTeam || leader?.topTeam
  const topTeamLogoUrl = topTeam ? teamLogoUrl(topTeam.school) : null
  const topTeamSub = topTeam?.record
    ? [topTeam.record, topTeam.top25Wins !== null ? `${topTeam.top25Wins} Top 25 W` : null, topTeam.nextOpponent ? `Next: ${topTeam.nextOpponent}` : null]
        .filter(Boolean).join(' | ')
    : 'Off-season'

  const allTeamsWithManager = standings.flatMap(mgr =>
    mgr.teams.map(team => ({ ...team, managerName: mgr.name }))
  ).sort((a, b) => b.points - a.points)

  if (showTeamLeaderboard) {
    return (
      <div>
        <button
          onClick={() => setShowTeamLeaderboard(false)}
          style={{
            background: 'none', border: '1px solid var(--border)',
            color: 'var(--text-secondary)', borderRadius: 'var(--radius-sm)',
            padding: '6px 14px', fontSize: 12, marginBottom: 16,
            display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer'
          }}
        >
          ← Back to Standings
        </button>
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: '0 16px', marginBottom: 12
        }}>
          <div style={{
            padding: '12px 0', borderBottom: '1px solid var(--border)',
            fontSize: 10, color: 'var(--text-secondary)',
            textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600
          }}>
            All Teams — ranked by total points
          </div>
          {allTeamsWithManager.map((team, i) => (
            <GlobalTeamRow key={`${team.school}-${team.managerName}`} team={team} managerName={team.managerName} rank={i + 1} season={season} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 10, marginBottom: 24 }}>

        {/* Left: Featured Games box */}
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: '12px 16px', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: '#c9920e' }} />
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
            <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
              {currentWeek ? `Week ${currentWeek} —` : ''} Featured Games
            </div>
            {weeklyLeader && (
              <div style={{ fontSize: 9, color: 'var(--text-secondary)', marginLeft: 'auto' }}>
                Week leader: <strong>{weeklyLeader.name}</strong> · {weeklyLeader.points} pts
              </div>
            )}
          </div>

          {(() => {
            // Build manager + school lookup
            const managerByEspnId = {}
            const rivalsByEspnId = {}
            standings.forEach(mgr => {
              mgr.teams?.forEach(t => {
                const eid = TEAM_ESPN_IDS[t.school]
                if (eid) {
                  managerByEspnId[eid] = mgr.name
                  rivalsByEspnId[eid] = [
                    TEAM_ESPN_IDS[t.rival_1],
                    TEAM_ESPN_IDS[t.rival_2]
                  ].filter(Boolean)
                }
              })
            })

            const draftedEspnIds = new Set(Object.keys(managerByEspnId).map(Number))
            const seenKeys = new Set()
            const featuredGames = []

            // Primary source: ESPN scoreboard (has rankings + upcoming games)
            // Fallback: team_games from Supabase (completed games, always available)
            const useEspn = upcomingGames && upcomingGames.length > 0

            if (useEspn) {
              upcomingGames.forEach(game => {
                if (game.week !== currentWeek) return
                const homeIsDrafted = draftedEspnIds.has(game.homeId)
                const awayIsDrafted = draftedEspnIds.has(game.awayId)
                if (!homeIsDrafted && !awayIsDrafted) return

                const bothRanked = game.homeRank !== null && game.awayRank !== null
                const homeRivals = rivalsByEspnId[game.homeId] || []
                const awayRivals = rivalsByEspnId[game.awayId] || []
                const isRivalry = homeRivals.includes(game.awayId) || awayRivals.includes(game.homeId)
                if (!bothRanked && !isRivalry) return

                const key = [game.homeId, game.awayId].sort().join('|')
                if (seenKeys.has(key)) return
                seenKeys.add(key)

                const priority = (bothRanked && isRivalry) ? 3 : bothRanked ? 2 : 1
                const homeSchool = Object.entries(TEAM_ESPN_IDS).find(([s,id]) => id === game.homeId)?.[0]
                const awaySchool = Object.entries(TEAM_ESPN_IDS).find(([s,id]) => id === game.awayId)?.[0]

                featuredGames.push({
                  homeId: game.homeId, awayId: game.awayId,
                  homeSchool: homeSchool || game.homeName,
                  awaySchool: awaySchool || game.awayName,
                  homeRank: game.homeRank, awayRank: game.awayRank,
                  homeManager: managerByEspnId[game.homeId],
                  awayManager: managerByEspnId[game.awayId],
                  isRivalry, bothRanked, priority,
                  completed: game.completed,
                  homeScore: game.homeScore, awayScore: game.awayScore,
                })
              })
            } else {
              // Fallback: build from team_games (Supabase) — always works, no ESPN needed
              allTeamsWithManager.forEach(team => {
                if (!team.schedule) return
                team.schedule.forEach(game => {
                  if (game.week !== currentWeek) return
                  if (game.isCfp || game.isBowl || game.isConfChamp) return

                  const isRivalry = game.isRival
                  const oppIsRanked = game.opponentRank !== null && game.opponentRank <= 25
                  const teamIsRanked = !!team.currentRank
                  const bothRanked = teamIsRanked && oppIsRanked
                  if (!bothRanked && !isRivalry) return

                  const key = [team.school, game.opponent].sort().join('|')
                  if (seenKeys.has(key)) return
                  seenKeys.add(key)

                  const priority = (bothRanked && isRivalry) ? 3 : bothRanked ? 2 : 1
                  const oppEspnId = TEAM_ESPN_IDS[game.opponent]

                  featuredGames.push({
                    homeSchool: game.home ? team.school : game.opponent,
                    awaySchool: game.home ? game.opponent : team.school,
                    homeRank: game.home ? team.currentRank : game.opponentRank,
                    awayRank: game.home ? game.opponentRank : team.currentRank,
                    homeManager: game.home ? managerByEspnId[TEAM_ESPN_IDS[team.school]] : managerByEspnId[oppEspnId],
                    awayManager: game.home ? managerByEspnId[oppEspnId] : managerByEspnId[TEAM_ESPN_IDS[team.school]],
                    isRivalry, bothRanked, priority,
                    completed: !!game.result,
                    homeScore: game.home ? game.schoolScore : game.opponentScore,
                    awayScore: game.home ? game.opponentScore : game.schoolScore,
                  })
                })
              })
            }

            // Sort: Top25+Rivalry first, then Top25, then Rivalry
            featuredGames.sort((a, b) => b.priority - a.priority)

            if (featuredGames.length === 0) {
              return (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 60 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                    {currentWeek ? 'No featured games this week' : 'Off-season — check back when the season starts'}
                  </div>
                </div>
              )
            }

            // Use a stable page tracker outside React state to avoid hooks-in-IIFE violation
            const totalPages = Math.ceil(featuredGames.length / 3)
            const featuredPage = featuredPageRef.current
            const pageGames = featuredGames.slice(featuredPage * 3, featuredPage * 3 + 3)

            return (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                {pageGames.map((g, i) => (
                  <div key={i} style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                    background: '#f9f9f9', borderRadius: 8,
                    border: '0.5px solid var(--border)',
                    padding: '8px 6px 6px',
                    scrollSnapAlign: 'start',
                    minWidth: featuredGames.length > 4 ? 120 : 'unset',
                  }}>
                    {/* Priority tag */}
                    <div>
                      {g.bothRanked && g.isRivalry ? (
                        <span style={{ fontSize: 7, fontWeight: 700, color: '#7b2d8b', background: '#f5eefa', border: '1px solid #d8b4e8', borderRadius: 4, padding: '1px 5px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>T25 Rival</span>
                      ) : g.bothRanked ? (
                        <span style={{ fontSize: 7, fontWeight: 700, color: '#2d7a3a', background: '#eaf5ec', border: '1px solid #b5d9bc', borderRadius: 4, padding: '1px 5px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Top 25</span>
                      ) : (
                        <span style={{ fontSize: 7, fontWeight: 700, color: '#c9920e', background: '#fdf6e3', border: '1px solid #e5c96a', borderRadius: 4, padding: '1px 5px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Rivalry</span>
                      )}
                    </div>

                    {/* Teams row */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, width: '100%', justifyContent: 'center' }}>
                      {/* Home team */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          {g.homeRank && <span style={{ fontFamily: 'var(--font-display)', fontSize: 9, fontWeight: 900, color: '#c9920e' }}>#{g.homeRank}</span>}
                          <img src={teamLogoUrl(g.homeSchool)} alt={g.homeSchool}
                            style={{ width: 28, height: 28, objectFit: 'contain' }}
                            onError={e => { e.target.style.display = 'none' }} />
                        </div>
                        {g.homeManager && (
                          <span style={{ fontSize: 7, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.03em', textAlign: 'center' }}>{g.homeManager}</span>
                        )}
                      </div>

                      {/* Score or VS */}
                      <div style={{ textAlign: 'center', flexShrink: 0 }}>
                        {g.completed ? (
                          <>
                            <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 900, color: '#1c1c1e', lineHeight: 1 }}>{g.homeScore}–{g.awayScore}</div>
                            <div style={{ fontSize: 7, color: 'var(--text-muted)' }}>Final</div>
                          </>
                        ) : (
                          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-secondary)' }}>vs</div>
                        )}
                      </div>

                      {/* Away team */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <img src={teamLogoUrl(g.awaySchool)} alt={g.awaySchool}
                            style={{ width: 28, height: 28, objectFit: 'contain' }}
                            onError={e => { e.target.style.display = 'none' }} />
                          {g.awayRank && <span style={{ fontFamily: 'var(--font-display)', fontSize: 9, fontWeight: 900, color: '#c9920e' }}>#{g.awayRank}</span>}
                        </div>
                        {g.awayManager && (
                          <span style={{ fontSize: 7, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.03em', textAlign: 'center' }}>{g.awayManager}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                </div>
                {totalPages > 1 && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 8 }}>
                    <button
                      onClick={() => { featuredPageRef.current = Math.max(0, featuredPageRef.current - 1); setFeaturedPageState(featuredPageRef.current) }}
                      disabled={featuredPageRef.current === 0}
                      style={{ background: 'none', border: 'none', cursor: featuredPage === 0 ? 'default' : 'pointer', opacity: featuredPageRef.current === 0 ? 0.3 : 1, fontSize: 14, color: '#c9920e', padding: '0 4px' }}
                    >‹</button>
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <div key={i} onClick={() => { featuredPageRef.current = i; setFeaturedPageState(i) }} style={{
                        width: 6, height: 6, borderRadius: '50%', cursor: 'pointer',
                        background: i === featuredPageRef.current ? '#c9920e' : '#d1d1d6',
                        transition: 'background 0.2s',
                      }} />
                    ))}
                    <button
                      onClick={() => { featuredPageRef.current = Math.min(totalPages - 1, featuredPageRef.current + 1); setFeaturedPageState(featuredPageRef.current) }}
                      disabled={featuredPageRef.current === totalPages - 1}
                      style={{ background: 'none', border: 'none', cursor: featuredPage === totalPages - 1 ? 'default' : 'pointer', opacity: featuredPageRef.current === totalPages - 1 ? 0.3 : 1, fontSize: 14, color: '#c9920e', padding: '0 4px' }}
                    >›</button>
                  </div>
                )}
              </div>
            )
          })()}
        </div>

        {/* Right: Top Team box */}
        <div
          onClick={() => setShowTeamLeaderboard(true)}
          style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', padding: '12px', position: 'relative', overflow: 'hidden',
            textAlign: 'center', cursor: 'pointer'
          }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: '#c9920e' }} />
          <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 6 }}>
            Top Team
          </div>
          {topTeamLogoUrl ? (
            <img src={topTeamLogoUrl} alt={topTeam?.school}
              style={{ width: 40, height: 40, objectFit: 'contain', margin: '0 auto 4px', display: 'block' }}
              onError={e => { e.target.style.display = 'none' }} />
          ) : (
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 900, color: 'var(--text-primary)', lineHeight: 1, textTransform: 'uppercase', marginBottom: 4 }}>
              {topTeam?.school}
            </div>
          )}
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 900, color: '#1c1c1e', lineHeight: 1 }}>
            {topTeam?.points} pts
          </div>
          <div style={{ fontSize: 9, color: 'var(--text-secondary)', marginTop: 2 }}>{topTeamSub}</div>
          <div style={{ fontSize: 9, color: '#c9920e', marginTop: 8, fontWeight: 600 }}>Tap to see all teams ›</div>


        </div>

      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Standings</span>
        <div style={{ flex: 1, height: 0.5, background: 'var(--border-light)' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {standings.map((mgr, i) => (
          <ManagerRow key={mgr.name} mgr={mgr} rank={i + 1} maxPoints={maxPoints}
            seasonComplete={SEASON_COMPLETE} openManager={openManager} setOpenManager={setOpenManager} season={season} />
        ))}
      </div>

      <div style={{ marginTop: 14, textAlign: 'center', fontSize: 10, color: 'var(--text-muted)' }}>
        Tap any manager to expand their full roster
      </div>
    </div>
  )
}
