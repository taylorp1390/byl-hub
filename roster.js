// ═══════════════════════════════════════════════════
// SHARED ROSTER: the only place teams and players are listed.
// Used by both index.html (Hub) and scorekeeper.html. Keep all three files
// in the same folder.
//
// Rules
//  - Never change or reuse an id (p34c, p34d and p34e are retired). Stats are matched to players by id.
//  - Changing a jersey number, or correcting a name, here updates both apps.
//  - fillIn:true keeps a player out of the Hub's rosters and leaders.
//  - When the Scorekeeper exports a new player, paste its line below.
// ═══════════════════════════════════════════════════
const TEAMS_BASE = [
  { id:"flight",    name:"Flight",         captain:"Aaron Calixte"  },
  { id:"exscape",   name:"Exscape Dribble",captain:"Manny Monteiro" },
  { id:"oneforall", name:"One For All",    captain:"Jake Tulloch"   },
  { id:"grimwolves",name:"Grim Wolves",    captain:"Tafari Kidd"    },
  { id:"sharks",    name:"Sharks",         captain:"Kevin Lambert"  },
  { id:"havoc",     name:"Havoc",          captain:"Allen Abunaw"   },
  { id:"renegades", name:"Renegades",      captain:"Cam Moniz"      },
  { id:"bruisers",  name:"Bruisers",       captain:"Sean McCall"    },
];

const PLAYERS_BASE = [
  // FLIGHT
  { id:"p1",   name:"Aaron Calixte",      team:"flight",    teamName:"Flight",         num:"1",   captain:true },
  { id:"p2",   name:"Aly Tran",           team:"flight",    teamName:"Flight",         num:"3"  },
  { id:"p3",   name:"Ronnie Turner",      team:"flight",    teamName:"Flight",         num:"6"  },
  { id:"p4",   name:"Shane Coleman",      team:"flight",    teamName:"Flight",         num:"—"  },
  { id:"p5",   name:"Kevin Bui",          team:"flight",    teamName:"Flight",         num:"5"  },
  { id:"p6",   name:"Saleek Marshall",    team:"flight",    teamName:"Flight",         num:"29" },
  { id:"p7",   name:"Arinze Obiora",      team:"flight",    teamName:"Flight",         num:"3"  },
  { id:"p8",   name:"Tim Clifford",       team:"flight",    teamName:"Flight",         num:"00" },
  // EXSCAPE DRIBBLE
  { id:"p9",   name:"Manny Monteiro",     team:"exscape",   teamName:"Exscape Dribble",num:"11",  captain:true },
  { id:"p10",  name:"Anthony Petrilli",   team:"exscape",   teamName:"Exscape Dribble",num:"—"  },
  { id:"p11",  name:"Elton Fonseca",      team:"exscape",   teamName:"Exscape Dribble",num:"—"  },
  { id:"p12",  name:"Aaron Jaynes",       team:"exscape",   teamName:"Exscape Dribble",num:"24" },
  { id:"p13",  name:"Larry Fonseca",      team:"exscape",   teamName:"Exscape Dribble",num:"—"  },
  { id:"p14",  name:"Njavan Stewart",     team:"exscape",   teamName:"Exscape Dribble",num:"00" },
  { id:"p15",  name:"Amarilsom Lopes",    team:"exscape",   teamName:"Exscape Dribble",num:"0"  },
  { id:"p16",  name:"Jamal Brown",        team:"exscape",   teamName:"Exscape Dribble",num:"50" },
  { id:"p17",  name:"Mike Noonan",        team:"exscape",   teamName:"Exscape Dribble",num:"34" },
  { id:"p17b", name:"Phil Leotsakos",     team:"exscape",   teamName:"Exscape Dribble",num:"14" },
  // RENEGADES
  { id:"p18",  name:"Cam Moniz",          team:"renegades", teamName:"Renegades",      num:"24",  captain:true },
  { id:"p19",  name:"Jimmie Melton",      team:"renegades", teamName:"Renegades",      num:"32" },
  { id:"p20",  name:"Wally Callam",       team:"renegades", teamName:"Renegades",      num:"2"  },
  { id:"p21",  name:"Rudy Jean",          team:"renegades", teamName:"Renegades",      num:"6"  },
  { id:"p22",  name:"Precious Okoh",      team:"renegades", teamName:"Renegades",      num:"—"  },
  { id:"p23",  name:"Calvin Pierre",      team:"renegades", teamName:"Renegades",      num:"—"  },
  { id:"p24",  name:"Chris Bazile",       team:"renegades", teamName:"Renegades",      num:"—"  },
  { id:"p25",  name:"Clayton McLaren",    team:"renegades", teamName:"Renegades",      num:"0"  },
  // SHARKS
  { id:"p26",  name:"Kevin Lambert",      team:"sharks",    teamName:"Sharks",         num:"00",   captain:true },
  { id:"p27",  name:"DJ Beckford",        team:"sharks",    teamName:"Sharks",         num:"33"  },
  { id:"p28",  name:"MJ Cardoso",         team:"sharks",    teamName:"Sharks",         num:"—"  },
  { id:"p29",  name:"Pat McCarthy",       team:"sharks",    teamName:"Sharks",         num:"—"  },
  { id:"p30",  name:"Nick Simpson",       team:"sharks",    teamName:"Sharks",         num:"000"  },
  { id:"p31",  name:"Ryan Hayes",         team:"sharks",    teamName:"Sharks",         num:"77" },
  { id:"p32",  name:"Tony Eddy",          team:"sharks",    teamName:"Sharks",         num:"—"  },
  { id:"p33",  name:"Tyrell Smith",       team:"sharks",    teamName:"Sharks",         num:"—"  },
  { id:"p34",  name:"Sayvon Houston",     team:"sharks",    teamName:"Sharks",         num:"—"  },
  { id:"p34b", name:"Rashon",             team:"sharks",    teamName:"Sharks",         num:"6",   fillIn:true },
  { id:"p34f", name:"Fill-In",            team:"sharks",    teamName:"Sharks",         num:"00",  fillIn:true },
  { id:"p34g", name:"Fill-In",            team:"sharks",    teamName:"Sharks",         num:"00",  fillIn:true },
  { id:"p34h", name:"Wilson Monteiro",     team:"sharks",    teamName:"Sharks",         num:"7"  },
  // HAVOC
  { id:"p35",  name:"Allen Abunaw",       team:"havoc",     teamName:"Havoc",          num:"37",  captain:true },
  { id:"p36",  name:"Andrew Valle",       team:"havoc",     teamName:"Havoc",          num:"35" },
  { id:"p37",  name:"Bill Pierre",        team:"havoc",     teamName:"Havoc",          num:"3"  },
  { id:"p38",  name:"Carlos Andrade",     team:"havoc",     teamName:"Havoc",          num:"11" },
  { id:"p39",  name:"Amare Appleberry",   team:"havoc",     teamName:"Havoc",          num:"00" },
  { id:"p40",  name:"Vant Thompson",      team:"havoc",     teamName:"Havoc",          num:"—"  },
  { id:"p41",  name:"Christian Hon",      team:"havoc",     teamName:"Havoc",          num:"00" },
  { id:"p42",  name:"Taymien Cherry",     team:"havoc",     teamName:"Havoc",          num:"—"  },
  // ONE FOR ALL
  { id:"p43",  name:"Jake Tulloch",       team:"oneforall", teamName:"One For All",    num:"30",  captain:true },
  { id:"p44",  name:"Andy Groh",          team:"oneforall", teamName:"One For All",    num:"33" },
  { id:"p45",  name:"Charlie Large",      team:"oneforall", teamName:"One For All",    num:"42" },
  { id:"p46",  name:"Eddy Aldama",        team:"oneforall", teamName:"One For All",    num:"00" },
  { id:"p47",  name:"Josh Santos",        team:"oneforall", teamName:"One For All",    num:"00" },
  { id:"p48",  name:"Brandan Burke",      team:"oneforall", teamName:"One For All",    num:"—"  },
  { id:"p49",  name:"John Ward",          team:"oneforall", teamName:"One For All",    num:"00" },
  { id:"p50",  name:"Ethan Gaffney",      team:"oneforall", teamName:"One For All",    num:"—"  },
  { id:"p50b", name:"Fill-In",            team:"oneforall", teamName:"One For All",    num:"31",  fillIn:true },
  // BRUISERS
  { id:"p51",  name:"Sean McCall",        team:"bruisers",  teamName:"Bruisers",       num:"5",   captain:true },
  { id:"p52",  name:"Rashad Davis",       team:"bruisers",  teamName:"Bruisers",       num:"21" },
  { id:"p53",  name:"Mission Vieira",     team:"bruisers",  teamName:"Bruisers",       num:"8"  },
  { id:"p54",  name:"Randy Jean-Francois",team:"bruisers",  teamName:"Bruisers",       num:"42" },
  { id:"p55",  name:"Chris Torres Rivera",team:"bruisers",  teamName:"Bruisers",       num:"08" },
  { id:"p56",  name:"Lury Assombo",       team:"bruisers",  teamName:"Bruisers",       num:"4"  },
  // GRIM WOLVES
  { id:"p57",  name:"Tafari Kidd",        team:"grimwolves",teamName:"Grim Wolves",    num:"8",   captain:true },
  { id:"p58",  name:"Mike Ward",          team:"grimwolves",teamName:"Grim Wolves",    num:"30" },
  { id:"p59",  name:"Carl Occeus",        team:"grimwolves",teamName:"Grim Wolves",    num:"4"  },
  { id:"p60",  name:"Kailen Larkin",      team:"grimwolves",teamName:"Grim Wolves",    num:"29" },
  { id:"p61",  name:"Kevin Wade",         team:"grimwolves",teamName:"Grim Wolves",    num:"—"  },
  { id:"p62",  name:"Teddy Klein",        team:"grimwolves",teamName:"Grim Wolves",    num:"28" },
  { id:"p63",  name:"Glizz Hardaway",     team:"grimwolves",teamName:"Grim Wolves",    num:"24" },
  { id:"p64",  name:"Mike",               team:"grimwolves",teamName:"Grim Wolves",    num:"30" },
  { id:"p65",  name:"Fill-In",            team:"grimwolves",teamName:"Grim Wolves",    num:"32",  fillIn:true },
  { id:"p66",  name:"Fill-In",            team:"grimwolves",teamName:"Grim Wolves",    num:"8",   fillIn:true },
];
