// DEMO LEAGUE: every team and player here is made up.
// Never change or reuse an id. Stats are matched to players by id.
// fillIn:true keeps a player out of the Hub's rosters and leaders.
const TEAMS_BASE = [
  { id:"harborhawks", name:"Harbor Hawks", captain:"Marcus Ellery" },
  { id:"ironworks", name:"Ironworks", captain:"Terrence Vail" },
  { id:"nightshift", name:"Night Shift", captain:"Malik Ferrow" },
  { id:"bricklayers", name:"Bricklayers", captain:"Greg Tolland" },
  { id:"uptownfive", name:"Uptown Five", captain:"Quentin Shaw-Reed" },
  { id:"backdoorcuts", name:"Backdoor Cuts", captain:"Leon Ackerby" },
];

const PLAYERS_BASE = [
  // HARBOR HAWKS
  { id:"d1", name:"Marcus Ellery", team:"harborhawks", teamName:"Harbor Hawks", num:"32", captain:true },
  { id:"d2", name:"Devin Okafor", team:"harborhawks", teamName:"Harbor Hawks", num:"24" },
  { id:"d3", name:"Theo Brandt", team:"harborhawks", teamName:"Harbor Hawks", num:"4" },
  { id:"d4", name:"Luis Carranza", team:"harborhawks", teamName:"Harbor Hawks", num:"3" },
  { id:"d5", name:"Andre Whitlock", team:"harborhawks", teamName:"Harbor Hawks", num:"13" },
  { id:"d6", name:"Caleb Norwood", team:"harborhawks", teamName:"Harbor Hawks", num:"1" },
  { id:"d7", name:"Sam Petrakis", team:"harborhawks", teamName:"Harbor Hawks", num:"30" },
  { id:"d8", name:"Jonah Reyes-Hill", team:"harborhawks", teamName:"Harbor Hawks", num:"15" },
  // IRONWORKS
  { id:"d9", name:"Terrence Vail", team:"ironworks", teamName:"Ironworks", num:"0", captain:true },
  { id:"d10", name:"Owen Castellan", team:"ironworks", teamName:"Ironworks", num:"11" },
  { id:"d11", name:"Kofi Adair", team:"ironworks", teamName:"Ironworks", num:"1" },
  { id:"d12", name:"Nate Lindqvist", team:"ironworks", teamName:"Ironworks", num:"34" },
  { id:"d13", name:"Rico Santillan", team:"ironworks", teamName:"Ironworks", num:"30" },
  { id:"d14", name:"Derrick Moss", team:"ironworks", teamName:"Ironworks", num:"3" },
  { id:"d15", name:"Ben Harrow", team:"ironworks", teamName:"Ironworks", num:"12" },
  { id:"d16", name:"Isaiah Trent", team:"ironworks", teamName:"Ironworks", num:"20" },
  // NIGHT SHIFT
  { id:"d17", name:"Malik Ferrow", team:"nightshift", teamName:"Night Shift", num:"7", captain:true },
  { id:"d18", name:"Chris Dunleaver", team:"nightshift", teamName:"Night Shift", num:"21" },
  { id:"d19", name:"Tomas Varga", team:"nightshift", teamName:"Night Shift", num:"42" },
  { id:"d20", name:"Jaylen Prescott", team:"nightshift", teamName:"Night Shift", num:"24" },
  { id:"d21", name:"Eli Marchetti", team:"nightshift", teamName:"Night Shift", num:"1" },
  { id:"d22", name:"Dante Holloway", team:"nightshift", teamName:"Night Shift", num:"12" },
  { id:"d23", name:"Will Ashby", team:"nightshift", teamName:"Night Shift", num:"13" },
  { id:"d24", name:"Omar Siddell", team:"nightshift", teamName:"Night Shift", num:"22" },
  // BRICKLAYERS
  { id:"d25", name:"Greg Tolland", team:"bricklayers", teamName:"Bricklayers", num:"34", captain:true },
  { id:"d26", name:"Pete Kowalcek", team:"bricklayers", teamName:"Bricklayers", num:"24" },
  { id:"d27", name:"Darnell Quist", team:"bricklayers", teamName:"Bricklayers", num:"22" },
  { id:"d28", name:"Mateo Lunden", team:"bricklayers", teamName:"Bricklayers", num:"32" },
  { id:"d29", name:"Ryan Osgoode", team:"bricklayers", teamName:"Bricklayers", num:"3" },
  { id:"d30", name:"Corey Banfield", team:"bricklayers", teamName:"Bricklayers", num:"44" },
  { id:"d31", name:"Hugh Delacourt", team:"bricklayers", teamName:"Bricklayers", num:"42" },
  { id:"d32", name:"Vince Amaro", team:"bricklayers", teamName:"Bricklayers", num:"30" },
  // UPTOWN FIVE
  { id:"d33", name:"Quentin Shaw-Reed", team:"uptownfive", teamName:"Uptown Five", num:"44", captain:true },
  { id:"d34", name:"Adrian Pell", team:"uptownfive", teamName:"Uptown Five", num:"34" },
  { id:"d35", name:"Julian Mercado", team:"uptownfive", teamName:"Uptown Five", num:"11" },
  { id:"d36", name:"Tyrese Colby", team:"uptownfive", teamName:"Uptown Five", num:"12" },
  { id:"d37", name:"Finn Gallant", team:"uptownfive", teamName:"Uptown Five", num:"25" },
  { id:"d38", name:"Desmond Ayers", team:"uptownfive", teamName:"Uptown Five", num:"21" },
  { id:"d39", name:"Kyle Renner", team:"uptownfive", teamName:"Uptown Five", num:"50" },
  { id:"d40", name:"Bashir Nolan", team:"uptownfive", teamName:"Uptown Five", num:"7" },
  // BACKDOOR CUTS
  { id:"d41", name:"Leon Ackerby", team:"backdoorcuts", teamName:"Backdoor Cuts", num:"5", captain:true },
  { id:"d42", name:"Mitch Farrow", team:"backdoorcuts", teamName:"Backdoor Cuts", num:"22" },
  { id:"d43", name:"Xavier Stroud", team:"backdoorcuts", teamName:"Backdoor Cuts", num:"8" },
  { id:"d44", name:"Paul Denholm", team:"backdoorcuts", teamName:"Backdoor Cuts", num:"25" },
  { id:"d45", name:"Emeka Lawson", team:"backdoorcuts", teamName:"Backdoor Cuts", num:"42" },
  { id:"d46", name:"Trevor Stang", team:"backdoorcuts", teamName:"Backdoor Cuts", num:"0" },
  { id:"d47", name:"Gabe Whitfield", team:"backdoorcuts", teamName:"Backdoor Cuts", num:"15" },
  { id:"d48", name:"Noel Castin", team:"backdoorcuts", teamName:"Backdoor Cuts", num:"33" },
];
