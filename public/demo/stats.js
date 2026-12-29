// DEMO LEAGUE: made-up box scores, one entry per game.
const GAME_STATS = {
  "W1-harborhawks-backdoorcuts": {
    week:1, date:"Thu, Oct 22, 2026",
    home:"Harbor Hawks", homeId:"harborhawks", homeScore:94,
    away:"Backdoor Cuts", awayId:"backdoorcuts", awayScore:58,
    homePlayers:[
      {pid:"d1", name:"Marcus Ellery", num:"32", pts:23, reb:2, ast:1, stl:3, blk:0, to:3, fgm:9, fga:19, tpm:4, tpa:7, ftm:1, fta:2},
      {pid:"d2", name:"Devin Okafor", num:"24", pts:15, reb:8, ast:0, stl:0, blk:0, to:0, fgm:5, fga:9, tpm:2, tpa:3, ftm:3, fta:4},
      {pid:"d3", name:"Theo Brandt", num:"4", pts:10, reb:5, ast:3, stl:2, blk:1, to:1, fgm:3, fga:8, tpm:2, tpa:5, ftm:2, fta:2},
      {pid:"d4", name:"Luis Carranza", num:"3", pts:21, reb:10, ast:1, stl:2, blk:2, to:1, fgm:9, fga:13, tpm:3, tpa:4, ftm:0, fta:0},
      {pid:"d5", name:"Andre Whitlock", num:"13", pts:7, reb:7, ast:5, stl:0, blk:0, to:0, fgm:3, fga:4, tpm:0, tpa:1, ftm:1, fta:2},
      {pid:"d6", name:"Caleb Norwood", num:"1", pts:5, reb:3, ast:3, stl:1, blk:1, to:3, fgm:2, fga:4, tpm:1, tpa:1, ftm:0, fta:0},
      {pid:"d7", name:"Sam Petrakis", num:"30", pts:8, reb:2, ast:1, stl:0, blk:1, to:2, fgm:4, fga:7, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d8", name:"Jonah Reyes-Hill", num:"15", pts:5, reb:5, ast:1, stl:2, blk:0, to:3, fgm:2, fga:3, tpm:1, tpa:2, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d41", name:"Leon Ackerby", num:"5", pts:16, reb:2, ast:0, stl:2, blk:0, to:2, fgm:7, fga:19, tpm:0, tpa:1, ftm:2, fta:2},
      {pid:"d42", name:"Mitch Farrow", num:"22", pts:10, reb:2, ast:1, stl:1, blk:0, to:2, fgm:5, fga:12, tpm:0, tpa:3, ftm:0, fta:0},
      {pid:"d43", name:"Xavier Stroud", num:"8", pts:7, reb:3, ast:3, stl:0, blk:0, to:1, fgm:3, fga:10, tpm:1, tpa:5, ftm:0, fta:0},
      {pid:"d44", name:"Paul Denholm", num:"25", pts:2, reb:3, ast:1, stl:5, blk:1, to:0, fgm:0, fga:3, tpm:0, tpa:0, ftm:2, fta:2},
      {pid:"d45", name:"Emeka Lawson", num:"42", pts:6, reb:6, ast:1, stl:0, blk:0, to:2, fgm:3, fga:3, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d46", name:"Trevor Stang", num:"0", pts:2, reb:2, ast:4, stl:0, blk:0, to:2, fgm:1, fga:2, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d47", name:"Gabe Whitfield", num:"15", pts:9, reb:6, ast:0, stl:1, blk:0, to:4, fgm:3, fga:4, tpm:2, tpa:2, ftm:1, fta:2},
      {pid:"d48", name:"Noel Castin", num:"33", pts:6, reb:2, ast:1, stl:0, blk:0, to:2, fgm:1, fga:8, tpm:1, tpa:6, ftm:3, fta:4}
    ]
  },
  "W1-uptownfive-ironworks": {
    week:1, date:"Thu, Oct 22, 2026",
    home:"Uptown Five", homeId:"uptownfive", homeScore:60,
    away:"Ironworks", awayId:"ironworks", awayScore:69,
    homePlayers:[
      {pid:"d33", name:"Quentin Shaw-Reed", num:"44", pts:15, reb:5, ast:3, stl:2, blk:0, to:2, fgm:5, fga:13, tpm:1, tpa:5, ftm:4, fta:4},
      {pid:"d34", name:"Adrian Pell", num:"34", pts:18, reb:8, ast:0, stl:0, blk:0, to:0, fgm:6, fga:13, tpm:2, tpa:5, ftm:4, fta:4},
      {pid:"d35", name:"Julian Mercado", num:"11", pts:9, reb:6, ast:0, stl:2, blk:0, to:2, fgm:3, fga:10, tpm:1, tpa:3, ftm:2, fta:4},
      {pid:"d36", name:"Tyrese Colby", num:"12", pts:5, reb:5, ast:0, stl:1, blk:3, to:0, fgm:2, fga:8, tpm:1, tpa:3, ftm:0, fta:0},
      {pid:"d37", name:"Finn Gallant", num:"25", pts:3, reb:0, ast:2, stl:0, blk:1, to:2, fgm:1, fga:6, tpm:0, tpa:1, ftm:1, fta:2},
      {pid:"d38", name:"Desmond Ayers", num:"21", pts:8, reb:3, ast:2, stl:2, blk:0, to:1, fgm:4, fga:7, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d39", name:"Kyle Renner", num:"50", pts:0, reb:5, ast:1, stl:2, blk:1, to:2, fgm:0, fga:4, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d40", name:"Bashir Nolan", num:"7", pts:2, reb:2, ast:0, stl:0, blk:0, to:2, fgm:1, fga:3, tpm:0, tpa:0, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d9", name:"Terrence Vail", num:"0", pts:19, reb:7, ast:6, stl:2, blk:1, to:1, fgm:9, fga:11, tpm:1, tpa:2, ftm:0, fta:0},
      {pid:"d10", name:"Owen Castellan", num:"11", pts:8, reb:5, ast:0, stl:1, blk:2, to:1, fgm:4, fga:10, tpm:0, tpa:2, ftm:0, fta:0},
      {pid:"d11", name:"Kofi Adair", num:"1", pts:15, reb:5, ast:2, stl:0, blk:0, to:1, fgm:6, fga:12, tpm:3, tpa:5, ftm:0, fta:0},
      {pid:"d12", name:"Nate Lindqvist", num:"34", pts:8, reb:5, ast:2, stl:0, blk:1, to:2, fgm:1, fga:5, tpm:0, tpa:1, ftm:6, fta:6},
      {pid:"d13", name:"Rico Santillan", num:"30", pts:4, reb:4, ast:1, stl:0, blk:2, to:2, fgm:1, fga:4, tpm:0, tpa:2, ftm:2, fta:2},
      {pid:"d14", name:"Derrick Moss", num:"3", pts:4, reb:2, ast:3, stl:1, blk:0, to:4, fgm:2, fga:5, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d15", name:"Ben Harrow", num:"12", pts:6, reb:8, ast:0, stl:0, blk:0, to:1, fgm:3, fga:6, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d16", name:"Isaiah Trent", num:"20", pts:5, reb:1, ast:1, stl:3, blk:0, to:4, fgm:2, fga:4, tpm:1, tpa:3, ftm:0, fta:0}
    ]
  },
  "W1-nightshift-bricklayers": {
    week:1, date:"Thu, Oct 22, 2026",
    home:"Night Shift", homeId:"nightshift", homeScore:90,
    away:"Bricklayers", awayId:"bricklayers", awayScore:63,
    homePlayers:[
      {pid:"d17", name:"Malik Ferrow", num:"7", pts:14, reb:5, ast:3, stl:0, blk:0, to:0, fgm:6, fga:12, tpm:2, tpa:2, ftm:0, fta:0},
      {pid:"d18", name:"Chris Dunleaver", num:"21", pts:20, reb:6, ast:1, stl:2, blk:1, to:1, fgm:8, fga:13, tpm:3, tpa:4, ftm:1, fta:2},
      {pid:"d19", name:"Tomas Varga", num:"42", pts:11, reb:3, ast:5, stl:1, blk:0, to:0, fgm:4, fga:7, tpm:1, tpa:1, ftm:2, fta:2},
      {pid:"d20", name:"Jaylen Prescott", num:"24", pts:20, reb:5, ast:1, stl:1, blk:0, to:0, fgm:7, fga:11, tpm:1, tpa:1, ftm:5, fta:6},
      {pid:"d21", name:"Eli Marchetti", num:"1", pts:10, reb:3, ast:2, stl:1, blk:0, to:2, fgm:3, fga:4, tpm:1, tpa:1, ftm:3, fta:4},
      {pid:"d22", name:"Dante Holloway", num:"12", pts:11, reb:4, ast:3, stl:2, blk:0, to:0, fgm:5, fga:8, tpm:0, tpa:0, ftm:1, fta:2},
      {pid:"d23", name:"Will Ashby", num:"13", pts:0, reb:4, ast:2, stl:2, blk:0, to:1, fgm:0, fga:1, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d24", name:"Omar Siddell", num:"22", pts:4, reb:2, ast:3, stl:0, blk:0, to:2, fgm:2, fga:5, tpm:0, tpa:1, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d25", name:"Greg Tolland", num:"34", pts:13, reb:1, ast:1, stl:1, blk:0, to:2, fgm:4, fga:12, tpm:2, tpa:6, ftm:3, fta:6},
      {pid:"d26", name:"Pete Kowalcek", num:"24", pts:11, reb:3, ast:0, stl:0, blk:1, to:1, fgm:5, fga:8, tpm:0, tpa:0, ftm:1, fta:2},
      {pid:"d27", name:"Darnell Quist", num:"22", pts:4, reb:2, ast:3, stl:0, blk:0, to:3, fgm:2, fga:5, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d28", name:"Mateo Lunden", num:"32", pts:2, reb:4, ast:1, stl:2, blk:3, to:4, fgm:1, fga:5, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d29", name:"Ryan Osgoode", num:"3", pts:11, reb:8, ast:2, stl:0, blk:0, to:0, fgm:5, fga:13, tpm:1, tpa:5, ftm:0, fta:0},
      {pid:"d30", name:"Corey Banfield", num:"44", pts:13, reb:3, ast:2, stl:0, blk:0, to:1, fgm:4, fga:10, tpm:1, tpa:5, ftm:4, fta:4},
      {pid:"d31", name:"Hugh Delacourt", num:"42", pts:2, reb:4, ast:1, stl:1, blk:1, to:0, fgm:1, fga:2, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d32", name:"Vince Amaro", num:"30", pts:7, reb:4, ast:2, stl:0, blk:0, to:1, fgm:3, fga:5, tpm:1, tpa:1, ftm:0, fta:0}
    ]
  },
  "W2-uptownfive-harborhawks": {
    week:2, date:"Thu, Oct 29, 2026",
    home:"Uptown Five", homeId:"uptownfive", homeScore:71,
    away:"Harbor Hawks", awayId:"harborhawks", awayScore:75,
    homePlayers:[
      {pid:"d33", name:"Quentin Shaw-Reed", num:"44", pts:18, reb:1, ast:1, stl:1, blk:0, to:0, fgm:7, fga:15, tpm:1, tpa:3, ftm:3, fta:4},
      {pid:"d34", name:"Adrian Pell", num:"34", pts:18, reb:10, ast:3, stl:0, blk:0, to:1, fgm:8, fga:13, tpm:2, tpa:3, ftm:0, fta:0},
      {pid:"d35", name:"Julian Mercado", num:"11", pts:18, reb:4, ast:3, stl:0, blk:0, to:1, fgm:7, fga:13, tpm:2, tpa:4, ftm:2, fta:2},
      {pid:"d36", name:"Tyrese Colby", num:"12", pts:5, reb:6, ast:0, stl:1, blk:0, to:0, fgm:2, fga:6, tpm:1, tpa:3, ftm:0, fta:0},
      {pid:"d37", name:"Finn Gallant", num:"25", pts:5, reb:1, ast:1, stl:0, blk:0, to:0, fgm:2, fga:12, tpm:1, tpa:7, ftm:0, fta:0},
      {pid:"d38", name:"Desmond Ayers", num:"21", pts:5, reb:4, ast:3, stl:0, blk:0, to:1, fgm:2, fga:6, tpm:1, tpa:1, ftm:0, fta:0},
      {pid:"d39", name:"Kyle Renner", num:"50", pts:2, reb:3, ast:0, stl:1, blk:1, to:1, fgm:1, fga:3, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d40", name:"Bashir Nolan", num:"7", pts:0, reb:3, ast:2, stl:0, blk:1, to:1, fgm:0, fga:0, tpm:0, tpa:0, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d1", name:"Marcus Ellery", num:"32", pts:11, reb:3, ast:5, stl:0, blk:0, to:1, fgm:4, fga:10, tpm:3, tpa:7, ftm:0, fta:2},
      {pid:"d2", name:"Devin Okafor", num:"24", pts:11, reb:6, ast:1, stl:0, blk:2, to:1, fgm:5, fga:13, tpm:1, tpa:3, ftm:0, fta:0},
      {pid:"d3", name:"Theo Brandt", num:"4", pts:17, reb:3, ast:5, stl:0, blk:1, to:0, fgm:6, fga:13, tpm:3, tpa:5, ftm:2, fta:2},
      {pid:"d4", name:"Luis Carranza", num:"3", pts:7, reb:7, ast:2, stl:1, blk:1, to:0, fgm:2, fga:8, tpm:1, tpa:3, ftm:2, fta:2},
      {pid:"d5", name:"Andre Whitlock", num:"13", pts:4, reb:9, ast:1, stl:1, blk:0, to:5, fgm:2, fga:5, tpm:0, tpa:2, ftm:0, fta:0},
      {pid:"d6", name:"Caleb Norwood", num:"1", pts:9, reb:2, ast:2, stl:0, blk:0, to:2, fgm:2, fga:4, tpm:1, tpa:3, ftm:4, fta:4},
      {pid:"d7", name:"Sam Petrakis", num:"30", pts:10, reb:9, ast:1, stl:1, blk:0, to:1, fgm:3, fga:4, tpm:1, tpa:1, ftm:3, fta:4},
      {pid:"d8", name:"Jonah Reyes-Hill", num:"15", pts:6, reb:2, ast:1, stl:0, blk:1, to:0, fgm:2, fga:3, tpm:0, tpa:1, ftm:2, fta:2}
    ]
  },
  "W2-backdoorcuts-bricklayers": {
    week:2, date:"Thu, Oct 29, 2026",
    home:"Backdoor Cuts", homeId:"backdoorcuts", homeScore:71,
    away:"Bricklayers", awayId:"bricklayers", awayScore:66,
    homePlayers:[
      {pid:"d41", name:"Leon Ackerby", num:"5", pts:19, reb:4, ast:4, stl:0, blk:1, to:2, fgm:7, fga:9, tpm:1, tpa:1, ftm:4, fta:4},
      {pid:"d42", name:"Mitch Farrow", num:"22", pts:11, reb:5, ast:0, stl:0, blk:0, to:2, fgm:4, fga:13, tpm:1, tpa:4, ftm:2, fta:4},
      {pid:"d43", name:"Xavier Stroud", num:"8", pts:13, reb:3, ast:3, stl:0, blk:0, to:0, fgm:5, fga:11, tpm:3, tpa:5, ftm:0, fta:0},
      {pid:"d44", name:"Paul Denholm", num:"25", pts:4, reb:5, ast:1, stl:0, blk:0, to:2, fgm:2, fga:9, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d45", name:"Emeka Lawson", num:"42", pts:13, reb:2, ast:1, stl:1, blk:0, to:1, fgm:6, fga:10, tpm:0, tpa:1, ftm:1, fta:2},
      {pid:"d47", name:"Gabe Whitfield", num:"15", pts:7, reb:8, ast:0, stl:4, blk:0, to:0, fgm:3, fga:6, tpm:1, tpa:4, ftm:0, fta:0},
      {pid:"d48", name:"Noel Castin", num:"33", pts:4, reb:4, ast:3, stl:0, blk:0, to:0, fgm:2, fga:3, tpm:0, tpa:0, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d25", name:"Greg Tolland", num:"34", pts:14, reb:7, ast:2, stl:1, blk:0, to:1, fgm:7, fga:14, tpm:0, tpa:2, ftm:0, fta:0},
      {pid:"d26", name:"Pete Kowalcek", num:"24", pts:12, reb:13, ast:0, stl:0, blk:2, to:3, fgm:5, fga:8, tpm:0, tpa:0, ftm:2, fta:2},
      {pid:"d27", name:"Darnell Quist", num:"22", pts:8, reb:6, ast:8, stl:0, blk:0, to:1, fgm:4, fga:13, tpm:0, tpa:3, ftm:0, fta:2},
      {pid:"d28", name:"Mateo Lunden", num:"32", pts:15, reb:7, ast:1, stl:0, blk:1, to:2, fgm:6, fga:16, tpm:1, tpa:7, ftm:2, fta:2},
      {pid:"d29", name:"Ryan Osgoode", num:"3", pts:9, reb:3, ast:1, stl:1, blk:1, to:0, fgm:4, fga:8, tpm:0, tpa:2, ftm:1, fta:2},
      {pid:"d30", name:"Corey Banfield", num:"44", pts:8, reb:2, ast:5, stl:1, blk:0, to:1, fgm:3, fga:7, tpm:0, tpa:2, ftm:2, fta:2}
    ]
  },
  "W2-nightshift-ironworks": {
    week:2, date:"Thu, Oct 29, 2026",
    home:"Night Shift", homeId:"nightshift", homeScore:86,
    away:"Ironworks", awayId:"ironworks", awayScore:69,
    homePlayers:[
      {pid:"d17", name:"Malik Ferrow", num:"7", pts:24, reb:4, ast:3, stl:2, blk:1, to:1, fgm:10, fga:16, tpm:2, tpa:4, ftm:2, fta:2},
      {pid:"d18", name:"Chris Dunleaver", num:"21", pts:13, reb:4, ast:1, stl:0, blk:0, to:1, fgm:5, fga:11, tpm:1, tpa:5, ftm:2, fta:2},
      {pid:"d19", name:"Tomas Varga", num:"42", pts:17, reb:2, ast:2, stl:2, blk:0, to:2, fgm:7, fga:8, tpm:1, tpa:1, ftm:2, fta:4},
      {pid:"d20", name:"Jaylen Prescott", num:"24", pts:5, reb:5, ast:0, stl:1, blk:0, to:2, fgm:1, fga:3, tpm:1, tpa:1, ftm:2, fta:2},
      {pid:"d21", name:"Eli Marchetti", num:"1", pts:6, reb:4, ast:4, stl:1, blk:0, to:2, fgm:2, fga:6, tpm:1, tpa:4, ftm:1, fta:2},
      {pid:"d22", name:"Dante Holloway", num:"12", pts:7, reb:1, ast:3, stl:0, blk:0, to:1, fgm:3, fga:6, tpm:1, tpa:2, ftm:0, fta:0},
      {pid:"d23", name:"Will Ashby", num:"13", pts:4, reb:6, ast:2, stl:2, blk:2, to:1, fgm:1, fga:1, tpm:0, tpa:0, ftm:2, fta:4},
      {pid:"d24", name:"Omar Siddell", num:"22", pts:10, reb:3, ast:3, stl:1, blk:0, to:0, fgm:5, fga:6, tpm:0, tpa:1, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d9", name:"Terrence Vail", num:"0", pts:20, reb:4, ast:1, stl:1, blk:0, to:3, fgm:9, fga:19, tpm:1, tpa:2, ftm:1, fta:2},
      {pid:"d10", name:"Owen Castellan", num:"11", pts:23, reb:7, ast:0, stl:2, blk:0, to:1, fgm:11, fga:15, tpm:1, tpa:2, ftm:0, fta:0},
      {pid:"d11", name:"Kofi Adair", num:"1", pts:8, reb:2, ast:9, stl:0, blk:1, to:1, fgm:4, fga:9, tpm:0, tpa:5, ftm:0, fta:0},
      {pid:"d12", name:"Nate Lindqvist", num:"34", pts:9, reb:7, ast:0, stl:0, blk:0, to:3, fgm:2, fga:6, tpm:1, tpa:3, ftm:4, fta:4},
      {pid:"d13", name:"Rico Santillan", num:"30", pts:6, reb:3, ast:2, stl:0, blk:0, to:2, fgm:2, fga:10, tpm:1, tpa:5, ftm:1, fta:2},
      {pid:"d14", name:"Derrick Moss", num:"3", pts:3, reb:3, ast:4, stl:1, blk:0, to:2, fgm:1, fga:2, tpm:0, tpa:0, ftm:1, fta:2}
    ]
  },
  "W3-harborhawks-bricklayers": {
    week:3, date:"Thu, Nov 5, 2026",
    home:"Harbor Hawks", homeId:"harborhawks", homeScore:77,
    away:"Bricklayers", awayId:"bricklayers", awayScore:71,
    homePlayers:[
      {pid:"d1", name:"Marcus Ellery", num:"32", pts:21, reb:4, ast:3, stl:0, blk:0, to:0, fgm:8, fga:12, tpm:2, tpa:4, ftm:3, fta:4},
      {pid:"d2", name:"Devin Okafor", num:"24", pts:26, reb:3, ast:1, stl:0, blk:0, to:1, fgm:10, fga:17, tpm:4, tpa:7, ftm:2, fta:2},
      {pid:"d3", name:"Theo Brandt", num:"4", pts:4, reb:2, ast:4, stl:0, blk:2, to:4, fgm:2, fga:5, tpm:0, tpa:0, ftm:0, fta:2},
      {pid:"d4", name:"Luis Carranza", num:"3", pts:15, reb:8, ast:0, stl:1, blk:0, to:1, fgm:7, fga:12, tpm:1, tpa:2, ftm:0, fta:0},
      {pid:"d5", name:"Andre Whitlock", num:"13", pts:5, reb:4, ast:1, stl:1, blk:0, to:5, fgm:1, fga:3, tpm:1, tpa:2, ftm:2, fta:2},
      {pid:"d6", name:"Caleb Norwood", num:"1", pts:2, reb:1, ast:5, stl:3, blk:0, to:0, fgm:1, fga:4, tpm:0, tpa:2, ftm:0, fta:0},
      {pid:"d8", name:"Jonah Reyes-Hill", num:"15", pts:4, reb:5, ast:3, stl:2, blk:0, to:1, fgm:2, fga:3, tpm:0, tpa:0, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d25", name:"Greg Tolland", num:"34", pts:19, reb:1, ast:2, stl:1, blk:0, to:0, fgm:8, fga:13, tpm:2, tpa:3, ftm:1, fta:2},
      {pid:"d26", name:"Pete Kowalcek", num:"24", pts:14, reb:3, ast:0, stl:1, blk:1, to:2, fgm:7, fga:13, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d27", name:"Darnell Quist", num:"22", pts:9, reb:3, ast:4, stl:0, blk:0, to:0, fgm:3, fga:6, tpm:1, tpa:2, ftm:2, fta:4},
      {pid:"d28", name:"Mateo Lunden", num:"32", pts:9, reb:4, ast:2, stl:1, blk:0, to:2, fgm:3, fga:7, tpm:1, tpa:1, ftm:2, fta:2},
      {pid:"d29", name:"Ryan Osgoode", num:"3", pts:6, reb:2, ast:2, stl:1, blk:0, to:6, fgm:2, fga:5, tpm:0, tpa:2, ftm:2, fta:2},
      {pid:"d30", name:"Corey Banfield", num:"44", pts:4, reb:3, ast:2, stl:0, blk:0, to:0, fgm:2, fga:5, tpm:0, tpa:2, ftm:0, fta:0},
      {pid:"d31", name:"Hugh Delacourt", num:"42", pts:6, reb:10, ast:1, stl:0, blk:0, to:1, fgm:2, fga:3, tpm:1, tpa:1, ftm:1, fta:2},
      {pid:"d32", name:"Vince Amaro", num:"30", pts:4, reb:0, ast:2, stl:1, blk:0, to:0, fgm:2, fga:5, tpm:0, tpa:0, ftm:0, fta:0}
    ]
  },
  "W3-nightshift-uptownfive": {
    week:3, date:"Thu, Nov 5, 2026",
    home:"Night Shift", homeId:"nightshift", homeScore:79,
    away:"Uptown Five", awayId:"uptownfive", awayScore:74,
    homePlayers:[
      {pid:"d17", name:"Malik Ferrow", num:"7", pts:20, reb:3, ast:0, stl:1, blk:0, to:2, fgm:8, fga:18, tpm:2, tpa:5, ftm:2, fta:4},
      {pid:"d18", name:"Chris Dunleaver", num:"21", pts:18, reb:8, ast:1, stl:0, blk:0, to:1, fgm:7, fga:13, tpm:2, tpa:7, ftm:2, fta:2},
      {pid:"d19", name:"Tomas Varga", num:"42", pts:10, reb:3, ast:5, stl:0, blk:0, to:3, fgm:5, fga:8, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d20", name:"Jaylen Prescott", num:"24", pts:6, reb:11, ast:3, stl:0, blk:0, to:1, fgm:3, fga:6, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d21", name:"Eli Marchetti", num:"1", pts:10, reb:2, ast:2, stl:1, blk:0, to:2, fgm:5, fga:7, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d22", name:"Dante Holloway", num:"12", pts:5, reb:3, ast:0, stl:0, blk:0, to:0, fgm:2, fga:4, tpm:1, tpa:1, ftm:0, fta:0},
      {pid:"d23", name:"Will Ashby", num:"13", pts:0, reb:4, ast:1, stl:2, blk:0, to:2, fgm:0, fga:3, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d24", name:"Omar Siddell", num:"22", pts:10, reb:3, ast:2, stl:0, blk:0, to:2, fgm:3, fga:4, tpm:0, tpa:1, ftm:4, fta:4}
    ],
    awayPlayers:[
      {pid:"d33", name:"Quentin Shaw-Reed", num:"44", pts:22, reb:2, ast:7, stl:1, blk:1, to:2, fgm:7, fga:13, tpm:2, tpa:4, ftm:6, fta:6},
      {pid:"d34", name:"Adrian Pell", num:"34", pts:13, reb:4, ast:0, stl:0, blk:0, to:0, fgm:5, fga:12, tpm:1, tpa:3, ftm:2, fta:2},
      {pid:"d35", name:"Julian Mercado", num:"11", pts:16, reb:5, ast:3, stl:0, blk:0, to:2, fgm:7, fga:12, tpm:2, tpa:4, ftm:0, fta:0},
      {pid:"d36", name:"Tyrese Colby", num:"12", pts:11, reb:3, ast:1, stl:2, blk:1, to:0, fgm:4, fga:10, tpm:3, tpa:8, ftm:0, fta:2},
      {pid:"d37", name:"Finn Gallant", num:"25", pts:3, reb:2, ast:1, stl:1, blk:0, to:3, fgm:1, fga:6, tpm:0, tpa:2, ftm:1, fta:2},
      {pid:"d38", name:"Desmond Ayers", num:"21", pts:3, reb:2, ast:1, stl:0, blk:1, to:0, fgm:1, fga:4, tpm:0, tpa:1, ftm:1, fta:2},
      {pid:"d39", name:"Kyle Renner", num:"50", pts:4, reb:8, ast:1, stl:1, blk:1, to:2, fgm:1, fga:2, tpm:0, tpa:1, ftm:2, fta:2},
      {pid:"d40", name:"Bashir Nolan", num:"7", pts:2, reb:4, ast:2, stl:0, blk:0, to:0, fgm:1, fga:5, tpm:0, tpa:1, ftm:0, fta:0}
    ]
  },
  "W3-backdoorcuts-ironworks": {
    week:3, date:"Thu, Nov 5, 2026",
    home:"Backdoor Cuts", homeId:"backdoorcuts", homeScore:83,
    away:"Ironworks", awayId:"ironworks", awayScore:56,
    homePlayers:[
      {pid:"d41", name:"Leon Ackerby", num:"5", pts:34, reb:3, ast:1, stl:2, blk:0, to:2, fgm:14, fga:23, tpm:3, tpa:5, ftm:3, fta:4},
      {pid:"d42", name:"Mitch Farrow", num:"22", pts:11, reb:8, ast:1, stl:0, blk:0, to:0, fgm:5, fga:10, tpm:1, tpa:1, ftm:0, fta:0},
      {pid:"d43", name:"Xavier Stroud", num:"8", pts:19, reb:1, ast:2, stl:0, blk:0, to:0, fgm:7, fga:9, tpm:2, tpa:2, ftm:3, fta:4},
      {pid:"d44", name:"Paul Denholm", num:"25", pts:6, reb:8, ast:2, stl:0, blk:0, to:2, fgm:3, fga:8, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d45", name:"Emeka Lawson", num:"42", pts:1, reb:3, ast:2, stl:0, blk:0, to:1, fgm:0, fga:3, tpm:0, tpa:0, ftm:1, fta:2},
      {pid:"d46", name:"Trevor Stang", num:"0", pts:2, reb:4, ast:2, stl:1, blk:0, to:2, fgm:1, fga:3, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d47", name:"Gabe Whitfield", num:"15", pts:6, reb:8, ast:1, stl:0, blk:0, to:0, fgm:2, fga:4, tpm:0, tpa:0, ftm:2, fta:2},
      {pid:"d48", name:"Noel Castin", num:"33", pts:4, reb:2, ast:3, stl:1, blk:0, to:0, fgm:1, fga:1, tpm:0, tpa:0, ftm:2, fta:2}
    ],
    awayPlayers:[
      {pid:"d9", name:"Terrence Vail", num:"0", pts:14, reb:3, ast:2, stl:0, blk:2, to:0, fgm:6, fga:11, tpm:2, tpa:4, ftm:0, fta:2},
      {pid:"d10", name:"Owen Castellan", num:"11", pts:11, reb:4, ast:0, stl:0, blk:1, to:3, fgm:3, fga:8, tpm:2, tpa:3, ftm:3, fta:4},
      {pid:"d11", name:"Kofi Adair", num:"1", pts:6, reb:3, ast:6, stl:1, blk:0, to:4, fgm:2, fga:6, tpm:0, tpa:1, ftm:2, fta:2},
      {pid:"d12", name:"Nate Lindqvist", num:"34", pts:6, reb:4, ast:2, stl:1, blk:1, to:1, fgm:3, fga:12, tpm:0, tpa:5, ftm:0, fta:0},
      {pid:"d13", name:"Rico Santillan", num:"30", pts:8, reb:3, ast:0, stl:0, blk:0, to:0, fgm:3, fga:7, tpm:1, tpa:3, ftm:1, fta:2},
      {pid:"d14", name:"Derrick Moss", num:"3", pts:8, reb:3, ast:1, stl:0, blk:1, to:1, fgm:3, fga:7, tpm:1, tpa:3, ftm:1, fta:2},
      {pid:"d16", name:"Isaiah Trent", num:"20", pts:3, reb:6, ast:2, stl:0, blk:1, to:1, fgm:1, fga:5, tpm:1, tpa:5, ftm:0, fta:2}
    ]
  },
  "W4-nightshift-harborhawks": {
    week:4, date:"Thu, Nov 12, 2026",
    home:"Night Shift", homeId:"nightshift", homeScore:64,
    away:"Harbor Hawks", awayId:"harborhawks", awayScore:87,
    homePlayers:[
      {pid:"d17", name:"Malik Ferrow", num:"7", pts:11, reb:1, ast:2, stl:0, blk:0, to:0, fgm:5, fga:14, tpm:1, tpa:6, ftm:0, fta:0},
      {pid:"d18", name:"Chris Dunleaver", num:"21", pts:14, reb:4, ast:2, stl:0, blk:0, to:3, fgm:6, fga:11, tpm:1, tpa:4, ftm:1, fta:4},
      {pid:"d19", name:"Tomas Varga", num:"42", pts:5, reb:2, ast:4, stl:1, blk:0, to:2, fgm:2, fga:8, tpm:0, tpa:4, ftm:1, fta:2},
      {pid:"d20", name:"Jaylen Prescott", num:"24", pts:8, reb:6, ast:0, stl:0, blk:1, to:1, fgm:3, fga:5, tpm:1, tpa:1, ftm:1, fta:2},
      {pid:"d21", name:"Eli Marchetti", num:"1", pts:13, reb:5, ast:3, stl:0, blk:0, to:2, fgm:6, fga:12, tpm:1, tpa:2, ftm:0, fta:0},
      {pid:"d22", name:"Dante Holloway", num:"12", pts:7, reb:1, ast:1, stl:1, blk:0, to:1, fgm:3, fga:5, tpm:1, tpa:1, ftm:0, fta:0},
      {pid:"d23", name:"Will Ashby", num:"13", pts:6, reb:8, ast:1, stl:1, blk:0, to:4, fgm:3, fga:5, tpm:0, tpa:0, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d1", name:"Marcus Ellery", num:"32", pts:27, reb:1, ast:4, stl:2, blk:0, to:2, fgm:11, fga:16, tpm:4, tpa:9, ftm:1, fta:2},
      {pid:"d2", name:"Devin Okafor", num:"24", pts:11, reb:6, ast:1, stl:1, blk:1, to:1, fgm:4, fga:13, tpm:3, tpa:7, ftm:0, fta:0},
      {pid:"d3", name:"Theo Brandt", num:"4", pts:17, reb:4, ast:5, stl:0, blk:0, to:0, fgm:7, fga:10, tpm:2, tpa:2, ftm:1, fta:2},
      {pid:"d4", name:"Luis Carranza", num:"3", pts:8, reb:6, ast:2, stl:0, blk:0, to:1, fgm:3, fga:8, tpm:1, tpa:2, ftm:1, fta:2},
      {pid:"d5", name:"Andre Whitlock", num:"13", pts:6, reb:3, ast:3, stl:0, blk:1, to:1, fgm:2, fga:6, tpm:2, tpa:4, ftm:0, fta:0},
      {pid:"d6", name:"Caleb Norwood", num:"1", pts:0, reb:5, ast:3, stl:2, blk:0, to:1, fgm:0, fga:3, tpm:0, tpa:3, ftm:0, fta:0},
      {pid:"d7", name:"Sam Petrakis", num:"30", pts:12, reb:10, ast:1, stl:1, blk:1, to:4, fgm:4, fga:8, tpm:2, tpa:4, ftm:2, fta:2},
      {pid:"d8", name:"Jonah Reyes-Hill", num:"15", pts:6, reb:4, ast:4, stl:2, blk:0, to:2, fgm:2, fga:3, tpm:1, tpa:1, ftm:1, fta:2}
    ]
  },
  "W4-bricklayers-ironworks": {
    week:4, date:"Thu, Nov 12, 2026",
    home:"Bricklayers", homeId:"bricklayers", homeScore:59,
    away:"Ironworks", awayId:"ironworks", awayScore:83,
    homePlayers:[
      {pid:"d25", name:"Greg Tolland", num:"34", pts:16, reb:2, ast:2, stl:1, blk:0, to:2, fgm:7, fga:19, tpm:2, tpa:7, ftm:0, fta:0},
      {pid:"d26", name:"Pete Kowalcek", num:"24", pts:6, reb:7, ast:2, stl:2, blk:1, to:1, fgm:3, fga:11, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d27", name:"Darnell Quist", num:"22", pts:16, reb:4, ast:9, stl:0, blk:0, to:0, fgm:7, fga:13, tpm:2, tpa:4, ftm:0, fta:2},
      {pid:"d28", name:"Mateo Lunden", num:"32", pts:8, reb:10, ast:1, stl:0, blk:0, to:4, fgm:4, fga:13, tpm:0, tpa:4, ftm:0, fta:0},
      {pid:"d29", name:"Ryan Osgoode", num:"3", pts:7, reb:2, ast:3, stl:0, blk:0, to:4, fgm:3, fga:8, tpm:0, tpa:3, ftm:1, fta:2},
      {pid:"d31", name:"Hugh Delacourt", num:"42", pts:4, reb:8, ast:0, stl:1, blk:1, to:2, fgm:2, fga:3, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d32", name:"Vince Amaro", num:"30", pts:2, reb:4, ast:1, stl:0, blk:0, to:1, fgm:1, fga:3, tpm:0, tpa:1, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d9", name:"Terrence Vail", num:"0", pts:32, reb:1, ast:4, stl:1, blk:0, to:3, fgm:14, fga:24, tpm:4, tpa:10, ftm:0, fta:0},
      {pid:"d10", name:"Owen Castellan", num:"11", pts:7, reb:12, ast:1, stl:0, blk:0, to:0, fgm:2, fga:7, tpm:0, tpa:1, ftm:3, fta:4},
      {pid:"d11", name:"Kofi Adair", num:"1", pts:7, reb:6, ast:1, stl:1, blk:0, to:2, fgm:3, fga:9, tpm:1, tpa:5, ftm:0, fta:0},
      {pid:"d12", name:"Nate Lindqvist", num:"34", pts:12, reb:7, ast:0, stl:0, blk:2, to:3, fgm:4, fga:7, tpm:2, tpa:2, ftm:2, fta:2},
      {pid:"d13", name:"Rico Santillan", num:"30", pts:15, reb:1, ast:2, stl:0, blk:0, to:1, fgm:6, fga:7, tpm:3, tpa:4, ftm:0, fta:0},
      {pid:"d14", name:"Derrick Moss", num:"3", pts:5, reb:2, ast:5, stl:2, blk:0, to:2, fgm:2, fga:5, tpm:1, tpa:2, ftm:0, fta:0},
      {pid:"d15", name:"Ben Harrow", num:"12", pts:2, reb:5, ast:0, stl:1, blk:1, to:2, fgm:0, fga:1, tpm:0, tpa:0, ftm:2, fta:2},
      {pid:"d16", name:"Isaiah Trent", num:"20", pts:3, reb:4, ast:2, stl:2, blk:0, to:0, fgm:1, fga:4, tpm:1, tpa:4, ftm:0, fta:0}
    ]
  },
  "W4-backdoorcuts-uptownfive": {
    week:4, date:"Thu, Nov 12, 2026",
    home:"Backdoor Cuts", homeId:"backdoorcuts", homeScore:54,
    away:"Uptown Five", awayId:"uptownfive", awayScore:69,
    homePlayers:[
      {pid:"d41", name:"Leon Ackerby", num:"5", pts:19, reb:4, ast:3, stl:1, blk:0, to:0, fgm:7, fga:12, tpm:0, tpa:1, ftm:5, fta:8},
      {pid:"d42", name:"Mitch Farrow", num:"22", pts:4, reb:10, ast:2, stl:1, blk:0, to:1, fgm:2, fga:10, tpm:0, tpa:4, ftm:0, fta:0},
      {pid:"d43", name:"Xavier Stroud", num:"8", pts:4, reb:3, ast:2, stl:0, blk:0, to:1, fgm:2, fga:8, tpm:0, tpa:2, ftm:0, fta:0},
      {pid:"d44", name:"Paul Denholm", num:"25", pts:9, reb:6, ast:1, stl:0, blk:0, to:5, fgm:4, fga:10, tpm:0, tpa:1, ftm:1, fta:2},
      {pid:"d45", name:"Emeka Lawson", num:"42", pts:8, reb:0, ast:0, stl:1, blk:0, to:2, fgm:3, fga:7, tpm:2, tpa:2, ftm:0, fta:0},
      {pid:"d46", name:"Trevor Stang", num:"0", pts:5, reb:2, ast:1, stl:1, blk:0, to:3, fgm:2, fga:3, tpm:0, tpa:0, ftm:1, fta:2},
      {pid:"d47", name:"Gabe Whitfield", num:"15", pts:5, reb:6, ast:0, stl:0, blk:0, to:2, fgm:2, fga:2, tpm:1, tpa:1, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d33", name:"Quentin Shaw-Reed", num:"44", pts:9, reb:2, ast:0, stl:2, blk:0, to:1, fgm:3, fga:12, tpm:0, tpa:1, ftm:3, fta:6},
      {pid:"d34", name:"Adrian Pell", num:"34", pts:17, reb:4, ast:1, stl:1, blk:0, to:1, fgm:7, fga:12, tpm:3, tpa:5, ftm:0, fta:0},
      {pid:"d35", name:"Julian Mercado", num:"11", pts:10, reb:3, ast:6, stl:1, blk:0, to:0, fgm:3, fga:6, tpm:1, tpa:1, ftm:3, fta:4},
      {pid:"d36", name:"Tyrese Colby", num:"12", pts:13, reb:7, ast:0, stl:0, blk:1, to:1, fgm:3, fga:8, tpm:1, tpa:3, ftm:6, fta:8},
      {pid:"d37", name:"Finn Gallant", num:"25", pts:7, reb:2, ast:3, stl:1, blk:0, to:1, fgm:3, fga:5, tpm:1, tpa:1, ftm:0, fta:0},
      {pid:"d38", name:"Desmond Ayers", num:"21", pts:9, reb:3, ast:3, stl:2, blk:0, to:1, fgm:4, fga:8, tpm:0, tpa:0, ftm:1, fta:2},
      {pid:"d39", name:"Kyle Renner", num:"50", pts:2, reb:9, ast:1, stl:0, blk:0, to:0, fgm:0, fga:6, tpm:0, tpa:3, ftm:2, fta:2},
      {pid:"d40", name:"Bashir Nolan", num:"7", pts:2, reb:4, ast:1, stl:3, blk:0, to:1, fgm:1, fga:2, tpm:0, tpa:0, ftm:0, fta:0}
    ]
  },
  "W5-harborhawks-ironworks": {
    week:5, date:"Thu, Nov 19, 2026",
    home:"Harbor Hawks", homeId:"harborhawks", homeScore:75,
    away:"Ironworks", awayId:"ironworks", awayScore:80,
    homePlayers:[
      {pid:"d1", name:"Marcus Ellery", num:"32", pts:32, reb:1, ast:1, stl:0, blk:0, to:2, fgm:12, fga:16, tpm:4, tpa:7, ftm:4, fta:4},
      {pid:"d2", name:"Devin Okafor", num:"24", pts:5, reb:5, ast:1, stl:1, blk:0, to:2, fgm:1, fga:7, tpm:0, tpa:2, ftm:3, fta:4},
      {pid:"d3", name:"Theo Brandt", num:"4", pts:9, reb:4, ast:5, stl:1, blk:0, to:0, fgm:3, fga:9, tpm:1, tpa:5, ftm:2, fta:4},
      {pid:"d4", name:"Luis Carranza", num:"3", pts:11, reb:6, ast:1, stl:2, blk:0, to:0, fgm:5, fga:10, tpm:1, tpa:1, ftm:0, fta:0},
      {pid:"d5", name:"Andre Whitlock", num:"13", pts:6, reb:1, ast:2, stl:0, blk:0, to:2, fgm:2, fga:4, tpm:2, tpa:4, ftm:0, fta:2},
      {pid:"d6", name:"Caleb Norwood", num:"1", pts:8, reb:2, ast:1, stl:1, blk:1, to:1, fgm:2, fga:5, tpm:2, tpa:5, ftm:2, fta:2},
      {pid:"d7", name:"Sam Petrakis", num:"30", pts:2, reb:4, ast:1, stl:3, blk:1, to:1, fgm:0, fga:3, tpm:0, tpa:1, ftm:2, fta:2},
      {pid:"d8", name:"Jonah Reyes-Hill", num:"15", pts:2, reb:2, ast:1, stl:0, blk:0, to:0, fgm:1, fga:3, tpm:0, tpa:1, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d9", name:"Terrence Vail", num:"0", pts:24, reb:2, ast:2, stl:0, blk:0, to:2, fgm:10, fga:19, tpm:3, tpa:4, ftm:1, fta:2},
      {pid:"d10", name:"Owen Castellan", num:"11", pts:17, reb:6, ast:0, stl:1, blk:1, to:1, fgm:7, fga:11, tpm:1, tpa:2, ftm:2, fta:2},
      {pid:"d11", name:"Kofi Adair", num:"1", pts:10, reb:4, ast:7, stl:1, blk:0, to:4, fgm:4, fga:4, tpm:2, tpa:2, ftm:0, fta:0},
      {pid:"d12", name:"Nate Lindqvist", num:"34", pts:11, reb:5, ast:2, stl:1, blk:0, to:1, fgm:4, fga:6, tpm:2, tpa:3, ftm:1, fta:2},
      {pid:"d13", name:"Rico Santillan", num:"30", pts:7, reb:5, ast:2, stl:0, blk:0, to:2, fgm:3, fga:5, tpm:1, tpa:2, ftm:0, fta:0},
      {pid:"d14", name:"Derrick Moss", num:"3", pts:6, reb:4, ast:2, stl:0, blk:0, to:2, fgm:2, fga:5, tpm:0, tpa:0, ftm:2, fta:2},
      {pid:"d15", name:"Ben Harrow", num:"12", pts:5, reb:3, ast:1, stl:1, blk:0, to:1, fgm:2, fga:5, tpm:1, tpa:2, ftm:0, fta:0}
    ]
  },
  "W5-backdoorcuts-nightshift": {
    week:5, date:"Thu, Nov 19, 2026",
    home:"Backdoor Cuts", homeId:"backdoorcuts", homeScore:71,
    away:"Night Shift", awayId:"nightshift", awayScore:89,
    homePlayers:[
      {pid:"d41", name:"Leon Ackerby", num:"5", pts:22, reb:3, ast:3, stl:2, blk:0, to:2, fgm:10, fga:13, tpm:0, tpa:0, ftm:2, fta:4},
      {pid:"d42", name:"Mitch Farrow", num:"22", pts:8, reb:5, ast:1, stl:0, blk:2, to:1, fgm:4, fga:9, tpm:0, tpa:3, ftm:0, fta:0},
      {pid:"d43", name:"Xavier Stroud", num:"8", pts:3, reb:4, ast:4, stl:0, blk:0, to:2, fgm:0, fga:4, tpm:0, tpa:1, ftm:3, fta:4},
      {pid:"d44", name:"Paul Denholm", num:"25", pts:15, reb:4, ast:0, stl:0, blk:0, to:2, fgm:6, fga:8, tpm:1, tpa:2, ftm:2, fta:2},
      {pid:"d45", name:"Emeka Lawson", num:"42", pts:4, reb:3, ast:2, stl:1, blk:0, to:3, fgm:2, fga:7, tpm:0, tpa:2, ftm:0, fta:0},
      {pid:"d46", name:"Trevor Stang", num:"0", pts:7, reb:0, ast:3, stl:0, blk:0, to:1, fgm:3, fga:6, tpm:1, tpa:1, ftm:0, fta:0},
      {pid:"d47", name:"Gabe Whitfield", num:"15", pts:4, reb:0, ast:1, stl:2, blk:0, to:2, fgm:1, fga:5, tpm:1, tpa:4, ftm:1, fta:2},
      {pid:"d48", name:"Noel Castin", num:"33", pts:8, reb:4, ast:1, stl:1, blk:0, to:3, fgm:3, fga:3, tpm:2, tpa:2, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d17", name:"Malik Ferrow", num:"7", pts:22, reb:2, ast:3, stl:2, blk:0, to:1, fgm:9, fga:14, tpm:4, tpa:7, ftm:0, fta:0},
      {pid:"d18", name:"Chris Dunleaver", num:"21", pts:13, reb:3, ast:2, stl:2, blk:0, to:1, fgm:5, fga:7, tpm:2, tpa:2, ftm:1, fta:2},
      {pid:"d19", name:"Tomas Varga", num:"42", pts:5, reb:3, ast:3, stl:0, blk:0, to:1, fgm:2, fga:7, tpm:0, tpa:3, ftm:1, fta:4},
      {pid:"d20", name:"Jaylen Prescott", num:"24", pts:14, reb:6, ast:0, stl:2, blk:1, to:4, fgm:6, fga:9, tpm:2, tpa:3, ftm:0, fta:0},
      {pid:"d21", name:"Eli Marchetti", num:"1", pts:5, reb:3, ast:5, stl:2, blk:0, to:0, fgm:2, fga:3, tpm:1, tpa:1, ftm:0, fta:0},
      {pid:"d22", name:"Dante Holloway", num:"12", pts:13, reb:3, ast:1, stl:0, blk:0, to:1, fgm:6, fga:10, tpm:1, tpa:3, ftm:0, fta:0},
      {pid:"d23", name:"Will Ashby", num:"13", pts:8, reb:4, ast:0, stl:2, blk:0, to:2, fgm:3, fga:5, tpm:0, tpa:0, ftm:2, fta:2},
      {pid:"d24", name:"Omar Siddell", num:"22", pts:9, reb:2, ast:3, stl:3, blk:0, to:2, fgm:4, fga:5, tpm:1, tpa:2, ftm:0, fta:2}
    ]
  },
  "W5-bricklayers-uptownfive": {
    week:5, date:"Thu, Nov 19, 2026",
    home:"Bricklayers", homeId:"bricklayers", homeScore:68,
    away:"Uptown Five", awayId:"uptownfive", awayScore:47,
    homePlayers:[
      {pid:"d25", name:"Greg Tolland", num:"34", pts:28, reb:4, ast:1, stl:1, blk:0, to:0, fgm:12, fga:22, tpm:3, tpa:6, ftm:1, fta:2},
      {pid:"d26", name:"Pete Kowalcek", num:"24", pts:10, reb:3, ast:1, stl:0, blk:0, to:2, fgm:4, fga:7, tpm:2, tpa:2, ftm:0, fta:0},
      {pid:"d27", name:"Darnell Quist", num:"22", pts:10, reb:5, ast:5, stl:0, blk:0, to:0, fgm:3, fga:7, tpm:2, tpa:3, ftm:2, fta:2},
      {pid:"d28", name:"Mateo Lunden", num:"32", pts:7, reb:7, ast:0, stl:1, blk:0, to:1, fgm:3, fga:9, tpm:0, tpa:3, ftm:1, fta:2},
      {pid:"d29", name:"Ryan Osgoode", num:"3", pts:5, reb:3, ast:1, stl:1, blk:0, to:5, fgm:2, fga:4, tpm:1, tpa:3, ftm:0, fta:0},
      {pid:"d30", name:"Corey Banfield", num:"44", pts:5, reb:3, ast:3, stl:0, blk:0, to:3, fgm:2, fga:4, tpm:1, tpa:2, ftm:0, fta:0},
      {pid:"d31", name:"Hugh Delacourt", num:"42", pts:3, reb:6, ast:1, stl:1, blk:1, to:0, fgm:1, fga:2, tpm:0, tpa:0, ftm:1, fta:2},
      {pid:"d32", name:"Vince Amaro", num:"30", pts:0, reb:3, ast:1, stl:3, blk:0, to:1, fgm:0, fga:3, tpm:0, tpa:1, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d33", name:"Quentin Shaw-Reed", num:"44", pts:7, reb:2, ast:2, stl:1, blk:0, to:5, fgm:2, fga:10, tpm:0, tpa:2, ftm:3, fta:4},
      {pid:"d34", name:"Adrian Pell", num:"34", pts:17, reb:5, ast:0, stl:0, blk:1, to:4, fgm:7, fga:13, tpm:0, tpa:3, ftm:3, fta:6},
      {pid:"d35", name:"Julian Mercado", num:"11", pts:7, reb:4, ast:6, stl:2, blk:0, to:1, fgm:2, fga:7, tpm:2, tpa:4, ftm:1, fta:2},
      {pid:"d36", name:"Tyrese Colby", num:"12", pts:10, reb:9, ast:0, stl:1, blk:1, to:1, fgm:3, fga:6, tpm:0, tpa:1, ftm:4, fta:6},
      {pid:"d37", name:"Finn Gallant", num:"25", pts:6, reb:3, ast:1, stl:3, blk:0, to:3, fgm:2, fga:10, tpm:1, tpa:7, ftm:1, fta:2},
      {pid:"d39", name:"Kyle Renner", num:"50", pts:0, reb:6, ast:2, stl:0, blk:0, to:0, fgm:0, fga:2, tpm:0, tpa:2, ftm:0, fta:0}
    ]
  },
  "WSF-harborhawks-backdoorcuts": {
    week:"SF", date:"Thu, Dec 3, 2026",
    home:"Harbor Hawks", homeId:"harborhawks", homeScore:70,
    away:"Backdoor Cuts", awayId:"backdoorcuts", awayScore:72,
    homePlayers:[
      {pid:"d1", name:"Marcus Ellery", num:"32", pts:19, reb:3, ast:2, stl:1, blk:0, to:0, fgm:9, fga:13, tpm:1, tpa:3, ftm:0, fta:0},
      {pid:"d2", name:"Devin Okafor", num:"24", pts:9, reb:10, ast:1, stl:0, blk:3, to:2, fgm:4, fga:15, tpm:0, tpa:6, ftm:1, fta:2},
      {pid:"d3", name:"Theo Brandt", num:"4", pts:8, reb:5, ast:9, stl:0, blk:0, to:1, fgm:4, fga:7, tpm:0, tpa:2, ftm:0, fta:0},
      {pid:"d4", name:"Luis Carranza", num:"3", pts:12, reb:8, ast:0, stl:0, blk:1, to:1, fgm:4, fga:15, tpm:1, tpa:6, ftm:3, fta:4},
      {pid:"d5", name:"Andre Whitlock", num:"13", pts:9, reb:1, ast:1, stl:1, blk:0, to:2, fgm:4, fga:7, tpm:1, tpa:2, ftm:0, fta:0},
      {pid:"d6", name:"Caleb Norwood", num:"1", pts:7, reb:4, ast:1, stl:0, blk:0, to:1, fgm:3, fga:7, tpm:1, tpa:3, ftm:0, fta:0},
      {pid:"d7", name:"Sam Petrakis", num:"30", pts:2, reb:7, ast:1, stl:1, blk:0, to:1, fgm:1, fga:1, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d8", name:"Jonah Reyes-Hill", num:"15", pts:4, reb:1, ast:1, stl:1, blk:1, to:0, fgm:2, fga:4, tpm:0, tpa:1, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d41", name:"Leon Ackerby", num:"5", pts:17, reb:3, ast:3, stl:0, blk:0, to:3, fgm:7, fga:22, tpm:0, tpa:2, ftm:3, fta:4},
      {pid:"d42", name:"Mitch Farrow", num:"22", pts:18, reb:6, ast:2, stl:1, blk:0, to:1, fgm:5, fga:13, tpm:4, tpa:7, ftm:4, fta:6},
      {pid:"d43", name:"Xavier Stroud", num:"8", pts:12, reb:3, ast:1, stl:1, blk:1, to:0, fgm:5, fga:8, tpm:0, tpa:3, ftm:2, fta:2},
      {pid:"d44", name:"Paul Denholm", num:"25", pts:14, reb:13, ast:2, stl:0, blk:1, to:1, fgm:6, fga:11, tpm:2, tpa:3, ftm:0, fta:0},
      {pid:"d45", name:"Emeka Lawson", num:"42", pts:8, reb:4, ast:2, stl:1, blk:0, to:0, fgm:3, fga:7, tpm:1, tpa:1, ftm:1, fta:2},
      {pid:"d47", name:"Gabe Whitfield", num:"15", pts:1, reb:7, ast:1, stl:0, blk:0, to:1, fgm:0, fga:2, tpm:0, tpa:2, ftm:1, fta:2},
      {pid:"d48", name:"Noel Castin", num:"33", pts:2, reb:3, ast:2, stl:0, blk:1, to:0, fgm:1, fga:4, tpm:0, tpa:3, ftm:0, fta:0}
    ]
  },
  "WSF-nightshift-ironworks": {
    week:"SF", date:"Thu, Dec 3, 2026",
    home:"Night Shift", homeId:"nightshift", homeScore:76,
    away:"Ironworks", awayId:"ironworks", awayScore:82,
    homePlayers:[
      {pid:"d17", name:"Malik Ferrow", num:"7", pts:16, reb:0, ast:2, stl:1, blk:0, to:1, fgm:5, fga:11, tpm:2, tpa:6, ftm:4, fta:6},
      {pid:"d18", name:"Chris Dunleaver", num:"21", pts:13, reb:5, ast:1, stl:2, blk:0, to:2, fgm:6, fga:11, tpm:1, tpa:4, ftm:0, fta:0},
      {pid:"d19", name:"Tomas Varga", num:"42", pts:25, reb:3, ast:3, stl:0, blk:0, to:1, fgm:9, fga:11, tpm:2, tpa:3, ftm:5, fta:6},
      {pid:"d20", name:"Jaylen Prescott", num:"24", pts:2, reb:5, ast:0, stl:0, blk:2, to:0, fgm:1, fga:6, tpm:0, tpa:2, ftm:0, fta:0},
      {pid:"d21", name:"Eli Marchetti", num:"1", pts:6, reb:1, ast:3, stl:1, blk:0, to:1, fgm:3, fga:8, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d22", name:"Dante Holloway", num:"12", pts:7, reb:2, ast:2, stl:0, blk:0, to:2, fgm:3, fga:4, tpm:0, tpa:0, ftm:1, fta:2},
      {pid:"d23", name:"Will Ashby", num:"13", pts:4, reb:5, ast:2, stl:0, blk:0, to:2, fgm:2, fga:3, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d24", name:"Omar Siddell", num:"22", pts:3, reb:2, ast:4, stl:1, blk:0, to:1, fgm:1, fga:4, tpm:0, tpa:1, ftm:1, fta:2}
    ],
    awayPlayers:[
      {pid:"d9", name:"Terrence Vail", num:"0", pts:20, reb:3, ast:2, stl:0, blk:0, to:2, fgm:7, fga:11, tpm:2, tpa:3, ftm:4, fta:6},
      {pid:"d10", name:"Owen Castellan", num:"11", pts:28, reb:9, ast:1, stl:2, blk:1, to:2, fgm:13, fga:22, tpm:1, tpa:2, ftm:1, fta:2},
      {pid:"d11", name:"Kofi Adair", num:"1", pts:20, reb:4, ast:4, stl:0, blk:0, to:0, fgm:8, fga:13, tpm:2, tpa:3, ftm:2, fta:2},
      {pid:"d12", name:"Nate Lindqvist", num:"34", pts:7, reb:7, ast:0, stl:1, blk:2, to:1, fgm:2, fga:4, tpm:0, tpa:2, ftm:3, fta:4},
      {pid:"d13", name:"Rico Santillan", num:"30", pts:0, reb:1, ast:5, stl:1, blk:0, to:5, fgm:0, fga:2, tpm:0, tpa:1, ftm:0, fta:0},
      {pid:"d16", name:"Isaiah Trent", num:"20", pts:7, reb:3, ast:6, stl:0, blk:0, to:3, fgm:2, fga:2, tpm:1, tpa:1, ftm:2, fta:2}
    ]
  },
  "WF-ironworks-backdoorcuts": {
    week:"F", date:"Thu, Dec 10, 2026",
    home:"Ironworks", homeId:"ironworks", homeScore:72,
    away:"Backdoor Cuts", awayId:"backdoorcuts", awayScore:73,
    homePlayers:[
      {pid:"d9", name:"Terrence Vail", num:"0", pts:23, reb:2, ast:0, stl:1, blk:0, to:1, fgm:10, fga:14, tpm:1, tpa:2, ftm:2, fta:2},
      {pid:"d10", name:"Owen Castellan", num:"11", pts:9, reb:6, ast:1, stl:1, blk:0, to:3, fgm:2, fga:11, tpm:1, tpa:2, ftm:4, fta:6},
      {pid:"d11", name:"Kofi Adair", num:"1", pts:26, reb:2, ast:2, stl:0, blk:0, to:2, fgm:9, fga:13, tpm:5, tpa:6, ftm:3, fta:4},
      {pid:"d12", name:"Nate Lindqvist", num:"34", pts:6, reb:2, ast:0, stl:0, blk:0, to:0, fgm:2, fga:6, tpm:2, tpa:3, ftm:0, fta:0},
      {pid:"d13", name:"Rico Santillan", num:"30", pts:0, reb:3, ast:2, stl:0, blk:0, to:0, fgm:0, fga:2, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d14", name:"Derrick Moss", num:"3", pts:6, reb:2, ast:3, stl:1, blk:0, to:1, fgm:3, fga:6, tpm:0, tpa:2, ftm:0, fta:0},
      {pid:"d15", name:"Ben Harrow", num:"12", pts:0, reb:10, ast:1, stl:1, blk:0, to:1, fgm:0, fga:2, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d16", name:"Isaiah Trent", num:"20", pts:2, reb:2, ast:5, stl:1, blk:0, to:1, fgm:1, fga:5, tpm:0, tpa:2, ftm:0, fta:0}
    ],
    awayPlayers:[
      {pid:"d41", name:"Leon Ackerby", num:"5", pts:18, reb:3, ast:3, stl:1, blk:1, to:3, fgm:8, fga:10, tpm:0, tpa:0, ftm:2, fta:4},
      {pid:"d42", name:"Mitch Farrow", num:"22", pts:11, reb:7, ast:0, stl:0, blk:1, to:2, fgm:4, fga:12, tpm:3, tpa:7, ftm:0, fta:0},
      {pid:"d43", name:"Xavier Stroud", num:"8", pts:9, reb:2, ast:8, stl:1, blk:0, to:0, fgm:4, fga:10, tpm:1, tpa:3, ftm:0, fta:0},
      {pid:"d44", name:"Paul Denholm", num:"25", pts:20, reb:7, ast:1, stl:0, blk:0, to:1, fgm:9, fga:13, tpm:2, tpa:3, ftm:0, fta:0},
      {pid:"d45", name:"Emeka Lawson", num:"42", pts:9, reb:3, ast:3, stl:0, blk:0, to:0, fgm:4, fga:8, tpm:0, tpa:0, ftm:1, fta:2},
      {pid:"d46", name:"Trevor Stang", num:"0", pts:0, reb:2, ast:3, stl:0, blk:0, to:1, fgm:0, fga:1, tpm:0, tpa:0, ftm:0, fta:0},
      {pid:"d47", name:"Gabe Whitfield", num:"15", pts:4, reb:9, ast:0, stl:1, blk:1, to:1, fgm:2, fga:6, tpm:0, tpa:2, ftm:0, fta:0},
      {pid:"d48", name:"Noel Castin", num:"33", pts:2, reb:2, ast:2, stl:3, blk:0, to:2, fgm:1, fga:4, tpm:0, tpa:2, ftm:0, fta:0}
    ]
  }
};
