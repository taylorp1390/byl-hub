// DEMO LEAGUE: settings and schedule. All teams, players and results are made up.
// See the README for how these files work.
const LEAGUE = {
  id: "demo",                // never change: games saved on phones are stored under it
  name: "Sample City League",
  tagline: "Demo",
  season: "Fall 2026",
  location: "",
  notice: "Demo league with made-up teams, players and results",
  colors: {
    background: "#0E1A1C", panel: "#14262A", panelLight: "#1D353A",
    accent: "#2DB38A", highlight: "#E0A84A"
  },
  rules: {
    timeouts: 3,             // per team
    foulsWarning: 5,         // team fouls turn yellow
    foulsPenalty: 7,         // team fouls turn red
    topPerformer: "points",  // "points" or "efficiency"
    tiebreak: "head to head", // or "point difference"
    forfeitPoints: 0         // the winner's points in a forfeit; 0 leaves point difference alone
  }
};

// Regular season weeks are numbers. Playoff rounds are text, such as "SF", and
// do not count in the standings.
const SCHEDULE = [
  {
    week:1, date:"Thu, Oct 22, 2026", label:"Week 1",
    games:[
      { time:"7:00 PM", home:"Harbor Hawks", away:"Backdoor Cuts", court:"Main Court", homeScore:94, awayScore:58, status:"final" },
      { time:"8:00 PM", home:"Uptown Five", away:"Ironworks", court:"Main Court", homeScore:60, awayScore:69, status:"final" },
      { time:"9:00 PM", home:"Night Shift", away:"Bricklayers", court:"Main Court", homeScore:90, awayScore:63, status:"final" },
    ]
  },
  {
    week:2, date:"Thu, Oct 29, 2026", label:"Week 2",
    games:[
      { time:"7:00 PM", home:"Uptown Five", away:"Harbor Hawks", court:"Main Court", homeScore:71, awayScore:75, status:"final" },
      { time:"8:00 PM", home:"Backdoor Cuts", away:"Bricklayers", court:"Main Court", homeScore:71, awayScore:66, status:"final" },
      { time:"9:00 PM", home:"Night Shift", away:"Ironworks", court:"Main Court", homeScore:86, awayScore:69, status:"final" },
    ]
  },
  {
    week:3, date:"Thu, Nov 5, 2026", label:"Week 3",
    games:[
      { time:"7:00 PM", home:"Harbor Hawks", away:"Bricklayers", court:"Main Court", homeScore:77, awayScore:71, status:"final" },
      { time:"8:00 PM", home:"Night Shift", away:"Uptown Five", court:"Main Court", homeScore:79, awayScore:74, status:"final" },
      { time:"9:00 PM", home:"Backdoor Cuts", away:"Ironworks", court:"Main Court", homeScore:83, awayScore:56, status:"final" },
    ]
  },
  {
    week:4, date:"Thu, Nov 12, 2026", label:"Week 4",
    games:[
      { time:"7:00 PM", home:"Night Shift", away:"Harbor Hawks", court:"Main Court", homeScore:64, awayScore:87, status:"final" },
      { time:"8:00 PM", home:"Bricklayers", away:"Ironworks", court:"Main Court", homeScore:59, awayScore:83, status:"final" },
      { time:"9:00 PM", home:"Backdoor Cuts", away:"Uptown Five", court:"Main Court", homeScore:54, awayScore:69, status:"final" },
    ]
  },
  {
    week:5, date:"Thu, Nov 19, 2026", label:"Week 5 — Regular Season Final",
    games:[
      { time:"7:00 PM", home:"Harbor Hawks", away:"Ironworks", court:"Main Court", homeScore:75, awayScore:80, status:"final" },
      { time:"8:00 PM", home:"Backdoor Cuts", away:"Night Shift", court:"Main Court", homeScore:71, awayScore:89, status:"final" },
      { time:"9:00 PM", home:"Bricklayers", away:"Uptown Five", court:"Main Court", homeScore:68, awayScore:47, status:"final" },
    ]
  },
  {
    week:"SF", date:"Thu, Dec 3, 2026", label:"Semifinals",
    games:[
      { time:"7:00 PM", home:"Harbor Hawks", away:"Backdoor Cuts", court:"Main Court", homeScore:70, awayScore:72, status:"final" },
      { time:"8:00 PM", home:"Night Shift", away:"Ironworks", court:"Main Court", homeScore:76, awayScore:82, status:"final" },
    ]
  },
  {
    week:"F", date:"Thu, Dec 10, 2026", label:"🏆 Championship",
    games:[
      { time:"7:00 PM", home:"Ironworks", away:"Backdoor Cuts", court:"Main Court", homeScore:72, awayScore:73, status:"final" },
    ]
  },
];
