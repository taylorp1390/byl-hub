// ═══════════════════════════════════════════════════
// LEAGUE SETTINGS AND SCHEDULE
// Everything that differs between leagues lives in league.js, roster.js,
// stats.js and logos.js. index.html and scorekeeper.html are the same for
// every league, apart from the <title> line. See README.md.
// ═══════════════════════════════════════════════════
const LEAGUE = {
  id: "byl",                 // never change: games saved on phones are stored under it
  name: "BYL Hoops",
  tagline: "Men's Basketball",
  season: "Fall 2026",
  location: "Massachusetts",
  notice: "",                // optional line in the footer
  colors: {
    background: "#0B1628", panel: "#111E33", panelLight: "#182844",
    accent: "#F05A1A", highlight: "#C8873A"
  },
  rules: {
    timeouts: 3,             // per team
    foulsWarning: 5,         // team fouls turn yellow
    foulsPenalty: 7,         // team fouls turn red
    topPerformer: "points",  // "points" or "efficiency"
    tiebreak: "point difference", // or "head to head"
    forfeitPoints: 0         // the winner's points in a forfeit; 0 leaves point difference alone
  }
};

// Scores are the OFFICIAL finals from the league results sheet. Player points
// in a box score can add up to a different total.
//
// Regular season weeks are numbers. Playoff rounds are text, such as "QF", and
// do not count in the standings. Replace "#1 Seed" and similar names with the
// real team names once they are known.
const SCHEDULE = [
  {
    week:1, date:"Sun, Sep 27, 2026", label:"Week 1",
    games:[
      { time:"7:00 PM", home:"Sharks",         away:"Bruisers",       court:"Court 1", homeScore:92, awayScore:75, status:"final",    scorekeeper:"John Ward" },
      { time:"7:00 PM", home:"Exscape Dribble",away:"Havoc",          court:"Court 2", homeScore:88, awayScore:66, status:"final",    scorekeeper:"Clayton McLaren" },
      { time:"8:00 PM", home:"Renegades",      away:"Flight",         court:"Court 1", homeScore:65, awayScore:87, status:"final",    scorekeeper:"DJ Beckford" },
      { time:"8:00 PM", home:"Grim Wolves",    away:"One For All",    court:"Court 2", homeScore:88, awayScore:85, status:"final",    scorekeeper:"Sean McCall" },
    ]
  },
  {
    week:2, date:"Sun, Oct 4, 2026", label:"Week 2",
    games:[
      { time:"7:00 PM", home:"Sharks",         away:"One For All",    court:"Court 1", homeScore:62, awayScore:92, status:"final" },
      { time:"7:00 PM", home:"Bruisers",       away:"Flight",         court:"Court 2", homeScore:59, awayScore:91, status:"final" },
      { time:"8:00 PM", home:"Renegades",      away:"Exscape Dribble",court:"Court 1", homeScore:82, awayScore:104, status:"final" },
      { time:"8:00 PM", home:"Havoc",          away:"Grim Wolves",    court:"Court 2", homeScore:79, awayScore:74, status:"final" },
    ]
  },
  {
    week:3, date:"Sun, Oct 11, 2026", label:"Week 3",
    games:[
      { time:"7:00 PM", home:"Sharks",         away:"Havoc",          court:"Court 1", homeScore:82,  awayScore:104, status:"final" },
      { time:"7:00 PM", home:"Renegades",      away:"One For All",    court:"Court 2", homeScore:72,  awayScore:66,  status:"final" },
      { time:"8:00 PM", home:"Flight",         away:"Exscape Dribble",court:"Court 1", homeScore:78,  awayScore:61,  status:"final" },
      { time:"8:00 PM", home:"Bruisers",       away:"Grim Wolves",    court:"Court 2", homeScore:71,  awayScore:82,  status:"final" },
    ]
  },
  {
    week:4, date:"Sun, Oct 18, 2026", label:"Week 4",
    games:[
      { time:"7:00 PM", home:"Exscape Dribble",away:"Grim Wolves",    court:"Court 1", homeScore:75,  awayScore:66,  status:"final" },
      { time:"7:00 PM", home:"Flight",         away:"One For All",    court:"Court 2", homeScore:71,  awayScore:58,  status:"final" },
      { time:"8:00 PM", home:"Bruisers",       away:"Havoc",          court:"Court 1", homeScore:54,  awayScore:72,  status:"final" },
      { time:"8:00 PM", home:"Renegades",      away:"Sharks",         court:"Court 2", homeScore:78,  awayScore:99,  status:"final" },
    ]
  },
  {
    week:5, date:"Sun, Oct 25, 2026", label:"Week 5",
    games:[
      { time:"7:00 PM", home:"Grim Wolves",    away:"Renegades",      court:"Court 1", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"7:00 PM", home:"Exscape Dribble",away:"Bruisers",       court:"Court 2", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"8:00 PM", home:"One For All",    away:"Havoc",          court:"Court 1", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"8:00 PM", home:"Flight",         away:"Sharks",         court:"Court 2", homeScore:null, awayScore:null, status:"upcoming" },
    ]
  },
  {
    week:6, date:"Sun, Nov 1, 2026", label:"Week 6 — Regular Season Final",
    games:[
      { time:"7:00 PM", home:"Grim Wolves",    away:"Flight",         court:"Court 1", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"7:00 PM", home:"Havoc",          away:"Renegades",      court:"Court 2", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"8:00 PM", home:"One For All",    away:"Bruisers",       court:"Court 1", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"8:00 PM", home:"Sharks",         away:"Exscape Dribble",court:"Court 2", homeScore:null, awayScore:null, status:"upcoming" },
    ]
  },
  {
    week:"QF", date:"Sun, Nov 8, 2026", label:"Quarterfinals",
    games:[
      { time:"7:00 PM", home:"#2 Seed", away:"#7 Seed", court:"Court 1", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"7:00 PM", home:"#4 Seed", away:"#5 Seed", court:"Court 2", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"8:00 PM", home:"#3 Seed", away:"#6 Seed", court:"Court 1", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"8:00 PM", home:"#1 Seed", away:"#8 Seed", court:"Court 2", homeScore:null, awayScore:null, status:"upcoming" },
    ]
  },
  {
    week:"SF", date:"Sun, Nov 15, 2026", label:"Semifinals",
    games:[
      { time:"7:00 PM", home:"Winner 1v8", away:"Winner 4v5", court:"Court 2", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"8:00 PM", home:"Winner 2v7", away:"Winner 3v6", court:"Court 2", homeScore:null, awayScore:null, status:"upcoming" },
    ]
  },
  {
    week:"F", date:"Sun, Nov 22, 2026", label:"🏆 Championship",
    games:[
      { time:"7:00 PM", home:"SF Winner", away:"SF Winner", court:"Court 2", homeScore:null, awayScore:null, status:"upcoming" },
    ]
  },
];
