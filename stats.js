// Box scores, one entry per game. Paste each finished game from the Scorekeeper
// inside the braces. The key and the scores must match the game in league.js.
const GAME_STATS = {
  "W1-sharks-bruisers": {
    week:1, date:"Sun, Sep 27, 2026",
    home:"Sharks", homeId:"sharks", homeScore:92,
    away:"Bruisers", awayId:"bruisers", awayScore:75,
    homePlayers:[
      {pid:"p31", name:"Ryan Hayes",   num:"77", pts:36, reb:6,  ast:1, stl:1, blk:0, to:0, fgm:15,fga:21,tpm:3,tpa:6, ftm:3,fta:3},
      {pid:"p34b",name:"Rashon",       num:"6",  pts:18, reb:5,  ast:2, stl:0, blk:1, to:1, fgm:7, fga:17,tpm:4,tpa:11,ftm:0,fta:0},
      {pid:"p30", name:"Nick Simpson", num:"000",pts:17, reb:2,  ast:2, stl:0, blk:1, to:1, fgm:7, fga:15,tpm:3,tpa:10,ftm:0,fta:2},
      {pid:"p27", name:"DJ Beckford",  num:"33", pts:14, reb:9,  ast:2, stl:1, blk:0, to:1, fgm:6, fga:16,tpm:1,tpa:8, ftm:1,fta:1},
      {pid:"p26", name:"Kevin Lambert",num:"00", pts:11, reb:3,  ast:5, stl:1, blk:4, to:0, fgm:5, fga:12,tpm:1,tpa:7, ftm:0,fta:0},
      {pid:"p34f",name:"Fill-In",      num:"00", pts:0,  reb:0,  ast:3, stl:0, blk:1, to:1, fgm:0, fga:1, tpm:0,tpa:1, ftm:0,fta:0},
    ],
    awayPlayers:[
      {pid:"p53", name:"Mission Vieira",     num:"8",  pts:22, reb:8,  ast:5, stl:1, blk:2, to:0, fgm:9, fga:13,tpm:3,tpa:6, ftm:1,fta:1},
      {pid:"p51", name:"Sean McCall",        num:"5",  pts:20, reb:6,  ast:1, stl:2, blk:3, to:0, fgm:7, fga:18,tpm:2,tpa:7, ftm:4,fta:6},
      {pid:"p55", name:"Chris Torres Rivera",num:"8",  pts:17, reb:2,  ast:0, stl:1, blk:3, to:0, fgm:6, fga:14,tpm:4,tpa:7, ftm:1,fta:2},
      {pid:"p56", name:"Lury Assombo",       num:"4",  pts:8,  reb:3,  ast:4, stl:2, blk:3, to:0, fgm:3, fga:11,tpm:2,tpa:10,ftm:0,fta:0},
      {pid:"p54", name:"Randy Jean-Francois",num:"42", pts:6,  reb:1,  ast:0, stl:0, blk:0, to:0, fgm:3, fga:11,tpm:0,tpa:4, ftm:0,fta:0},
      {pid:"p52", name:"Rashad Davis",       num:"21", pts:2,  reb:4,  ast:1, stl:0, blk:0, to:1, fgm:1, fga:6, tpm:0,tpa:0, ftm:0,fta:3},
    ]
  },
  "W1-exscape-havoc": {
    week:1, date:"Sun, Sep 27, 2026",
    home:"Exscape Dribble", homeId:"exscape", homeScore:88,
    away:"Havoc", awayId:"havoc", awayScore:66,
    homePlayers:[
      {pid:"p9",   name:"Manny Monteiro", num:"11", pts:21, reb:2,  ast:5, stl:0, blk:1, to:1, fgm:7, fga:10,tpm:7,tpa:10,ftm:0,fta:0},
      {pid:"p16",  name:"Jamal Brown",    num:"50", pts:14, reb:3,  ast:3, stl:0, blk:4, to:0, fgm:7, fga:12,tpm:0,tpa:2, ftm:0,fta:0},
      {pid:"p14",  name:"Njavan Stewart", num:"00", pts:16, reb:6,  ast:3, stl:0, blk:2, to:2, fgm:6, fga:10,tpm:4,tpa:6, ftm:0,fta:0},
      {pid:"p12",  name:"Aaron Jaynes",   num:"24", pts:12, reb:9,  ast:2, stl:0, blk:2, to:2, fgm:6, fga:9, tpm:0,tpa:0, ftm:0,fta:1},
      {pid:"p15",  name:"Amarilsom Lopes",num:"0",  pts:10, reb:3,  ast:2, stl:0, blk:0, to:0, fgm:4, fga:6, tpm:1,tpa:2, ftm:1,fta:2},
      {pid:"p17",  name:"Mike Noonan",    num:"34", pts:6,  reb:4,  ast:4, stl:1, blk:2, to:2, fgm:2, fga:8, tpm:1,tpa:5, ftm:1,fta:2},
      {pid:"p17b", name:"Phil Leotsakos", num:"14", pts:5,  reb:6,  ast:2, stl:0, blk:1, to:2, fgm:2, fga:4, tpm:0,tpa:1, ftm:1,fta:2},
    ],
    awayPlayers:[
      {pid:"p35", name:"Allen Abunaw",   num:"37", pts:18, reb:4,  ast:1, stl:2, blk:0, to:2, fgm:8, fga:19,tpm:1,tpa:3, ftm:1,fta:2},
      {pid:"p38", name:"Carlos Andrade", num:"11", pts:15, reb:0,  ast:1, stl:0, blk:0, to:2, fgm:5, fga:12,tpm:2,tpa:7, ftm:3,fta:5},
      {pid:"p39", name:"Amare Appleberry",num:"00",pts:14, reb:1,  ast:3, stl:0, blk:0, to:0, fgm:6, fga:15,tpm:2,tpa:7, ftm:0,fta:0},
      {pid:"p37", name:"Bill Pierre",    num:"3",  pts:7,  reb:3,  ast:1, stl:0, blk:0, to:0, fgm:1, fga:3, tpm:1,tpa:3, ftm:4,fta:4},
      {pid:"p41", name:"Christian Hon",  num:"00", pts:6,  reb:3,  ast:0, stl:1, blk:0, to:0, fgm:2, fga:3, tpm:0,tpa:0, ftm:2,fta:2},
      {pid:"p36", name:"Andrew Valle",   num:"35", pts:6,  reb:1,  ast:3, stl:2, blk:0, to:1, fgm:2, fga:7, tpm:2,tpa:7, ftm:0,fta:0},
    ]
  },
  "W1-renegades-flight": {
    week:1, date:"Sun, Sep 27, 2026",
    home:"Renegades", homeId:"renegades", homeScore:65,
    away:"Flight", awayId:"flight", awayScore:87,
    homePlayers:[
      {pid:"p20", name:"Wally Callam",    num:"2",  pts:17, reb:12, ast:0, stl:0, blk:1, to:1, fgm:7, fga:14,tpm:1,tpa:5, ftm:2,fta:2},
      {pid:"p25", name:"Clayton McLaren", num:"0",  pts:18, reb:5,  ast:1, stl:0, blk:3, to:3, fgm:5, fga:14,tpm:2,tpa:6, ftm:6,fta:6},
      {pid:"p18", name:"Cam Moniz",       num:"24", pts:13, reb:4,  ast:1, stl:2, blk:1, to:0, fgm:5, fga:9, tpm:3,tpa:7, ftm:0,fta:0},
      {pid:"p19", name:"Jimmie Melton",   num:"32", pts:12, reb:7,  ast:0, stl:1, blk:0, to:4, fgm:5, fga:13,tpm:2,tpa:4, ftm:0,fta:0},
      {pid:"p21", name:"Rudy Jean",       num:"6",  pts:6,  reb:4,  ast:4, stl:0, blk:3, to:3, fgm:1, fga:14,tpm:1,tpa:10,ftm:3,fta:4},
    ],
    awayPlayers:[
      {pid:"p7",  name:"Arinze Obiora",   num:"3",  pts:29, reb:9,  ast:4, stl:0, blk:1, to:1, fgm:14,fga:28,tpm:1,tpa:6, ftm:0,fta:3},
      {pid:"p8",  name:"Tim Clifford",    num:"00", pts:20, reb:10, ast:0, stl:2, blk:1, to:1, fgm:8, fga:12,tpm:0,tpa:0, ftm:4,fta:4},
      {pid:"p2",  name:"Aly Tran",        num:"3",  pts:19, reb:4,  ast:4, stl:0, blk:1, to:1, fgm:8, fga:15,tpm:3,tpa:9, ftm:0,fta:0},
      {pid:"p3",  name:"Ronnie Turner",   num:"6",  pts:15, reb:9,  ast:2, stl:0, blk:1, to:4, fgm:6, fga:9, tpm:1,tpa:4, ftm:2,fta:3},
      {pid:"p1",  name:"Aaron Calixte",   num:"1",  pts:9,  reb:5,  ast:9, stl:1, blk:0, to:2, fgm:4, fga:12,tpm:1,tpa:9, ftm:0,fta:0},
      {pid:"p5",  name:"Kevin Bui",       num:"5",  pts:0,  reb:2,  ast:1, stl:0, blk:0, to:1, fgm:0, fga:1, tpm:0,tpa:1, ftm:0,fta:0},
    ]
  },
  "W1-grimwolves-oneforall": {
    week:1, date:"Sun, Sep 27, 2026",
    home:"Grim Wolves", homeId:"grimwolves", homeScore:88,
    away:"One For All", awayId:"oneforall", awayScore:85,
    homePlayers:[
      {pid:"p64", name:"Mike",        num:"30", pts:29, reb:7,  ast:1, stl:0, blk:2, to:2, fgm:11,fga:21,tpm:3,tpa:7, ftm:4,fta:4},
      {pid:"p57", name:"Tafari Kidd", num:"8",  pts:15, reb:4,  ast:2, stl:0, blk:0, to:0, fgm:7, fga:9, tpm:1,tpa:3, ftm:0,fta:1},
      {pid:"p65", name:"Fill-In",     num:"32", pts:15, reb:1,  ast:2, stl:0, blk:0, to:0, fgm:6, fga:11,tpm:3,tpa:7, ftm:0,fta:0},
      {pid:"p62", name:"Teddy Klein", num:"28", pts:13, reb:3,  ast:1, stl:0, blk:0, to:2, fgm:4, fga:14,tpm:3,tpa:10,ftm:2,fta:2},
      {pid:"p59", name:"Carl Occeus", num:"4",  pts:10, reb:5,  ast:1, stl:0, blk:0, to:0, fgm:5, fga:10,tpm:0,tpa:1, ftm:0,fta:0},
      {pid:"p60", name:"Kailen Larkin",num:"29",pts:7,  reb:0,  ast:0, stl:0, blk:0, to:1, fgm:2, fga:3, tpm:0,tpa:0, ftm:3,fta:4},
      {pid:"p66", name:"Fill-In",     num:"8",  pts:0,  reb:0,  ast:0, stl:0, blk:0, to:0, fgm:0, fga:0, tpm:0,tpa:0, ftm:0,fta:0},
    ],
    awayPlayers:[
      {pid:"p46", name:"Eddy Aldama",  num:"00", pts:28, reb:6,  ast:1, stl:1, blk:1, to:1, fgm:12,fga:20,tpm:2,tpa:3, ftm:2,fta:3},
      {pid:"p44", name:"Andy Groh",    num:"33", pts:24, reb:7,  ast:4, stl:0, blk:2, to:2, fgm:9, fga:16,tpm:5,tpa:9, ftm:1,fta:1},
      {pid:"p45", name:"Charlie Large",num:"42", pts:23, reb:13, ast:0, stl:0, blk:1, to:1, fgm:10,fga:21,tpm:0,tpa:3, ftm:3,fta:4},
      {pid:"p49", name:"John Ward",    num:"00", pts:10, reb:1,  ast:0, stl:0, blk:0, to:0, fgm:3, fga:13,tpm:2,tpa:6, ftm:2,fta:2},
      {pid:"p43", name:"Jake Tulloch", num:"30", pts:0,  reb:1,  ast:4, stl:1, blk:0, to:3, fgm:0, fga:3, tpm:0,tpa:3, ftm:0,fta:0},
      {pid:"p47", name:"Josh Santos",  num:"00", pts:0,  reb:0,  ast:1, stl:0, blk:0, to:2, fgm:0, fga:1, tpm:0,tpa:0, ftm:0,fta:0},
    ]
  },
  "W2-havoc-grimwolves": {
    week:2, date:"Sun, Oct 4, 2026",
    home:"Havoc", homeId:"havoc", homeScore:79,
    away:"Grim Wolves", awayId:"grimwolves", awayScore:74,
    homePlayers:[
      {pid:"p35", name:"Allen Abunaw",   num:"37", pts:5,  reb:9,  ast:6, stl:1, blk:0, to:3, fgm:2,  fga:8,  tpm:0, tpa:3,  ftm:1, fta:2},
      {pid:"p37", name:"Bill Pierre",    num:"3",  pts:10, reb:6,  ast:1, stl:2, blk:0, to:0, fgm:5,  fga:13, tpm:0, tpa:5,  ftm:0, fta:0},
      {pid:"p38", name:"Carlos Andrade", num:"11", pts:13, reb:2,  ast:4, stl:2, blk:0, to:3, fgm:5,  fga:13, tpm:3, tpa:11, ftm:0, fta:0},
      {pid:"p39", name:"Amare Appleberry",num:"00",pts:18, reb:12, ast:2, stl:2, blk:2, to:2, fgm:7,  fga:13, tpm:3, tpa:8,  ftm:1, fta:2},
      {pid:"p42", name:"Taymien Cherry", num:"—",  pts:31, reb:9,  ast:1, stl:5, blk:0, to:1, fgm:13, fga:27, tpm:4, tpa:12, ftm:1, fta:2}
    ],
    awayPlayers:[
      {pid:"p57", name:"Tafari Kidd",    num:"8",  pts:13, reb:6,  ast:0, stl:1, blk:0, to:1, fgm:6,  fga:11, tpm:1, tpa:4,  ftm:0, fta:0},
      {pid:"p58", name:"Mike Ward",      num:"30", pts:12, reb:11, ast:9, stl:1, blk:1, to:2, fgm:3,  fga:16, tpm:1, tpa:6,  ftm:5, fta:6},
      {pid:"p59", name:"Carl Occeus",    num:"4",  pts:4,  reb:5,  ast:0, stl:1, blk:0, to:3, fgm:2,  fga:6,  tpm:0, tpa:1,  ftm:0, fta:0},
      {pid:"p60", name:"Kailen Larkin",  num:"29", pts:24, reb:4,  ast:0, stl:1, blk:0, to:3, fgm:9,  fga:18, tpm:3, tpa:7,  ftm:3, fta:7},
      {pid:"p62", name:"Teddy Klein",    num:"28", pts:11, reb:8,  ast:2, stl:2, blk:0, to:2, fgm:4,  fga:9,  tpm:3, tpa:8,  ftm:0, fta:0},
      {pid:"p63", name:"Glizz Hardaway", num:"24", pts:8,  reb:6,  ast:4, stl:1, blk:0, to:4, fgm:3,  fga:9,  tpm:0, tpa:2,  ftm:2, fta:4}
    ]
  },
  "W2-sharks-oneforall": {
    week:2, date:"Sun, Oct 4, 2026",
    home:"Sharks", homeId:"sharks", homeScore:62,
    away:"One For All", awayId:"oneforall", awayScore:92,
    homePlayers:[
      {pid:"p31",  name:"Ryan Hayes",   num:"77",  pts:25, reb:2,  ast:1, stl:0, blk:1, to:0, fgm:10, fga:20, tpm:2, tpa:10, ftm:3, fta:5},
      {pid:"p34g", name:"Fill-In",      num:"00",  pts:15, reb:5,  ast:0, stl:2, blk:0, to:0, fgm:7,  fga:16, tpm:1, tpa:7,  ftm:0, fta:0, fillIn:true},
      {pid:"p27",  name:"DJ Beckford",  num:"33",  pts:13, reb:5,  ast:2, stl:0, blk:0, to:1, fgm:5,  fga:15, tpm:0, tpa:5,  ftm:3, fta:3},
      {pid:"p34h", name:"Wilson Monteiro",num:"7",   pts:4,  reb:2,  ast:1, stl:0, blk:0, to:0, fgm:1,  fga:9,  tpm:1, tpa:9,  ftm:1, fta:2},
      {pid:"p26",  name:"Kevin Lambert",num:"00",  pts:3,  reb:3,  ast:5, stl:0, blk:0, to:1, fgm:1,  fga:11, tpm:1, tpa:11, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"p46",  name:"Eddy Aldama",  num:"0",   pts:21, reb:5,  ast:7, stl:0, blk:0, to:1, fgm:9,  fga:14, tpm:3, tpa:7,  ftm:0, fta:0},
      {pid:"p45",  name:"Charlie Large",num:"42",  pts:20, reb:10, ast:3, stl:1, blk:0, to:1, fgm:10, fga:12, tpm:0, tpa:0,  ftm:0, fta:0},
      {pid:"p49",  name:"John Ward",    num:"00",  pts:19, reb:5,  ast:2, stl:0, blk:0, to:3, fgm:8,  fga:13, tpm:2, tpa:6,  ftm:1, fta:4},
      {pid:"p44",  name:"Andy Groh",    num:"33",  pts:16, reb:7,  ast:5, stl:0, blk:0, to:1, fgm:6,  fga:13, tpm:2, tpa:5,  ftm:2, fta:2},
      {pid:"p47",  name:"Josh Santos",  num:"7",   pts:7,  reb:1,  ast:1, stl:0, blk:1, to:0, fgm:3,  fga:6,  tpm:1, tpa:4,  ftm:0, fta:0},
      {pid:"p48",  name:"Brandan Burke",num:"31",  pts:7,  reb:0,  ast:0, stl:0, blk:0, to:0, fgm:2,  fga:4,  tpm:0, tpa:1,  ftm:3, fta:3},
      {pid:"p43",  name:"Jake Tulloch", num:"30",  pts:0,  reb:2,  ast:4, stl:0, blk:0, to:0, fgm:0,  fga:0,  tpm:0, tpa:0,  ftm:0, fta:0},
      {pid:"p50b", name:"Fill-In",      num:"31",  pts:0,  reb:0,  ast:0, stl:0, blk:0, to:0, fgm:0,  fga:1,  tpm:0, tpa:1,  ftm:0, fta:0, fillIn:true}
    ]
  },
  "W2-bruisers-flight": {
    week:2, date:"Sun, Oct 4, 2026",
    home:"Bruisers", homeId:"bruisers", homeScore:59,
    away:"Flight", awayId:"flight", awayScore:91,
    homePlayers:[
      {pid:"p51",  name:"Sean McCall",         num:"5",  pts:19, reb:4,  ast:0, stl:0, blk:0, to:0, fgm:8,  fga:12, tpm:2, tpa:5,  ftm:1, fta:3},
      {pid:"p55",  name:"Chris Torres Rivera", num:"08", pts:16, reb:4,  ast:1, stl:0, blk:0, to:0, fgm:6,  fga:14, tpm:4, tpa:12, ftm:0, fta:0},
      {pid:"p56",  name:"Lury Assombo",        num:"4",  pts:9,  reb:4,  ast:1, stl:0, blk:0, to:2, fgm:3,  fga:11, tpm:3, tpa:10, ftm:0, fta:0},
      {pid:"p53",  name:"Mission Vieira",      num:"8",  pts:6,  reb:0,  ast:1, stl:0, blk:0, to:0, fgm:3,  fga:8,  tpm:0, tpa:4,  ftm:0, fta:0},
      {pid:"p52",  name:"Rashad Davis",        num:"21", pts:4,  reb:5,  ast:1, stl:0, blk:0, to:2, fgm:1,  fga:4,  tpm:0, tpa:1,  ftm:2, fta:4},
      {pid:"p54",  name:"Randy Jean-Francois", num:"42", pts:2,  reb:3,  ast:0, stl:0, blk:0, to:0, fgm:1,  fga:5,  tpm:0, tpa:2,  ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"p7",   name:"Arinze Obiora",  num:"3",  pts:33, reb:11, ast:6, stl:2, blk:0, to:3, fgm:12, fga:18, tpm:4, tpa:7,  ftm:5, fta:6},
      {pid:"p3",   name:"Ronnie Turner",  num:"6",  pts:17, reb:14, ast:12,stl:1, blk:0, to:1, fgm:7,  fga:10, tpm:3, tpa:5,  ftm:0, fta:0},
      {pid:"p1",   name:"Aaron Calixte",  num:"1",  pts:14, reb:8,  ast:3, stl:2, blk:0, to:2, fgm:6,  fga:10, tpm:2, tpa:6,  ftm:0, fta:0},
      {pid:"p6",   name:"Saleek Marshall",num:"29", pts:12, reb:6,  ast:2, stl:0, blk:0, to:0, fgm:4,  fga:13, tpm:3, tpa:8,  ftm:1, fta:1},
      {pid:"p2",   name:"Aly Tran",       num:"3",  pts:12, reb:1,  ast:5, stl:0, blk:0, to:1, fgm:5,  fga:12, tpm:0, tpa:4,  ftm:2, fta:2},
      {pid:"p5",   name:"Kevin Bui",      num:"5",  pts:3,  reb:5,  ast:4, stl:2, blk:0, to:1, fgm:1,  fga:9,  tpm:1, tpa:9,  ftm:0, fta:0}
    ]
  },
  "W2-renegades-exscape": {
    week:2, date:"Sun, Oct 4, 2026",
    home:"Renegades", homeId:"renegades", homeScore:82,
    away:"Exscape Dribble", awayId:"exscape", awayScore:104,
    homePlayers:[
      {pid:"p18", name:"Cam Moniz",      num:"24", pts:9,  reb:10, ast:3, stl:2, blk:0, to:2, fgm:3, fga:5,  tpm:3, tpa:5,  ftm:0, fta:0},
      {pid:"p20", name:"Wally Callam",   num:"2",  pts:22, reb:14, ast:4, stl:0, blk:1, to:3, fgm:10,fga:16, tpm:1, tpa:5,  ftm:1, fta:2},
      {pid:"p21", name:"Rudy Jean",      num:"6",  pts:27, reb:4,  ast:4, stl:0, blk:1, to:0, fgm:11,fga:27, tpm:3, tpa:11, ftm:2, fta:3},
      {pid:"p24", name:"Chris Bazile",   num:"—",  pts:2,  reb:3,  ast:3, stl:2, blk:0, to:0, fgm:1, fga:3,  tpm:0, tpa:1,  ftm:0, fta:0},
      {pid:"p25", name:"Clayton McLaren",num:"0",  pts:22, reb:8,  ast:4, stl:1, blk:0, to:2, fgm:8, fga:24, tpm:1, tpa:6,  ftm:5, fta:8}
    ],
    awayPlayers:[
      {pid:"p9",  name:"Manny Monteiro",  num:"11", pts:20, reb:5,  ast:8, stl:0, blk:0, to:0, fgm:7, fga:14, tpm:6, tpa:13, ftm:0, fta:0},
      {pid:"p10", name:"Anthony Petrilli",num:"—",  pts:8,  reb:6,  ast:9, stl:1, blk:0, to:3, fgm:4, fga:11, tpm:0, tpa:4,  ftm:0, fta:1},
      {pid:"p11", name:"Elton Fonseca",   num:"—",  pts:45, reb:16, ast:1, stl:2, blk:0, to:2, fgm:20,fga:30, tpm:3, tpa:6,  ftm:2, fta:3},
      {pid:"p14", name:"Njavan Stewart",  num:"00", pts:13, reb:10, ast:3, stl:0, blk:0, to:4, fgm:5, fga:10, tpm:2, tpa:6,  ftm:1, fta:2},
      {pid:"p17", name:"Mike Noonan",     num:"34", pts:16, reb:4,  ast:3, stl:0, blk:0, to:0, fgm:7, fga:12, tpm:2, tpa:3,  ftm:0, fta:0}
    ]
  }
};
