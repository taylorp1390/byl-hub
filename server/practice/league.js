// PRACTICE LEAGUE: the demo league's made-up teams with games still to play, for trying Send game.
const LEAGUE = {
  id: "practice",
  name: "Practice League",
  tagline: "Practice",
  season: "Winter 2027",
  location: "",
  notice: "Practice league with made-up teams and players",
  timeZone: "America/New_York",
  colors: {
    background: "#101626", panel: "#18213A", panelLight: "#222E4E",
    accent: "#4C8DFF", highlight: "#E0A84A"
  },
  rules: { timeouts: 3, foulsWarning: 5, foulsPenalty: 7, topPerformer: "points",
    tiebreak: "head to head", forfeitPoints: 0 }
};

const SCHEDULE = [
  {
    week:1, date:"Tue, Jan 5, 2027", label:"Week 1",
    games:[
      { time:"7:00 PM", home:"Harbor Hawks", away:"Backdoor Cuts", court:"Main Court", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"8:00 PM", home:"Uptown Five", away:"Ironworks", court:"Main Court", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"9:00 PM", home:"Night Shift", away:"Bricklayers", court:"Main Court", homeScore:null, awayScore:null, status:"upcoming" },
    ]
  },
  {
    week:2, date:"Tue, Jan 12, 2027", label:"Week 2",
    games:[
      { time:"7:00 PM", home:"Uptown Five", away:"Harbor Hawks", court:"Main Court", homeScore:null, awayScore:null, status:"upcoming" },
      { time:"8:00 PM", home:"Backdoor Cuts", away:"Bricklayers", court:"Main Court", homeScore:null, awayScore:null, status:"upcoming" },
      { date:"Wed, Jan 13, 2027", time:"8:00 PM", home:"Night Shift", away:"Ironworks", court:"Main Court", homeScore:null, awayScore:null, status:"upcoming" },
    ]
  },
  {
    week:"F", date:"Tue, Jan 19, 2027", label:"Championship",
    games:[
      { time:"7:00 PM", home:"#1 Seed", away:"#2 Seed", court:"Main Court", homeScore:null, awayScore:null, status:"upcoming" },
    ]
  }
];
