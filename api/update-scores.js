const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
)

// ── 2026 Finalized Scoring System ───────────────────────────
const POINTS = {
  regularWin: 10,
  rivalWin: 25,
  top25Win: 25,
  rivalTop25Win: 40,
  confChampAppearance: 40,
  confChampWin: 70,
  nonCfpBowlWin: 40,
  cfpAppearance: 40,
  cfpFirstRoundBye: 25,
  cfpRound1Win: 50,
  cfpQuarterFinalWin: 75,
  cfpSemiFinalWin: 75,
  nationalChampionship: 100,
}

// ── Rankings ─────────────────────────────────────────────────
// Top 25 status comes from ESPN's own rank on each game, which reflects the ranking in
// effect when that game was played. ESPN follows the AP poll until the CFP rankings are
// released, then follows the CFP rankings automatically. No manual switch is needed.

// ── ESPN ID → DB school name ─────────────────────────────────
const ESPN_ID_TO_SCHOOL = {
  84: 'Indiana', 68: 'Boise St', 2649: 'Toledo', 228: 'Clemson',
  309: 'Louisiana', 2116: 'UCF', 344: 'Mississippi St', 127: 'Michigan St',
  2390: 'Miami', 238: 'Vanderbilt', 2132: 'Cincinnati', 25: 'Cal',
  326: 'Texas St', 57: 'Florida', 189: 'Bowling Green', 26: 'UCLA',
  194: 'Ohio St', 150: 'Duke', 152: 'NC St', 58: 'USF',
  235: 'Memphis', 2306: 'Kansas St', 103: 'Boston College', 2579: 'South Carolina',
  2636: 'UTSA', 30: 'USC', 99: 'LSU', 239: 'Baylor',
  2335: 'Liberty', 23: 'San Jose St', 2459: 'Northern Illinois', 259: 'Virginia Tech',
  145: 'Ole Miss', 252: 'BYU', 201: 'Oklahoma', 130: 'Michigan',
  24: 'Stanford', 2: 'Auburn', 275: 'Wisconsin', 38: 'Colorado',
  256: 'James Madison', 55: 'Jacksonville St', 245: 'Texas A&M', 2426: 'Navy',
  135: 'Minnesota', 87: 'Notre Dame', 59: 'Georgia Tech', 277: 'West Virginia',
  61: 'Georgia', 195: 'Ohio', 62: 'Hawaii', 66: 'Iowa St',
  158: 'Nebraska', 52: 'Florida St', 2305: 'Kansas', 6: 'South Alabama',
  248: 'Houston', 2294: 'Iowa', 142: 'Missouri', 9: 'Arizona St',
  2472: 'UTEP', 183: 'Syracuse', 36: 'Colorado St', 8: 'Arkansas',
  2641: 'Texas Tech', 2483: 'Oregon', 2655: 'Tulane', 2439: 'UNLV',
  2348: 'Louisiana Tech', 221: 'Pitt', 2633: 'Tennessee', 2084: 'Buffalo',
  254: 'Utah', 97: 'Louisville', 2653: 'Troy', 278: 'Fresno St',
  213: 'Penn St', 96: 'Kentucky', 2026: 'App St', 276: 'Marshall',
  251: 'Texas', 2628: 'TCU', 264: 'Washington', 2567: 'SMU',
  265: 'Washington St', 12: 'Arizona', 324: 'Coastal Carolina', 204: 'Oregon St',
  333: 'Alabama', 356: 'Illinois', 193: 'Miami OH', 98: 'Western Kentucky',
  290: 'Georgia Southern', 2005: 'Air Force', 153: 'UNC', 197: 'Oklahoma St',
  2572: 'Southern Miss', 349: 'Army', 2509: 'Purdue',
  328: 'Utah St', 242: 'Rice', 2751: 'Wyoming', 2711: 'Western Michigan',
  258: 'Virginia', 338: 'Kennesaw St',
  21: 'San Diego St', 77: 'Northwestern', 154: 'Wake Forest',
  249: 'North Texas', 151: 'East Carolina', 295: 'Old Dominion',
  120: 'Maryland', 164: 'Rutgers', 167: 'New Mexico',
  2117: 'Central Michigan', 5: 'UAB',
  // FCS/non-Power opponents
  2464: 'New Mexico St', 2698: 'Sam Houston', 2623: 'Tarleton St',
  2447: 'Montana', 2065: 'Chattanooga', 2261: 'Gardner Webb',
  2678: 'Sacred Heart', 2754: 'Stony Brook', 2226: 'Duquesne',
  2229: 'East Tennessee St', 2309: 'Kent State', 2050: 'Ball State',
  2571: 'SE Louisiana', 2006: 'Alabama A&M', 2029: 'Alcorn St',
  2546: 'Prairie View A&M', 2341: 'McNeese St', 2016: 'Alabama St',
  2502: 'North Carolina A&T', 231: 'Idaho', 202: 'Montana St',
  2415: 'Missouri St', 2453: 'Murray St', 311: 'Rhode Island',
  2032: 'Abilene Christian', 2046: 'Austin Peay', 2197: 'Davidson',
  119: 'Lehigh', 160: 'Maine', 113: 'Lafayette', 70: 'Bucknell',
  2198: 'UC Davis', 2803: 'North Dakota St', 2634: 'Tennessee St',
  166: 'Massachusetts', 2433: 'Mercer', 2450: 'Morgan St',
  2638: 'Texas Southern', 292: 'Portland St', 2440: 'Mississippi Valley St',
  2247: 'Florida International', 2169: 'Eastern Michigan',
  2429: 'Nevada', 41: 'Delaware', 48: 'Fordham',
  79: 'Connecticut', 218: 'Hampton', 233: 'Illinois St',
  311: 'Rhode Island', 2382: 'UL Monroe',
  2460: 'New Hampshire', 2199: 'Drake', 2681: 'Jacksonville',
  2083: 'Bucknell', 2193: 'East Tennessee St', 50: 'Florida A&M',
  189: 'Bowling Green', 2309: 'Kent State',
  93: 'Chattanooga', 2458: 'Northern Colorado', 2449: 'SE Louisiana',
  2393: 'Middle Tennessee', 2534: 'Sam Houston', 331: 'Eastern Washington',
  2184: 'Colgate', 16: 'Cal Poly', 2241: 'Wofford', 2630: 'Tulsa',
  2405: 'Monmouth', 2394: 'Merrimack', 2073: 'Samford',
  231: 'Idaho', 2330: 'Montana St', 2452: 'North Carolina A&T',
  2623: 'Tarleton St', 2226: 'Duquesne',
  2309: 'Kent State', 2006: 'Alabama A&M', 2805: 'North Dakota',
  2725: 'Sacramento St', 292: 'Portland St', 2377: 'McNeese',
  2717: 'Western Carolina', 2863: 'Bryant', 2504: 'Prairie View A&M',
  2428: 'NC Central', 258: 'Virginia', 2535: 'UT Martin',
  2635: 'Tennessee Tech', 2729: 'Villanova', 2142: 'Central Arkansas',
  2755: 'Stephen F. Austin', 2277: 'East Texas A&M', 2710: 'Wisconsin',
  2127: 'Ohio Valley', 2210: 'Elon', 2230: 'Gardner Webb',
  2097: 'Florida', 2717: 'Western Carolina', 2692: 'Colorado',
  2582: 'Houston', 107: 'Miami OH', 302: 'Eastern Washington',
  160: 'Maine', 113: 'Lafayette', 119: 'Lehigh',
}

const SCHOOL_TO_ESPN_ID = Object.fromEntries(
  Object.entries(ESPN_ID_TO_SCHOOL).map(([id, school]) => [school, Number(id)])
)

// ── ESPN API fetch helpers ───────────────────────────────────
// Use site.web.api.espn.com for all requests — site.api.espn.com blocks server-side calls
const ESPN_WEB = 'https://site.web.api.espn.com/apis/site/v2/sports/football/college-football'

async function espnFetch(url) {
  const res = await fetch(url, {
    headers: {
      'Accept': 'application/json',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Referer': 'https://www.espn.com/',
      'Origin': 'https://www.espn.com',
    }
  })
  if (!res.ok) throw new Error(`ESPN ${res.status}: ${url}`)
  return res.json()
}

async function fetchWeekGames(year, week, seasontype) {
  try {
    const data = await espnFetch(
      `${ESPN_WEB}/scoreboard?year=${year}&week=${week}&seasontype=${seasontype}&limit=300&groups=80`
    )
    return (data.events || []).map(e => ({ ...e, _seasontype: seasontype }))
  } catch(e) {
    console.warn(`[ESPN] week ${week} seasontype ${seasontype}:`, e.message)
    return []
  }
}


// Supabase returns max 1000 rows per request — page through everything
async function fetchAllIds(supabase, table, season) {
  const out = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase.from(table).select('game_id')
      .eq('season', season).order('game_id').range(from, from + 999)
    if (error) throw error
    out.push(...(data || []))
    if (!data || data.length < 1000) break
  }
  return out
}

// ── Parse ESPN event into normalized object ──────────────────
function parseEvent(event, draftedEspnIds) {
  const comp = event.competitions?.[0]
  if (!comp) return null
  const completed = comp.status?.type?.completed; if (!completed && completed !== "true") return null

  const home = comp.competitors?.find(c => c.homeAway === 'home')
  const away = comp.competitors?.find(c => c.homeAway === 'away')
  if (!home || !away) return null

  const homeId = Number(home.team?.id)
  const awayId = Number(away.team?.id)
  if (!draftedEspnIds.has(homeId) && !draftedEspnIds.has(awayId)) return null

  const homeScore = parseInt(home.score ?? 0, 10)
  const awayScore = parseInt(away.score ?? 0, 10)
  const homeRank = (home.curatedRank?.current > 0 && home.curatedRank?.current <= 25)
    ? home.curatedRank.current : null
  const awayRank = (away.curatedRank?.current > 0 && away.curatedRank?.current <= 25)
    ? away.curatedRank.current : null

  const notes = (comp.notes?.[0]?.headline || event.name || '').toLowerCase()
  const seasontype = event._seasontype || 2

  const isCfp = notes.includes('first round') || notes.includes('quarterfinal') ||
    notes.includes('semifinal') || notes.includes('national championship') ||
    notes.includes('cfp')
  // Only flag CCG if week 14+ AND notes explicitly mention championship
  // Never use comp.conferenceCompetition — it flags ALL conference games
  const weekNum = event.week?.number || 0
  const isConfChamp = !isCfp && weekNum >= 14 && (
    notes.includes('championship') || notes.includes('title game')
  )
  const isBowl = !isCfp && !isConfChamp && seasontype === 3

  let cfpRound = null
  if (isCfp) {
    if (notes.includes('national championship')) cfpRound = 'championship'
    else if (notes.includes('semifinal')) cfpRound = 'semifinal'
    else if (notes.includes('quarterfinal')) cfpRound = 'quarterfinal'
    else cfpRound = 'firstround'
  }

  return {
    espnGameId: event.id,
    week: event.week?.number || 1,
    homeId, awayId, homeScore, awayScore, homeRank, awayRank,
    homeName: home.team?.displayName || '', awayName: away.team?.displayName || '',
    homeLoc: home.team?.location || '', awayLoc: away.team?.location || '',
    homeIsDrafted: draftedEspnIds.has(homeId),
    awayIsDrafted: draftedEspnIds.has(awayId),
    isCfp, isConfChamp, isBowl, cfpRound,
  }
}

// ── Main handler ─────────────────────────────────────────────
module.exports = async function handler(req, res) {
  try {
    const season = new Date().getMonth() === 0
      ? new Date().getFullYear() - 1
      : new Date().getFullYear()

    console.log(`[update-scores] ESPN mode, season ${season}`)

    // 1. Load rosters
    const { data: teams } = await supabase.from('Teams')
      .select('id, school, rival_1, rival_2, conference')
    const { data: rosters } = await supabase.from('Managers_Teams')
      .select('manager_id, team_id').eq('season', season)

    const draftedTeamIds = new Set(rosters.map(r => r.team_id))
    const draftedTeams = teams.filter(t => draftedTeamIds.has(t.id))
    const rosterByTeamId = {}
    rosters.forEach(r => { rosterByTeamId[r.team_id] = r.manager_id })

    const draftedEspnIds = new Set()
    const espnIdToTeam = {}
    draftedTeams.forEach(t => {
      const eid = SCHOOL_TO_ESPN_ID[t.school]
      if (eid) { draftedEspnIds.add(eid); espnIdToTeam[eid] = t }
      else console.warn(`No ESPN ID for: ${t.school}`)
    })

    // 2. Load existing records
    const existingGames = await fetchAllIds(supabase, 'team_games', season)
    const existingGameIds = new Set((existingGames || []).map(g => g.game_id))

    const existingEvts = await fetchAllIds(supabase, 'Scoring_Events', season)
    const existingEventIds = new Set((existingEvts || []).map(e => e.game_id))

    // 3. Fetch all games from ESPN
    const allEvents = []
    for (let w = 1; w <= 15; w++) {
      const evts = await fetchWeekGames(season, w, 2)
      allEvents.push(...evts)
      if (evts.length === 0 && w > 3) break
    }
    for (let w = 1; w <= 5; w++) {
      const evts = await fetchWeekGames(season, w, 3)
      allEvents.push(...evts)
      if (evts.length === 0) break
    }
    console.log(`[update-scores] ${allEvents.length} ESPN events fetched`)



    // 5. Process events
    const newGameRows = []
    const newScoringEvents = []
    const cfpAppDone = new Set()
    const ccgAppDone = new Set()
    const cfpTeamRounds = {}

    for (const event of allEvents) {
      const p = parseEvent(event, draftedEspnIds)
      if (!p) continue

      const perspectives = []
      if (p.homeIsDrafted && espnIdToTeam[p.homeId])
        perspectives.push({ team: espnIdToTeam[p.homeId], isHome: true, oppId: p.awayId, oppName: p.awayName, oppLoc: p.awayLoc, teamScore: p.homeScore, oppScore: p.awayScore, teamRank: p.homeRank, oppRank: p.awayRank })
      if (p.awayIsDrafted && espnIdToTeam[p.awayId])
        perspectives.push({ team: espnIdToTeam[p.awayId], isHome: false, oppId: p.homeId, oppName: p.homeName, oppLoc: p.homeLoc, teamScore: p.awayScore, oppScore: p.homeScore, teamRank: p.awayRank, oppRank: p.homeRank })

      for (const { team, isHome, oppId, oppName, oppLoc, teamScore, oppScore, oppRank } of perspectives) {
        const managerId = rosterByTeamId[team.id]
        if (!managerId) continue

        const won = teamScore > oppScore
        const finalOppRank = oppRank ?? null
        const isRanked = finalOppRank !== null
        // IDs in our map known to point at the wrong school: trust ESPN's own name instead
        const BAD_OPP_IDS = new Set([2433,2199,2429,2440,2247,2229,2226,2032,2623,2638,2006,218,202,166,113,48,41,16,2449])
        let oppSchool = ESPN_ID_TO_SCHOOL[oppId]
        if (!oppSchool || BAD_OPP_IDS.has(Number(oppId))) oppSchool = oppLoc || oppName || oppSchool
        const isRival = oppSchool === team.rival_1 || oppSchool === team.rival_2

        const gameId = `${season}_${p.espnGameId}_${team.school}`

        if (!existingGameIds.has(gameId)) {
          let points = 0, eventType = null

          if (p.isCfp && won) {
            if (p.cfpRound === 'championship')  { points = POINTS.nationalChampionship; eventType = 'national_championship' }
            else if (p.cfpRound === 'semifinal') { points = POINTS.cfpSemiFinalWin;     eventType = 'cfp_semifinal_win' }
            else if (p.cfpRound === 'quarterfinal') { points = POINTS.cfpQuarterFinalWin; eventType = 'cfp_quarterfinal_win' }
            else if (p.cfpRound === 'firstround')   { points = POINTS.cfpRound1Win;       eventType = 'cfp_round1_win' }
          } else if (p.isConfChamp && won) {
            points = POINTS.confChampWin; eventType = 'conf_champ_win'
          } else if (p.isBowl && won) {
            points = POINTS.nonCfpBowlWin; eventType = 'bowl_win'
          } else if (!p.isCfp && !p.isConfChamp && !p.isBowl && won) {
            if (isRival && isRanked)      { points = POINTS.rivalTop25Win; eventType = 'rival_top25_win' }
            else if (isRival)             { points = POINTS.rivalWin;      eventType = 'rival_win' }
            else if (isRanked)            { points = POINTS.top25Win;      eventType = 'top25_win' }
            else                          { points = POINTS.regularWin;    eventType = 'regular_win' }
          }

          newGameRows.push({
            season, week: p.week,
            school: team.school,
            opponent: oppSchool || `espn_${oppId}`,
            home: isHome,
            result: won ? 'W' : 'L',
            school_score: teamScore,
            opponent_score: oppScore,
            opponent_rank: finalOppRank,
            is_rival: isRival,
            is_conference_championship: p.isConfChamp,
            is_bowl: p.isBowl,
            is_cfp: p.isCfp,
            cfp_round: p.cfpRound,
            points_earned: points,
            game_id: gameId,
          })
          existingGameIds.add(gameId)

          if (points > 0 && eventType) {
            newScoringEvents.push({
              season, manager_id: managerId, team_id: team.id,
              event_type: eventType, points, week: p.week, game_id: gameId,
            })
          }

          if (p.isCfp) {
            if (!cfpTeamRounds[team.id]) cfpTeamRounds[team.id] = { managerId, rounds: [] }
            cfpTeamRounds[team.id].rounds.push(p.cfpRound)
          }
        }

        // CCG appearance — one-time
        if (p.isConfChamp && !ccgAppDone.has(team.id)) {
          ccgAppDone.add(team.id)
          const aid = `${season}_ccg_app_${team.id}`
          if (!existingEventIds.has(aid)) {
            newScoringEvents.push({ season, manager_id: managerId, team_id: team.id,
              event_type: 'conf_champ_appearance', points: POINTS.confChampAppearance,
              week: p.week, game_id: aid })
          }
        }

        // CFP appearance — one-time
        if (p.isCfp && !cfpAppDone.has(team.id)) {
          cfpAppDone.add(team.id)
          const aid = `${season}_cfp_app_${team.id}`
          if (!existingEventIds.has(aid)) {
            newScoringEvents.push({ season, manager_id: managerId, team_id: team.id,
              event_type: 'cfp_appearance', points: POINTS.cfpAppearance,
              week: p.week, game_id: aid })
          }
        }
      }
    }

    // 6. CFP bye — in playoff but no first-round game
    // Teams that already played a first-round game in an earlier run must not get a bye
    const { data: r1Games } = await supabase
      .from('team_games').select('school').eq('season', season).eq('cfp_round', 'firstround')
    const r1Schools = new Set((r1Games || []).map(g => g.school))
    for (const [teamIdStr, { managerId, rounds }] of Object.entries(cfpTeamRounds)) {
      const teamId = Number(teamIdStr)
      const teamSchool = draftedTeams.find(t => t.id === teamId)?.school
      if (!rounds.includes('firstround') && !r1Schools.has(teamSchool)) {
        const bid = `${season}_cfp_bye_${teamId}`
        if (!existingEventIds.has(bid)) {
          newScoringEvents.push({ season, manager_id: managerId, team_id: teamId,
            event_type: 'cfp_bye', points: POINTS.cfpFirstRoundBye,
            week: 16, game_id: bid })
        }
      }
    }

    // 7. Write new game rows
    if (newGameRows.length > 0) {
      const { error } = await supabase.from('team_games').upsert(newGameRows, { onConflict: 'game_id', ignoreDuplicates: true })
      if (error) throw error
      console.log(`[update-scores] Inserted ${newGameRows.length} game rows`)
    }

    // 8. Write new scoring events one-by-one to prevent one failure blocking the batch
    let eventsInserted = 0
    for (const evt of newScoringEvents) {
      if (existingEventIds.has(evt.game_id)) continue
      const { error } = await supabase.from('Scoring_Events').insert(evt)
      if (!error) {
        eventsInserted++
        existingEventIds.add(evt.game_id)
      } else {
        console.warn(`[update-scores] Event insert failed: ${evt.game_id}`, error.message)
      }
    }

    // 9. RECONCILIATION — find team_games with points but no Scoring_Events entry
    // This catches any gaps from prior failed inserts and fixes them automatically
    const orphanedGames = []
    for (let from = 0; ; from += 1000) {
      const { data: pg } = await supabase
        .from('team_games')
        .select('game_id, school, points_earned, week, is_cfp, is_bowl, is_conference_championship, cfp_round, is_rival, opponent_rank')
        .eq('season', season)
        .gt('points_earned', 0)
        .order('game_id')
        .range(from, from + 999)
      orphanedGames.push(...(pg || []))
      if (!pg || pg.length < 1000) break
    }

    let reconciledCount = 0
    for (const og of (orphanedGames || [])) {
      if (existingEventIds.has(og.game_id)) continue

      // Find team and manager
      const team = draftedTeams.find(t => t.school === og.school)
      if (!team) continue
      const managerId = rosterByTeamId[team.id]
      if (!managerId) continue

      // Derive event type from game flags
      let eventType = 'regular_win'
      if (og.is_cfp) {
        if (og.cfp_round === 'championship') eventType = 'national_championship'
        else if (og.cfp_round === 'semifinal') eventType = 'cfp_semifinal_win'
        else if (og.cfp_round === 'quarterfinal') eventType = 'cfp_quarterfinal_win'
        else if (og.cfp_round === 'firstround') eventType = 'cfp_round1_win'
      } else if (og.is_conference_championship) {
        eventType = 'conf_champ_win'
      } else if (og.is_bowl) {
        eventType = 'bowl_win'
      } else if (og.is_rival && og.opponent_rank) {
        eventType = 'rival_top25_win'
      } else if (og.is_rival) {
        eventType = 'rival_win'
      } else if (og.opponent_rank) {
        eventType = 'top25_win'
      }

      const { error } = await supabase.from('Scoring_Events').insert({
        season, manager_id: managerId, team_id: team.id,
        event_type: eventType, points: og.points_earned,
        week: og.week, game_id: og.game_id,
      })
      if (!error) {
        reconciledCount++
        existingEventIds.add(og.game_id)
        console.log(`[reconcile] Fixed missing event: ${og.school} ${og.game_id} +${og.points_earned}pts`)
      }
    }

    if (reconciledCount > 0) {
      console.log(`[reconcile] Fixed ${reconciledCount} orphaned scoring events`)
    }

    // 10. APPEARANCE RECONCILIATION — build CCG / CFP appearance events from saved games
    // (win or lose), so they can never be missed by the main loop
    let appearanceFixed = 0
    const { data: postGames } = await supabase
      .from('team_games')
      .select('school, week, is_conference_championship, is_cfp')
      .eq('season', season)
      .or('is_conference_championship.eq.true,is_cfp.eq.true')
    const seenApp = new Set()
    for (const g of (postGames || [])) {
      const team = draftedTeams.find(t => t.school === g.school)
      if (!team) continue
      const managerId = rosterByTeamId[team.id]
      if (!managerId) continue
      const kinds = []
      if (g.is_conference_championship) kinds.push(['ccg_app', 'conf_champ_appearance', POINTS.confChampAppearance])
      if (g.is_cfp) kinds.push(['cfp_app', 'cfp_appearance', POINTS.cfpAppearance])
      for (const [prefix, type, pts] of kinds) {
        const aid = `${season}_${prefix}_${team.id}`
        if (seenApp.has(aid) || existingEventIds.has(aid)) continue
        seenApp.add(aid)
        const { error } = await supabase.from('Scoring_Events').insert({
          season, manager_id: managerId, team_id: team.id,
          event_type: type, points: pts, week: g.week, game_id: aid,
        })
        if (!error) { appearanceFixed++; existingEventIds.add(aid) }
        else console.warn(`[reconcile] appearance insert failed ${aid}:`, error.message)
      }
    }

    return res.status(200).json({
      success: true, season, appearanceFixed,
      newGames: newGameRows.length,
      newScoringEvents: eventsInserted,
      reconciledEvents: reconciledCount,
      rankingSource: 'espn_rank_at_game_time',
      teamsTracked: draftedTeams.length,
      teamsWithEspnId: Object.keys(espnIdToTeam).length,
    })

  } catch (err) {
    console.error('[update-scores] Error:', err)
    return res.status(500).json({ error: err.message })
  }
}
