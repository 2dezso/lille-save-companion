// Edit this file to update the trophy cabinet. Source: the manager bio in the game.
// TROPHIES: every trophy that gets a card, grouped by `club`. `img` is looked for in site/trophies/ (drop a file in
// with that exact name). Until a file exists, a placeholder cup is drawn instead.
// Only trophies you have won (a 'winner' row in HONOURS) appear in the cabinet. Add a TROPHIES entry for a new trophy.
window.TROPHIES = [
  // --- Lille OSC ---
  { id: 'ligue1',    club: 'Lille OSC', abbr: 'L1',   name: 'Ligue 1',                img: 'trophies/ligue1.png',                colour: '#e8c64a' },
  { id: 'coupe',     club: 'Lille OSC', abbr: 'CDF',  name: 'Coupe de France',        img: 'trophies/coupe-de-france.png',       colour: '#c8a45a' },
  { id: 'champions', club: 'Lille OSC', abbr: 'TDC',  name: 'Trophée des Champions',  img: 'trophies/trophee-des-champions.png', colour: '#b9c3d6' },
  { id: 'ucl',       club: 'Lille OSC', abbr: 'UCL',  name: 'UEFA Champions League',  img: 'trophies/champions-league.png',      colour: '#8fb4ff' },
  { id: 'uel',       club: 'Lille OSC', abbr: 'UEL',  name: 'UEFA Europa League',     img: 'trophies/europa-league.png',         colour: '#f2a65a' },
  { id: 'uecl',      club: 'Lille OSC', abbr: 'UECL', name: 'UEFA Conference League', img: 'trophies/conference-league.png',     colour: '#6fe08f' },
  { id: 'supercup',  club: 'Lille OSC', abbr: 'USC',  name: 'UEFA Super Cup',         img: 'trophies/super-cup.png',             colour: '#d58fff' },
  // --- Sheffield Wednesday ---
  { id: 'l1',        club: 'Sheffield Wednesday', abbr: 'L1',  name: 'Sky Bet League One',    img: 'trophies/league-one.png',   colour: '#e8c64a' },
  { id: 'facup',     club: 'Sheffield Wednesday', abbr: 'FAC', name: 'The Emirates FA Cup',   img: 'trophies/fa-cup.png',       colour: '#c8a45a' },
  { id: 'vertu',     club: 'Sheffield Wednesday', abbr: 'VT',  name: 'Vertu Trophy',          img: 'trophies/vertu-trophy.png', colour: '#6fb7e0' },
  // --- Chester ---
  { id: 'nl',        club: 'Chester', abbr: 'NL',  name: 'Enterprise National League', img: 'trophies/national-league.png', colour: '#e8c64a' },
  { id: 'fatrophy',  club: 'Chester', abbr: 'FAT', name: 'The Isuzu FA Trophy',        img: 'trophies/fa-trophy.png',       colour: '#c8a45a' },
  // --- Llanelli Town ---
  { id: 'cymru',     club: 'Llanelli Town', abbr: 'CS', name: 'Novira Cymru South', img: 'trophies/cymru-south.png', colour: '#e8c64a' },
  // --- Manager awards ---
  { id: 'moy_nl',    club: 'Manager awards', abbr: 'MOY', name: 'National League Manager of the Year', img: 'trophies/award-national-league.png', colour: '#d58fff' },
  { id: 'mos_l1',    club: 'Manager awards', abbr: 'MOS', name: 'League One Manager of the Season',    img: 'trophies/award-league-one.png',      colour: '#d58fff' },
];
// HONOURS: one row per result. `season` is the year the season STARTED (2033 = 2033/34). Leave it out if unknown.
// type: 'winner' or 'runner-up'.
// Years in the game's bio are calendar years: spring finals (cups, leagues) belong to the season that started the
// year before. The Trophée des Champions is played in the summer, so it belongs to the season that starts that year.
window.HONOURS = [
  { trophy: 'cymru',     season: 2028, type: 'winner' },
  { trophy: 'nl',        season: 2030, type: 'winner' },
  { trophy: 'fatrophy',  season: 2030, type: 'winner' },
  { trophy: 'l1',        season: 2031, type: 'winner' },
  { trophy: 'facup',     season: 2031, type: 'winner' },
  { trophy: 'vertu',     season: 2031, type: 'winner' },
  { trophy: 'coupe',     season: 2033, type: 'winner' },
  { trophy: 'coupe',     season: 2034, type: 'winner' },
  { trophy: 'coupe',     season: 2035, type: 'winner' },
  { trophy: 'champions', season: 2035, type: 'winner' },
  { trophy: 'champions', season: 2036, type: 'winner' },
  { trophy: 'ligue1',    season: 2035, type: 'runner-up' },
  { trophy: 'moy_nl',    type: 'winner' },
  { trophy: 'mos_l1',    type: 'winner' },
];
