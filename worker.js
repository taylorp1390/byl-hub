var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../tools/names.js
var require_names = __commonJS({
  "../tools/names.js"(exports, module) {
    var words = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean);
    function oneLetterApart(a, b) {
      if (Math.abs(a.length - b.length) > 1) return false;
      let i = 0;
      while (i < a.length && a[i] === b[i]) i++;
      const rest = (s, n) => s.slice(i + n);
      return rest(a, 1) === rest(b, 1) || rest(a, 1) === rest(b, 0) || rest(a, 0) === rest(b, 1);
    }
    var SHORT2 = { mike: "michael", bill: "william", will: "william", bob: "robert", rob: "robert", jim: "james", tony: "anthony", dave: "david", nate: "nathan", jeff: "jeffrey", drew: "andrew", kenny: "kenneth", jake: "jacob", zack: "zachary" };
    var full = (w) => SHORT2[w] || w;
    var unnamed = (s) => /^(fill ?in|sub|guest|unknown|player)( \d+)?$/.test(words(s).join(" "));
    function likelySame2(one, two) {
      if (unnamed(one) || unnamed(two)) return false;
      let a = words(one), b = words(two);
      if (!a.length || !b.length) return false;
      if (a.join("") === b.join("")) return true;
      if (a.length > b.length) [a, b] = [b, a];
      if (a.length === 1 && b.length > 1) return a[0] === b[0] || a[0] === b.map((w) => w[0]).join("");
      if (a.length === 1) return a[0].length > 4 && oneLetterApart(a[0], b[0]);
      const last = a[a.length - 1] === b[b.length - 1], short = (x, y) => y.startsWith(x) || x.length > 2 && y.startsWith(x.slice(0, 3));
      if (last && (full(a[0]) === full(b[0]) || short(a[0], b[0]) || short(b[0], a[0]))) return true;
      return oneLetterApart(a.join(" "), b.join(" "));
    }
    module.exports = { likelySame: likelySame2 };
  }
});

// src/leagues.generated.js
var leagues_generated_default = { "demo": { "name": "Sample City League", "weeks": { "1": "Week 1", "2": "Week 2", "3": "Week 3", "4": "Week 4", "5": "Week 5", "SF": "Semifinals", "F": "Championship" }, "games": { "W1-harborhawks-backdoorcuts": { "week": 1, "date": "Thu, Oct 22, 2026", "home": "Harbor Hawks", "away": "Backdoor Cuts", "final": true, "startsAt": 179271e7 }, "W1-uptownfive-ironworks": { "week": 1, "date": "Thu, Oct 22, 2026", "home": "Uptown Five", "away": "Ironworks", "final": true, "startsAt": 17927136e5 }, "W1-nightshift-bricklayers": { "week": 1, "date": "Thu, Oct 22, 2026", "home": "Night Shift", "away": "Bricklayers", "final": true, "startsAt": 17927172e5 }, "W2-uptownfive-harborhawks": { "week": 2, "date": "Thu, Oct 29, 2026", "home": "Uptown Five", "away": "Harbor Hawks", "final": true, "startsAt": 17933148e5 }, "W2-backdoorcuts-bricklayers": { "week": 2, "date": "Thu, Oct 29, 2026", "home": "Backdoor Cuts", "away": "Bricklayers", "final": true, "startsAt": 17933184e5 }, "W2-nightshift-ironworks": { "week": 2, "date": "Thu, Oct 29, 2026", "home": "Night Shift", "away": "Ironworks", "final": true, "startsAt": 1793322e6 }, "W3-harborhawks-bricklayers": { "week": 3, "date": "Thu, Nov 5, 2026", "home": "Harbor Hawks", "away": "Bricklayers", "final": true, "startsAt": 17939232e5 }, "W3-nightshift-uptownfive": { "week": 3, "date": "Thu, Nov 5, 2026", "home": "Night Shift", "away": "Uptown Five", "final": true, "startsAt": 17939268e5 }, "W3-backdoorcuts-ironworks": { "week": 3, "date": "Thu, Nov 5, 2026", "home": "Backdoor Cuts", "away": "Ironworks", "final": true, "startsAt": 17939304e5 }, "W4-nightshift-harborhawks": { "week": 4, "date": "Thu, Nov 12, 2026", "home": "Night Shift", "away": "Harbor Hawks", "final": true, "startsAt": 1794528e6 }, "W4-bricklayers-ironworks": { "week": 4, "date": "Thu, Nov 12, 2026", "home": "Bricklayers", "away": "Ironworks", "final": true, "startsAt": 17945316e5 }, "W4-backdoorcuts-uptownfive": { "week": 4, "date": "Thu, Nov 12, 2026", "home": "Backdoor Cuts", "away": "Uptown Five", "final": true, "startsAt": 17945352e5 }, "W5-harborhawks-ironworks": { "week": 5, "date": "Thu, Nov 19, 2026", "home": "Harbor Hawks", "away": "Ironworks", "final": true, "startsAt": 17951328e5 }, "W5-backdoorcuts-nightshift": { "week": 5, "date": "Thu, Nov 19, 2026", "home": "Backdoor Cuts", "away": "Night Shift", "final": true, "startsAt": 17951364e5 }, "W5-bricklayers-uptownfive": { "week": 5, "date": "Thu, Nov 19, 2026", "home": "Bricklayers", "away": "Uptown Five", "final": true, "startsAt": 179514e7 }, "WSF-harborhawks-backdoorcuts": { "week": "SF", "date": "Thu, Dec 3, 2026", "home": "Harbor Hawks", "away": "Backdoor Cuts", "final": true, "startsAt": 17963424e5 }, "WSF-nightshift-ironworks": { "week": "SF", "date": "Thu, Dec 3, 2026", "home": "Night Shift", "away": "Ironworks", "final": true, "startsAt": 1796346e6 }, "WF-ironworks-backdoorcuts": { "week": "F", "date": "Thu, Dec 10, 2026", "home": "Ironworks", "away": "Backdoor Cuts", "final": true, "startsAt": 17969472e5 } }, "forfeitPoints": 0, "stats": { "W1-harborhawks-backdoorcuts": { "week": 1, "date": "Thu, Oct 22, 2026", "home": "Harbor Hawks", "homeId": "harborhawks", "homeScore": 94, "away": "Backdoor Cuts", "awayId": "backdoorcuts", "awayScore": 58, "homePlayers": [{ "pid": "d1", "name": "Marcus Ellery", "num": "32", "pts": 23, "reb": 2, "ast": 1, "stl": 3, "blk": 0, "to": 3, "fgm": 9, "fga": 19, "tpm": 4, "tpa": 7, "ftm": 1, "fta": 2 }, { "pid": "d2", "name": "Devin Okafor", "num": "24", "pts": 15, "reb": 8, "ast": 0, "stl": 0, "blk": 0, "to": 0, "fgm": 5, "fga": 9, "tpm": 2, "tpa": 3, "ftm": 3, "fta": 4 }, { "pid": "d3", "name": "Theo Brandt", "num": "4", "pts": 10, "reb": 5, "ast": 3, "stl": 2, "blk": 1, "to": 1, "fgm": 3, "fga": 8, "tpm": 2, "tpa": 5, "ftm": 2, "fta": 2 }, { "pid": "d4", "name": "Luis Carranza", "num": "3", "pts": 21, "reb": 10, "ast": 1, "stl": 2, "blk": 2, "to": 1, "fgm": 9, "fga": 13, "tpm": 3, "tpa": 4, "ftm": 0, "fta": 0 }, { "pid": "d5", "name": "Andre Whitlock", "num": "13", "pts": 7, "reb": 7, "ast": 5, "stl": 0, "blk": 0, "to": 0, "fgm": 3, "fga": 4, "tpm": 0, "tpa": 1, "ftm": 1, "fta": 2 }, { "pid": "d6", "name": "Caleb Norwood", "num": "1", "pts": 5, "reb": 3, "ast": 3, "stl": 1, "blk": 1, "to": 3, "fgm": 2, "fga": 4, "tpm": 1, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d7", "name": "Sam Petrakis", "num": "30", "pts": 8, "reb": 2, "ast": 1, "stl": 0, "blk": 1, "to": 2, "fgm": 4, "fga": 7, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d8", "name": "Jonah Reyes-Hill", "num": "15", "pts": 5, "reb": 5, "ast": 1, "stl": 2, "blk": 0, "to": 3, "fgm": 2, "fga": 3, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d41", "name": "Leon Ackerby", "num": "5", "pts": 16, "reb": 2, "ast": 0, "stl": 2, "blk": 0, "to": 2, "fgm": 7, "fga": 19, "tpm": 0, "tpa": 1, "ftm": 2, "fta": 2 }, { "pid": "d42", "name": "Mitch Farrow", "num": "22", "pts": 10, "reb": 2, "ast": 1, "stl": 1, "blk": 0, "to": 2, "fgm": 5, "fga": 12, "tpm": 0, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d43", "name": "Xavier Stroud", "num": "8", "pts": 7, "reb": 3, "ast": 3, "stl": 0, "blk": 0, "to": 1, "fgm": 3, "fga": 10, "tpm": 1, "tpa": 5, "ftm": 0, "fta": 0 }, { "pid": "d44", "name": "Paul Denholm", "num": "25", "pts": 2, "reb": 3, "ast": 1, "stl": 5, "blk": 1, "to": 0, "fgm": 0, "fga": 3, "tpm": 0, "tpa": 0, "ftm": 2, "fta": 2 }, { "pid": "d45", "name": "Emeka Lawson", "num": "42", "pts": 6, "reb": 6, "ast": 1, "stl": 0, "blk": 0, "to": 2, "fgm": 3, "fga": 3, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d46", "name": "Trevor Stang", "num": "0", "pts": 2, "reb": 2, "ast": 4, "stl": 0, "blk": 0, "to": 2, "fgm": 1, "fga": 2, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d47", "name": "Gabe Whitfield", "num": "15", "pts": 9, "reb": 6, "ast": 0, "stl": 1, "blk": 0, "to": 4, "fgm": 3, "fga": 4, "tpm": 2, "tpa": 2, "ftm": 1, "fta": 2 }, { "pid": "d48", "name": "Noel Castin", "num": "33", "pts": 6, "reb": 2, "ast": 1, "stl": 0, "blk": 0, "to": 2, "fgm": 1, "fga": 8, "tpm": 1, "tpa": 6, "ftm": 3, "fta": 4 }] }, "W1-uptownfive-ironworks": { "week": 1, "date": "Thu, Oct 22, 2026", "home": "Uptown Five", "homeId": "uptownfive", "homeScore": 60, "away": "Ironworks", "awayId": "ironworks", "awayScore": 69, "homePlayers": [{ "pid": "d33", "name": "Quentin Shaw-Reed", "num": "44", "pts": 15, "reb": 5, "ast": 3, "stl": 2, "blk": 0, "to": 2, "fgm": 5, "fga": 13, "tpm": 1, "tpa": 5, "ftm": 4, "fta": 4 }, { "pid": "d34", "name": "Adrian Pell", "num": "34", "pts": 18, "reb": 8, "ast": 0, "stl": 0, "blk": 0, "to": 0, "fgm": 6, "fga": 13, "tpm": 2, "tpa": 5, "ftm": 4, "fta": 4 }, { "pid": "d35", "name": "Julian Mercado", "num": "11", "pts": 9, "reb": 6, "ast": 0, "stl": 2, "blk": 0, "to": 2, "fgm": 3, "fga": 10, "tpm": 1, "tpa": 3, "ftm": 2, "fta": 4 }, { "pid": "d36", "name": "Tyrese Colby", "num": "12", "pts": 5, "reb": 5, "ast": 0, "stl": 1, "blk": 3, "to": 0, "fgm": 2, "fga": 8, "tpm": 1, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d37", "name": "Finn Gallant", "num": "25", "pts": 3, "reb": 0, "ast": 2, "stl": 0, "blk": 1, "to": 2, "fgm": 1, "fga": 6, "tpm": 0, "tpa": 1, "ftm": 1, "fta": 2 }, { "pid": "d38", "name": "Desmond Ayers", "num": "21", "pts": 8, "reb": 3, "ast": 2, "stl": 2, "blk": 0, "to": 1, "fgm": 4, "fga": 7, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d39", "name": "Kyle Renner", "num": "50", "pts": 0, "reb": 5, "ast": 1, "stl": 2, "blk": 1, "to": 2, "fgm": 0, "fga": 4, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d40", "name": "Bashir Nolan", "num": "7", "pts": 2, "reb": 2, "ast": 0, "stl": 0, "blk": 0, "to": 2, "fgm": 1, "fga": 3, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d9", "name": "Terrence Vail", "num": "0", "pts": 19, "reb": 7, "ast": 6, "stl": 2, "blk": 1, "to": 1, "fgm": 9, "fga": 11, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d10", "name": "Owen Castellan", "num": "11", "pts": 8, "reb": 5, "ast": 0, "stl": 1, "blk": 2, "to": 1, "fgm": 4, "fga": 10, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d11", "name": "Kofi Adair", "num": "1", "pts": 15, "reb": 5, "ast": 2, "stl": 0, "blk": 0, "to": 1, "fgm": 6, "fga": 12, "tpm": 3, "tpa": 5, "ftm": 0, "fta": 0 }, { "pid": "d12", "name": "Nate Lindqvist", "num": "34", "pts": 8, "reb": 5, "ast": 2, "stl": 0, "blk": 1, "to": 2, "fgm": 1, "fga": 5, "tpm": 0, "tpa": 1, "ftm": 6, "fta": 6 }, { "pid": "d13", "name": "Rico Santillan", "num": "30", "pts": 4, "reb": 4, "ast": 1, "stl": 0, "blk": 2, "to": 2, "fgm": 1, "fga": 4, "tpm": 0, "tpa": 2, "ftm": 2, "fta": 2 }, { "pid": "d14", "name": "Derrick Moss", "num": "3", "pts": 4, "reb": 2, "ast": 3, "stl": 1, "blk": 0, "to": 4, "fgm": 2, "fga": 5, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d15", "name": "Ben Harrow", "num": "12", "pts": 6, "reb": 8, "ast": 0, "stl": 0, "blk": 0, "to": 1, "fgm": 3, "fga": 6, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d16", "name": "Isaiah Trent", "num": "20", "pts": 5, "reb": 1, "ast": 1, "stl": 3, "blk": 0, "to": 4, "fgm": 2, "fga": 4, "tpm": 1, "tpa": 3, "ftm": 0, "fta": 0 }] }, "W1-nightshift-bricklayers": { "week": 1, "date": "Thu, Oct 22, 2026", "home": "Night Shift", "homeId": "nightshift", "homeScore": 90, "away": "Bricklayers", "awayId": "bricklayers", "awayScore": 63, "homePlayers": [{ "pid": "d17", "name": "Malik Ferrow", "num": "7", "pts": 14, "reb": 5, "ast": 3, "stl": 0, "blk": 0, "to": 0, "fgm": 6, "fga": 12, "tpm": 2, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d18", "name": "Chris Dunleaver", "num": "21", "pts": 20, "reb": 6, "ast": 1, "stl": 2, "blk": 1, "to": 1, "fgm": 8, "fga": 13, "tpm": 3, "tpa": 4, "ftm": 1, "fta": 2 }, { "pid": "d19", "name": "Tomas Varga", "num": "42", "pts": 11, "reb": 3, "ast": 5, "stl": 1, "blk": 0, "to": 0, "fgm": 4, "fga": 7, "tpm": 1, "tpa": 1, "ftm": 2, "fta": 2 }, { "pid": "d20", "name": "Jaylen Prescott", "num": "24", "pts": 20, "reb": 5, "ast": 1, "stl": 1, "blk": 0, "to": 0, "fgm": 7, "fga": 11, "tpm": 1, "tpa": 1, "ftm": 5, "fta": 6 }, { "pid": "d21", "name": "Eli Marchetti", "num": "1", "pts": 10, "reb": 3, "ast": 2, "stl": 1, "blk": 0, "to": 2, "fgm": 3, "fga": 4, "tpm": 1, "tpa": 1, "ftm": 3, "fta": 4 }, { "pid": "d22", "name": "Dante Holloway", "num": "12", "pts": 11, "reb": 4, "ast": 3, "stl": 2, "blk": 0, "to": 0, "fgm": 5, "fga": 8, "tpm": 0, "tpa": 0, "ftm": 1, "fta": 2 }, { "pid": "d23", "name": "Will Ashby", "num": "13", "pts": 0, "reb": 4, "ast": 2, "stl": 2, "blk": 0, "to": 1, "fgm": 0, "fga": 1, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d24", "name": "Omar Siddell", "num": "22", "pts": 4, "reb": 2, "ast": 3, "stl": 0, "blk": 0, "to": 2, "fgm": 2, "fga": 5, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d25", "name": "Greg Tolland", "num": "34", "pts": 13, "reb": 1, "ast": 1, "stl": 1, "blk": 0, "to": 2, "fgm": 4, "fga": 12, "tpm": 2, "tpa": 6, "ftm": 3, "fta": 6 }, { "pid": "d26", "name": "Pete Kowalcek", "num": "24", "pts": 11, "reb": 3, "ast": 0, "stl": 0, "blk": 1, "to": 1, "fgm": 5, "fga": 8, "tpm": 0, "tpa": 0, "ftm": 1, "fta": 2 }, { "pid": "d27", "name": "Darnell Quist", "num": "22", "pts": 4, "reb": 2, "ast": 3, "stl": 0, "blk": 0, "to": 3, "fgm": 2, "fga": 5, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d28", "name": "Mateo Lunden", "num": "32", "pts": 2, "reb": 4, "ast": 1, "stl": 2, "blk": 3, "to": 4, "fgm": 1, "fga": 5, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d29", "name": "Ryan Osgoode", "num": "3", "pts": 11, "reb": 8, "ast": 2, "stl": 0, "blk": 0, "to": 0, "fgm": 5, "fga": 13, "tpm": 1, "tpa": 5, "ftm": 0, "fta": 0 }, { "pid": "d30", "name": "Corey Banfield", "num": "44", "pts": 13, "reb": 3, "ast": 2, "stl": 0, "blk": 0, "to": 1, "fgm": 4, "fga": 10, "tpm": 1, "tpa": 5, "ftm": 4, "fta": 4 }, { "pid": "d31", "name": "Hugh Delacourt", "num": "42", "pts": 2, "reb": 4, "ast": 1, "stl": 1, "blk": 1, "to": 0, "fgm": 1, "fga": 2, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d32", "name": "Vince Amaro", "num": "30", "pts": 7, "reb": 4, "ast": 2, "stl": 0, "blk": 0, "to": 1, "fgm": 3, "fga": 5, "tpm": 1, "tpa": 1, "ftm": 0, "fta": 0 }] }, "W2-uptownfive-harborhawks": { "week": 2, "date": "Thu, Oct 29, 2026", "home": "Uptown Five", "homeId": "uptownfive", "homeScore": 71, "away": "Harbor Hawks", "awayId": "harborhawks", "awayScore": 75, "homePlayers": [{ "pid": "d33", "name": "Quentin Shaw-Reed", "num": "44", "pts": 18, "reb": 1, "ast": 1, "stl": 1, "blk": 0, "to": 0, "fgm": 7, "fga": 15, "tpm": 1, "tpa": 3, "ftm": 3, "fta": 4 }, { "pid": "d34", "name": "Adrian Pell", "num": "34", "pts": 18, "reb": 10, "ast": 3, "stl": 0, "blk": 0, "to": 1, "fgm": 8, "fga": 13, "tpm": 2, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d35", "name": "Julian Mercado", "num": "11", "pts": 18, "reb": 4, "ast": 3, "stl": 0, "blk": 0, "to": 1, "fgm": 7, "fga": 13, "tpm": 2, "tpa": 4, "ftm": 2, "fta": 2 }, { "pid": "d36", "name": "Tyrese Colby", "num": "12", "pts": 5, "reb": 6, "ast": 0, "stl": 1, "blk": 0, "to": 0, "fgm": 2, "fga": 6, "tpm": 1, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d37", "name": "Finn Gallant", "num": "25", "pts": 5, "reb": 1, "ast": 1, "stl": 0, "blk": 0, "to": 0, "fgm": 2, "fga": 12, "tpm": 1, "tpa": 7, "ftm": 0, "fta": 0 }, { "pid": "d38", "name": "Desmond Ayers", "num": "21", "pts": 5, "reb": 4, "ast": 3, "stl": 0, "blk": 0, "to": 1, "fgm": 2, "fga": 6, "tpm": 1, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d39", "name": "Kyle Renner", "num": "50", "pts": 2, "reb": 3, "ast": 0, "stl": 1, "blk": 1, "to": 1, "fgm": 1, "fga": 3, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d40", "name": "Bashir Nolan", "num": "7", "pts": 0, "reb": 3, "ast": 2, "stl": 0, "blk": 1, "to": 1, "fgm": 0, "fga": 0, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d1", "name": "Marcus Ellery", "num": "32", "pts": 11, "reb": 3, "ast": 5, "stl": 0, "blk": 0, "to": 1, "fgm": 4, "fga": 10, "tpm": 3, "tpa": 7, "ftm": 0, "fta": 2 }, { "pid": "d2", "name": "Devin Okafor", "num": "24", "pts": 11, "reb": 6, "ast": 1, "stl": 0, "blk": 2, "to": 1, "fgm": 5, "fga": 13, "tpm": 1, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d3", "name": "Theo Brandt", "num": "4", "pts": 17, "reb": 3, "ast": 5, "stl": 0, "blk": 1, "to": 0, "fgm": 6, "fga": 13, "tpm": 3, "tpa": 5, "ftm": 2, "fta": 2 }, { "pid": "d4", "name": "Luis Carranza", "num": "3", "pts": 7, "reb": 7, "ast": 2, "stl": 1, "blk": 1, "to": 0, "fgm": 2, "fga": 8, "tpm": 1, "tpa": 3, "ftm": 2, "fta": 2 }, { "pid": "d5", "name": "Andre Whitlock", "num": "13", "pts": 4, "reb": 9, "ast": 1, "stl": 1, "blk": 0, "to": 5, "fgm": 2, "fga": 5, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d6", "name": "Caleb Norwood", "num": "1", "pts": 9, "reb": 2, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 2, "fga": 4, "tpm": 1, "tpa": 3, "ftm": 4, "fta": 4 }, { "pid": "d7", "name": "Sam Petrakis", "num": "30", "pts": 10, "reb": 9, "ast": 1, "stl": 1, "blk": 0, "to": 1, "fgm": 3, "fga": 4, "tpm": 1, "tpa": 1, "ftm": 3, "fta": 4 }, { "pid": "d8", "name": "Jonah Reyes-Hill", "num": "15", "pts": 6, "reb": 2, "ast": 1, "stl": 0, "blk": 1, "to": 0, "fgm": 2, "fga": 3, "tpm": 0, "tpa": 1, "ftm": 2, "fta": 2 }] }, "W2-backdoorcuts-bricklayers": { "week": 2, "date": "Thu, Oct 29, 2026", "home": "Backdoor Cuts", "homeId": "backdoorcuts", "homeScore": 71, "away": "Bricklayers", "awayId": "bricklayers", "awayScore": 66, "homePlayers": [{ "pid": "d41", "name": "Leon Ackerby", "num": "5", "pts": 19, "reb": 4, "ast": 4, "stl": 0, "blk": 1, "to": 2, "fgm": 7, "fga": 9, "tpm": 1, "tpa": 1, "ftm": 4, "fta": 4 }, { "pid": "d42", "name": "Mitch Farrow", "num": "22", "pts": 11, "reb": 5, "ast": 0, "stl": 0, "blk": 0, "to": 2, "fgm": 4, "fga": 13, "tpm": 1, "tpa": 4, "ftm": 2, "fta": 4 }, { "pid": "d43", "name": "Xavier Stroud", "num": "8", "pts": 13, "reb": 3, "ast": 3, "stl": 0, "blk": 0, "to": 0, "fgm": 5, "fga": 11, "tpm": 3, "tpa": 5, "ftm": 0, "fta": 0 }, { "pid": "d44", "name": "Paul Denholm", "num": "25", "pts": 4, "reb": 5, "ast": 1, "stl": 0, "blk": 0, "to": 2, "fgm": 2, "fga": 9, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d45", "name": "Emeka Lawson", "num": "42", "pts": 13, "reb": 2, "ast": 1, "stl": 1, "blk": 0, "to": 1, "fgm": 6, "fga": 10, "tpm": 0, "tpa": 1, "ftm": 1, "fta": 2 }, { "pid": "d47", "name": "Gabe Whitfield", "num": "15", "pts": 7, "reb": 8, "ast": 0, "stl": 4, "blk": 0, "to": 0, "fgm": 3, "fga": 6, "tpm": 1, "tpa": 4, "ftm": 0, "fta": 0 }, { "pid": "d48", "name": "Noel Castin", "num": "33", "pts": 4, "reb": 4, "ast": 3, "stl": 0, "blk": 0, "to": 0, "fgm": 2, "fga": 3, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d25", "name": "Greg Tolland", "num": "34", "pts": 14, "reb": 7, "ast": 2, "stl": 1, "blk": 0, "to": 1, "fgm": 7, "fga": 14, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d26", "name": "Pete Kowalcek", "num": "24", "pts": 12, "reb": 13, "ast": 0, "stl": 0, "blk": 2, "to": 3, "fgm": 5, "fga": 8, "tpm": 0, "tpa": 0, "ftm": 2, "fta": 2 }, { "pid": "d27", "name": "Darnell Quist", "num": "22", "pts": 8, "reb": 6, "ast": 8, "stl": 0, "blk": 0, "to": 1, "fgm": 4, "fga": 13, "tpm": 0, "tpa": 3, "ftm": 0, "fta": 2 }, { "pid": "d28", "name": "Mateo Lunden", "num": "32", "pts": 15, "reb": 7, "ast": 1, "stl": 0, "blk": 1, "to": 2, "fgm": 6, "fga": 16, "tpm": 1, "tpa": 7, "ftm": 2, "fta": 2 }, { "pid": "d29", "name": "Ryan Osgoode", "num": "3", "pts": 9, "reb": 3, "ast": 1, "stl": 1, "blk": 1, "to": 0, "fgm": 4, "fga": 8, "tpm": 0, "tpa": 2, "ftm": 1, "fta": 2 }, { "pid": "d30", "name": "Corey Banfield", "num": "44", "pts": 8, "reb": 2, "ast": 5, "stl": 1, "blk": 0, "to": 1, "fgm": 3, "fga": 7, "tpm": 0, "tpa": 2, "ftm": 2, "fta": 2 }] }, "W2-nightshift-ironworks": { "week": 2, "date": "Thu, Oct 29, 2026", "home": "Night Shift", "homeId": "nightshift", "homeScore": 86, "away": "Ironworks", "awayId": "ironworks", "awayScore": 69, "homePlayers": [{ "pid": "d17", "name": "Malik Ferrow", "num": "7", "pts": 24, "reb": 4, "ast": 3, "stl": 2, "blk": 1, "to": 1, "fgm": 10, "fga": 16, "tpm": 2, "tpa": 4, "ftm": 2, "fta": 2 }, { "pid": "d18", "name": "Chris Dunleaver", "num": "21", "pts": 13, "reb": 4, "ast": 1, "stl": 0, "blk": 0, "to": 1, "fgm": 5, "fga": 11, "tpm": 1, "tpa": 5, "ftm": 2, "fta": 2 }, { "pid": "d19", "name": "Tomas Varga", "num": "42", "pts": 17, "reb": 2, "ast": 2, "stl": 2, "blk": 0, "to": 2, "fgm": 7, "fga": 8, "tpm": 1, "tpa": 1, "ftm": 2, "fta": 4 }, { "pid": "d20", "name": "Jaylen Prescott", "num": "24", "pts": 5, "reb": 5, "ast": 0, "stl": 1, "blk": 0, "to": 2, "fgm": 1, "fga": 3, "tpm": 1, "tpa": 1, "ftm": 2, "fta": 2 }, { "pid": "d21", "name": "Eli Marchetti", "num": "1", "pts": 6, "reb": 4, "ast": 4, "stl": 1, "blk": 0, "to": 2, "fgm": 2, "fga": 6, "tpm": 1, "tpa": 4, "ftm": 1, "fta": 2 }, { "pid": "d22", "name": "Dante Holloway", "num": "12", "pts": 7, "reb": 1, "ast": 3, "stl": 0, "blk": 0, "to": 1, "fgm": 3, "fga": 6, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d23", "name": "Will Ashby", "num": "13", "pts": 4, "reb": 6, "ast": 2, "stl": 2, "blk": 2, "to": 1, "fgm": 1, "fga": 1, "tpm": 0, "tpa": 0, "ftm": 2, "fta": 4 }, { "pid": "d24", "name": "Omar Siddell", "num": "22", "pts": 10, "reb": 3, "ast": 3, "stl": 1, "blk": 0, "to": 0, "fgm": 5, "fga": 6, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d9", "name": "Terrence Vail", "num": "0", "pts": 20, "reb": 4, "ast": 1, "stl": 1, "blk": 0, "to": 3, "fgm": 9, "fga": 19, "tpm": 1, "tpa": 2, "ftm": 1, "fta": 2 }, { "pid": "d10", "name": "Owen Castellan", "num": "11", "pts": 23, "reb": 7, "ast": 0, "stl": 2, "blk": 0, "to": 1, "fgm": 11, "fga": 15, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d11", "name": "Kofi Adair", "num": "1", "pts": 8, "reb": 2, "ast": 9, "stl": 0, "blk": 1, "to": 1, "fgm": 4, "fga": 9, "tpm": 0, "tpa": 5, "ftm": 0, "fta": 0 }, { "pid": "d12", "name": "Nate Lindqvist", "num": "34", "pts": 9, "reb": 7, "ast": 0, "stl": 0, "blk": 0, "to": 3, "fgm": 2, "fga": 6, "tpm": 1, "tpa": 3, "ftm": 4, "fta": 4 }, { "pid": "d13", "name": "Rico Santillan", "num": "30", "pts": 6, "reb": 3, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 2, "fga": 10, "tpm": 1, "tpa": 5, "ftm": 1, "fta": 2 }, { "pid": "d14", "name": "Derrick Moss", "num": "3", "pts": 3, "reb": 3, "ast": 4, "stl": 1, "blk": 0, "to": 2, "fgm": 1, "fga": 2, "tpm": 0, "tpa": 0, "ftm": 1, "fta": 2 }] }, "W3-harborhawks-bricklayers": { "week": 3, "date": "Thu, Nov 5, 2026", "home": "Harbor Hawks", "homeId": "harborhawks", "homeScore": 77, "away": "Bricklayers", "awayId": "bricklayers", "awayScore": 71, "homePlayers": [{ "pid": "d1", "name": "Marcus Ellery", "num": "32", "pts": 21, "reb": 4, "ast": 3, "stl": 0, "blk": 0, "to": 0, "fgm": 8, "fga": 12, "tpm": 2, "tpa": 4, "ftm": 3, "fta": 4 }, { "pid": "d2", "name": "Devin Okafor", "num": "24", "pts": 26, "reb": 3, "ast": 1, "stl": 0, "blk": 0, "to": 1, "fgm": 10, "fga": 17, "tpm": 4, "tpa": 7, "ftm": 2, "fta": 2 }, { "pid": "d3", "name": "Theo Brandt", "num": "4", "pts": 4, "reb": 2, "ast": 4, "stl": 0, "blk": 2, "to": 4, "fgm": 2, "fga": 5, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 2 }, { "pid": "d4", "name": "Luis Carranza", "num": "3", "pts": 15, "reb": 8, "ast": 0, "stl": 1, "blk": 0, "to": 1, "fgm": 7, "fga": 12, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d5", "name": "Andre Whitlock", "num": "13", "pts": 5, "reb": 4, "ast": 1, "stl": 1, "blk": 0, "to": 5, "fgm": 1, "fga": 3, "tpm": 1, "tpa": 2, "ftm": 2, "fta": 2 }, { "pid": "d6", "name": "Caleb Norwood", "num": "1", "pts": 2, "reb": 1, "ast": 5, "stl": 3, "blk": 0, "to": 0, "fgm": 1, "fga": 4, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d8", "name": "Jonah Reyes-Hill", "num": "15", "pts": 4, "reb": 5, "ast": 3, "stl": 2, "blk": 0, "to": 1, "fgm": 2, "fga": 3, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d25", "name": "Greg Tolland", "num": "34", "pts": 19, "reb": 1, "ast": 2, "stl": 1, "blk": 0, "to": 0, "fgm": 8, "fga": 13, "tpm": 2, "tpa": 3, "ftm": 1, "fta": 2 }, { "pid": "d26", "name": "Pete Kowalcek", "num": "24", "pts": 14, "reb": 3, "ast": 0, "stl": 1, "blk": 1, "to": 2, "fgm": 7, "fga": 13, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d27", "name": "Darnell Quist", "num": "22", "pts": 9, "reb": 3, "ast": 4, "stl": 0, "blk": 0, "to": 0, "fgm": 3, "fga": 6, "tpm": 1, "tpa": 2, "ftm": 2, "fta": 4 }, { "pid": "d28", "name": "Mateo Lunden", "num": "32", "pts": 9, "reb": 4, "ast": 2, "stl": 1, "blk": 0, "to": 2, "fgm": 3, "fga": 7, "tpm": 1, "tpa": 1, "ftm": 2, "fta": 2 }, { "pid": "d29", "name": "Ryan Osgoode", "num": "3", "pts": 6, "reb": 2, "ast": 2, "stl": 1, "blk": 0, "to": 6, "fgm": 2, "fga": 5, "tpm": 0, "tpa": 2, "ftm": 2, "fta": 2 }, { "pid": "d30", "name": "Corey Banfield", "num": "44", "pts": 4, "reb": 3, "ast": 2, "stl": 0, "blk": 0, "to": 0, "fgm": 2, "fga": 5, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d31", "name": "Hugh Delacourt", "num": "42", "pts": 6, "reb": 10, "ast": 1, "stl": 0, "blk": 0, "to": 1, "fgm": 2, "fga": 3, "tpm": 1, "tpa": 1, "ftm": 1, "fta": 2 }, { "pid": "d32", "name": "Vince Amaro", "num": "30", "pts": 4, "reb": 0, "ast": 2, "stl": 1, "blk": 0, "to": 0, "fgm": 2, "fga": 5, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }] }, "W3-nightshift-uptownfive": { "week": 3, "date": "Thu, Nov 5, 2026", "home": "Night Shift", "homeId": "nightshift", "homeScore": 79, "away": "Uptown Five", "awayId": "uptownfive", "awayScore": 74, "homePlayers": [{ "pid": "d17", "name": "Malik Ferrow", "num": "7", "pts": 20, "reb": 3, "ast": 0, "stl": 1, "blk": 0, "to": 2, "fgm": 8, "fga": 18, "tpm": 2, "tpa": 5, "ftm": 2, "fta": 4 }, { "pid": "d18", "name": "Chris Dunleaver", "num": "21", "pts": 18, "reb": 8, "ast": 1, "stl": 0, "blk": 0, "to": 1, "fgm": 7, "fga": 13, "tpm": 2, "tpa": 7, "ftm": 2, "fta": 2 }, { "pid": "d19", "name": "Tomas Varga", "num": "42", "pts": 10, "reb": 3, "ast": 5, "stl": 0, "blk": 0, "to": 3, "fgm": 5, "fga": 8, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d20", "name": "Jaylen Prescott", "num": "24", "pts": 6, "reb": 11, "ast": 3, "stl": 0, "blk": 0, "to": 1, "fgm": 3, "fga": 6, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d21", "name": "Eli Marchetti", "num": "1", "pts": 10, "reb": 2, "ast": 2, "stl": 1, "blk": 0, "to": 2, "fgm": 5, "fga": 7, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d22", "name": "Dante Holloway", "num": "12", "pts": 5, "reb": 3, "ast": 0, "stl": 0, "blk": 0, "to": 0, "fgm": 2, "fga": 4, "tpm": 1, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d23", "name": "Will Ashby", "num": "13", "pts": 0, "reb": 4, "ast": 1, "stl": 2, "blk": 0, "to": 2, "fgm": 0, "fga": 3, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d24", "name": "Omar Siddell", "num": "22", "pts": 10, "reb": 3, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 3, "fga": 4, "tpm": 0, "tpa": 1, "ftm": 4, "fta": 4 }], "awayPlayers": [{ "pid": "d33", "name": "Quentin Shaw-Reed", "num": "44", "pts": 22, "reb": 2, "ast": 7, "stl": 1, "blk": 1, "to": 2, "fgm": 7, "fga": 13, "tpm": 2, "tpa": 4, "ftm": 6, "fta": 6 }, { "pid": "d34", "name": "Adrian Pell", "num": "34", "pts": 13, "reb": 4, "ast": 0, "stl": 0, "blk": 0, "to": 0, "fgm": 5, "fga": 12, "tpm": 1, "tpa": 3, "ftm": 2, "fta": 2 }, { "pid": "d35", "name": "Julian Mercado", "num": "11", "pts": 16, "reb": 5, "ast": 3, "stl": 0, "blk": 0, "to": 2, "fgm": 7, "fga": 12, "tpm": 2, "tpa": 4, "ftm": 0, "fta": 0 }, { "pid": "d36", "name": "Tyrese Colby", "num": "12", "pts": 11, "reb": 3, "ast": 1, "stl": 2, "blk": 1, "to": 0, "fgm": 4, "fga": 10, "tpm": 3, "tpa": 8, "ftm": 0, "fta": 2 }, { "pid": "d37", "name": "Finn Gallant", "num": "25", "pts": 3, "reb": 2, "ast": 1, "stl": 1, "blk": 0, "to": 3, "fgm": 1, "fga": 6, "tpm": 0, "tpa": 2, "ftm": 1, "fta": 2 }, { "pid": "d38", "name": "Desmond Ayers", "num": "21", "pts": 3, "reb": 2, "ast": 1, "stl": 0, "blk": 1, "to": 0, "fgm": 1, "fga": 4, "tpm": 0, "tpa": 1, "ftm": 1, "fta": 2 }, { "pid": "d39", "name": "Kyle Renner", "num": "50", "pts": 4, "reb": 8, "ast": 1, "stl": 1, "blk": 1, "to": 2, "fgm": 1, "fga": 2, "tpm": 0, "tpa": 1, "ftm": 2, "fta": 2 }, { "pid": "d40", "name": "Bashir Nolan", "num": "7", "pts": 2, "reb": 4, "ast": 2, "stl": 0, "blk": 0, "to": 0, "fgm": 1, "fga": 5, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }] }, "W3-backdoorcuts-ironworks": { "week": 3, "date": "Thu, Nov 5, 2026", "home": "Backdoor Cuts", "homeId": "backdoorcuts", "homeScore": 83, "away": "Ironworks", "awayId": "ironworks", "awayScore": 56, "homePlayers": [{ "pid": "d41", "name": "Leon Ackerby", "num": "5", "pts": 34, "reb": 3, "ast": 1, "stl": 2, "blk": 0, "to": 2, "fgm": 14, "fga": 23, "tpm": 3, "tpa": 5, "ftm": 3, "fta": 4 }, { "pid": "d42", "name": "Mitch Farrow", "num": "22", "pts": 11, "reb": 8, "ast": 1, "stl": 0, "blk": 0, "to": 0, "fgm": 5, "fga": 10, "tpm": 1, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d43", "name": "Xavier Stroud", "num": "8", "pts": 19, "reb": 1, "ast": 2, "stl": 0, "blk": 0, "to": 0, "fgm": 7, "fga": 9, "tpm": 2, "tpa": 2, "ftm": 3, "fta": 4 }, { "pid": "d44", "name": "Paul Denholm", "num": "25", "pts": 6, "reb": 8, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 3, "fga": 8, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d45", "name": "Emeka Lawson", "num": "42", "pts": 1, "reb": 3, "ast": 2, "stl": 0, "blk": 0, "to": 1, "fgm": 0, "fga": 3, "tpm": 0, "tpa": 0, "ftm": 1, "fta": 2 }, { "pid": "d46", "name": "Trevor Stang", "num": "0", "pts": 2, "reb": 4, "ast": 2, "stl": 1, "blk": 0, "to": 2, "fgm": 1, "fga": 3, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d47", "name": "Gabe Whitfield", "num": "15", "pts": 6, "reb": 8, "ast": 1, "stl": 0, "blk": 0, "to": 0, "fgm": 2, "fga": 4, "tpm": 0, "tpa": 0, "ftm": 2, "fta": 2 }, { "pid": "d48", "name": "Noel Castin", "num": "33", "pts": 4, "reb": 2, "ast": 3, "stl": 1, "blk": 0, "to": 0, "fgm": 1, "fga": 1, "tpm": 0, "tpa": 0, "ftm": 2, "fta": 2 }], "awayPlayers": [{ "pid": "d9", "name": "Terrence Vail", "num": "0", "pts": 14, "reb": 3, "ast": 2, "stl": 0, "blk": 2, "to": 0, "fgm": 6, "fga": 11, "tpm": 2, "tpa": 4, "ftm": 0, "fta": 2 }, { "pid": "d10", "name": "Owen Castellan", "num": "11", "pts": 11, "reb": 4, "ast": 0, "stl": 0, "blk": 1, "to": 3, "fgm": 3, "fga": 8, "tpm": 2, "tpa": 3, "ftm": 3, "fta": 4 }, { "pid": "d11", "name": "Kofi Adair", "num": "1", "pts": 6, "reb": 3, "ast": 6, "stl": 1, "blk": 0, "to": 4, "fgm": 2, "fga": 6, "tpm": 0, "tpa": 1, "ftm": 2, "fta": 2 }, { "pid": "d12", "name": "Nate Lindqvist", "num": "34", "pts": 6, "reb": 4, "ast": 2, "stl": 1, "blk": 1, "to": 1, "fgm": 3, "fga": 12, "tpm": 0, "tpa": 5, "ftm": 0, "fta": 0 }, { "pid": "d13", "name": "Rico Santillan", "num": "30", "pts": 8, "reb": 3, "ast": 0, "stl": 0, "blk": 0, "to": 0, "fgm": 3, "fga": 7, "tpm": 1, "tpa": 3, "ftm": 1, "fta": 2 }, { "pid": "d14", "name": "Derrick Moss", "num": "3", "pts": 8, "reb": 3, "ast": 1, "stl": 0, "blk": 1, "to": 1, "fgm": 3, "fga": 7, "tpm": 1, "tpa": 3, "ftm": 1, "fta": 2 }, { "pid": "d16", "name": "Isaiah Trent", "num": "20", "pts": 3, "reb": 6, "ast": 2, "stl": 0, "blk": 1, "to": 1, "fgm": 1, "fga": 5, "tpm": 1, "tpa": 5, "ftm": 0, "fta": 2 }] }, "W4-nightshift-harborhawks": { "week": 4, "date": "Thu, Nov 12, 2026", "home": "Night Shift", "homeId": "nightshift", "homeScore": 64, "away": "Harbor Hawks", "awayId": "harborhawks", "awayScore": 87, "homePlayers": [{ "pid": "d17", "name": "Malik Ferrow", "num": "7", "pts": 11, "reb": 1, "ast": 2, "stl": 0, "blk": 0, "to": 0, "fgm": 5, "fga": 14, "tpm": 1, "tpa": 6, "ftm": 0, "fta": 0 }, { "pid": "d18", "name": "Chris Dunleaver", "num": "21", "pts": 14, "reb": 4, "ast": 2, "stl": 0, "blk": 0, "to": 3, "fgm": 6, "fga": 11, "tpm": 1, "tpa": 4, "ftm": 1, "fta": 4 }, { "pid": "d19", "name": "Tomas Varga", "num": "42", "pts": 5, "reb": 2, "ast": 4, "stl": 1, "blk": 0, "to": 2, "fgm": 2, "fga": 8, "tpm": 0, "tpa": 4, "ftm": 1, "fta": 2 }, { "pid": "d20", "name": "Jaylen Prescott", "num": "24", "pts": 8, "reb": 6, "ast": 0, "stl": 0, "blk": 1, "to": 1, "fgm": 3, "fga": 5, "tpm": 1, "tpa": 1, "ftm": 1, "fta": 2 }, { "pid": "d21", "name": "Eli Marchetti", "num": "1", "pts": 13, "reb": 5, "ast": 3, "stl": 0, "blk": 0, "to": 2, "fgm": 6, "fga": 12, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d22", "name": "Dante Holloway", "num": "12", "pts": 7, "reb": 1, "ast": 1, "stl": 1, "blk": 0, "to": 1, "fgm": 3, "fga": 5, "tpm": 1, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d23", "name": "Will Ashby", "num": "13", "pts": 6, "reb": 8, "ast": 1, "stl": 1, "blk": 0, "to": 4, "fgm": 3, "fga": 5, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d1", "name": "Marcus Ellery", "num": "32", "pts": 27, "reb": 1, "ast": 4, "stl": 2, "blk": 0, "to": 2, "fgm": 11, "fga": 16, "tpm": 4, "tpa": 9, "ftm": 1, "fta": 2 }, { "pid": "d2", "name": "Devin Okafor", "num": "24", "pts": 11, "reb": 6, "ast": 1, "stl": 1, "blk": 1, "to": 1, "fgm": 4, "fga": 13, "tpm": 3, "tpa": 7, "ftm": 0, "fta": 0 }, { "pid": "d3", "name": "Theo Brandt", "num": "4", "pts": 17, "reb": 4, "ast": 5, "stl": 0, "blk": 0, "to": 0, "fgm": 7, "fga": 10, "tpm": 2, "tpa": 2, "ftm": 1, "fta": 2 }, { "pid": "d4", "name": "Luis Carranza", "num": "3", "pts": 8, "reb": 6, "ast": 2, "stl": 0, "blk": 0, "to": 1, "fgm": 3, "fga": 8, "tpm": 1, "tpa": 2, "ftm": 1, "fta": 2 }, { "pid": "d5", "name": "Andre Whitlock", "num": "13", "pts": 6, "reb": 3, "ast": 3, "stl": 0, "blk": 1, "to": 1, "fgm": 2, "fga": 6, "tpm": 2, "tpa": 4, "ftm": 0, "fta": 0 }, { "pid": "d6", "name": "Caleb Norwood", "num": "1", "pts": 0, "reb": 5, "ast": 3, "stl": 2, "blk": 0, "to": 1, "fgm": 0, "fga": 3, "tpm": 0, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d7", "name": "Sam Petrakis", "num": "30", "pts": 12, "reb": 10, "ast": 1, "stl": 1, "blk": 1, "to": 4, "fgm": 4, "fga": 8, "tpm": 2, "tpa": 4, "ftm": 2, "fta": 2 }, { "pid": "d8", "name": "Jonah Reyes-Hill", "num": "15", "pts": 6, "reb": 4, "ast": 4, "stl": 2, "blk": 0, "to": 2, "fgm": 2, "fga": 3, "tpm": 1, "tpa": 1, "ftm": 1, "fta": 2 }] }, "W4-bricklayers-ironworks": { "week": 4, "date": "Thu, Nov 12, 2026", "home": "Bricklayers", "homeId": "bricklayers", "homeScore": 59, "away": "Ironworks", "awayId": "ironworks", "awayScore": 83, "homePlayers": [{ "pid": "d25", "name": "Greg Tolland", "num": "34", "pts": 16, "reb": 2, "ast": 2, "stl": 1, "blk": 0, "to": 2, "fgm": 7, "fga": 19, "tpm": 2, "tpa": 7, "ftm": 0, "fta": 0 }, { "pid": "d26", "name": "Pete Kowalcek", "num": "24", "pts": 6, "reb": 7, "ast": 2, "stl": 2, "blk": 1, "to": 1, "fgm": 3, "fga": 11, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d27", "name": "Darnell Quist", "num": "22", "pts": 16, "reb": 4, "ast": 9, "stl": 0, "blk": 0, "to": 0, "fgm": 7, "fga": 13, "tpm": 2, "tpa": 4, "ftm": 0, "fta": 2 }, { "pid": "d28", "name": "Mateo Lunden", "num": "32", "pts": 8, "reb": 10, "ast": 1, "stl": 0, "blk": 0, "to": 4, "fgm": 4, "fga": 13, "tpm": 0, "tpa": 4, "ftm": 0, "fta": 0 }, { "pid": "d29", "name": "Ryan Osgoode", "num": "3", "pts": 7, "reb": 2, "ast": 3, "stl": 0, "blk": 0, "to": 4, "fgm": 3, "fga": 8, "tpm": 0, "tpa": 3, "ftm": 1, "fta": 2 }, { "pid": "d31", "name": "Hugh Delacourt", "num": "42", "pts": 4, "reb": 8, "ast": 0, "stl": 1, "blk": 1, "to": 2, "fgm": 2, "fga": 3, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d32", "name": "Vince Amaro", "num": "30", "pts": 2, "reb": 4, "ast": 1, "stl": 0, "blk": 0, "to": 1, "fgm": 1, "fga": 3, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d9", "name": "Terrence Vail", "num": "0", "pts": 32, "reb": 1, "ast": 4, "stl": 1, "blk": 0, "to": 3, "fgm": 14, "fga": 24, "tpm": 4, "tpa": 10, "ftm": 0, "fta": 0 }, { "pid": "d10", "name": "Owen Castellan", "num": "11", "pts": 7, "reb": 12, "ast": 1, "stl": 0, "blk": 0, "to": 0, "fgm": 2, "fga": 7, "tpm": 0, "tpa": 1, "ftm": 3, "fta": 4 }, { "pid": "d11", "name": "Kofi Adair", "num": "1", "pts": 7, "reb": 6, "ast": 1, "stl": 1, "blk": 0, "to": 2, "fgm": 3, "fga": 9, "tpm": 1, "tpa": 5, "ftm": 0, "fta": 0 }, { "pid": "d12", "name": "Nate Lindqvist", "num": "34", "pts": 12, "reb": 7, "ast": 0, "stl": 0, "blk": 2, "to": 3, "fgm": 4, "fga": 7, "tpm": 2, "tpa": 2, "ftm": 2, "fta": 2 }, { "pid": "d13", "name": "Rico Santillan", "num": "30", "pts": 15, "reb": 1, "ast": 2, "stl": 0, "blk": 0, "to": 1, "fgm": 6, "fga": 7, "tpm": 3, "tpa": 4, "ftm": 0, "fta": 0 }, { "pid": "d14", "name": "Derrick Moss", "num": "3", "pts": 5, "reb": 2, "ast": 5, "stl": 2, "blk": 0, "to": 2, "fgm": 2, "fga": 5, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d15", "name": "Ben Harrow", "num": "12", "pts": 2, "reb": 5, "ast": 0, "stl": 1, "blk": 1, "to": 2, "fgm": 0, "fga": 1, "tpm": 0, "tpa": 0, "ftm": 2, "fta": 2 }, { "pid": "d16", "name": "Isaiah Trent", "num": "20", "pts": 3, "reb": 4, "ast": 2, "stl": 2, "blk": 0, "to": 0, "fgm": 1, "fga": 4, "tpm": 1, "tpa": 4, "ftm": 0, "fta": 0 }] }, "W4-backdoorcuts-uptownfive": { "week": 4, "date": "Thu, Nov 12, 2026", "home": "Backdoor Cuts", "homeId": "backdoorcuts", "homeScore": 54, "away": "Uptown Five", "awayId": "uptownfive", "awayScore": 69, "homePlayers": [{ "pid": "d41", "name": "Leon Ackerby", "num": "5", "pts": 19, "reb": 4, "ast": 3, "stl": 1, "blk": 0, "to": 0, "fgm": 7, "fga": 12, "tpm": 0, "tpa": 1, "ftm": 5, "fta": 8 }, { "pid": "d42", "name": "Mitch Farrow", "num": "22", "pts": 4, "reb": 10, "ast": 2, "stl": 1, "blk": 0, "to": 1, "fgm": 2, "fga": 10, "tpm": 0, "tpa": 4, "ftm": 0, "fta": 0 }, { "pid": "d43", "name": "Xavier Stroud", "num": "8", "pts": 4, "reb": 3, "ast": 2, "stl": 0, "blk": 0, "to": 1, "fgm": 2, "fga": 8, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d44", "name": "Paul Denholm", "num": "25", "pts": 9, "reb": 6, "ast": 1, "stl": 0, "blk": 0, "to": 5, "fgm": 4, "fga": 10, "tpm": 0, "tpa": 1, "ftm": 1, "fta": 2 }, { "pid": "d45", "name": "Emeka Lawson", "num": "42", "pts": 8, "reb": 0, "ast": 0, "stl": 1, "blk": 0, "to": 2, "fgm": 3, "fga": 7, "tpm": 2, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d46", "name": "Trevor Stang", "num": "0", "pts": 5, "reb": 2, "ast": 1, "stl": 1, "blk": 0, "to": 3, "fgm": 2, "fga": 3, "tpm": 0, "tpa": 0, "ftm": 1, "fta": 2 }, { "pid": "d47", "name": "Gabe Whitfield", "num": "15", "pts": 5, "reb": 6, "ast": 0, "stl": 0, "blk": 0, "to": 2, "fgm": 2, "fga": 2, "tpm": 1, "tpa": 1, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d33", "name": "Quentin Shaw-Reed", "num": "44", "pts": 9, "reb": 2, "ast": 0, "stl": 2, "blk": 0, "to": 1, "fgm": 3, "fga": 12, "tpm": 0, "tpa": 1, "ftm": 3, "fta": 6 }, { "pid": "d34", "name": "Adrian Pell", "num": "34", "pts": 17, "reb": 4, "ast": 1, "stl": 1, "blk": 0, "to": 1, "fgm": 7, "fga": 12, "tpm": 3, "tpa": 5, "ftm": 0, "fta": 0 }, { "pid": "d35", "name": "Julian Mercado", "num": "11", "pts": 10, "reb": 3, "ast": 6, "stl": 1, "blk": 0, "to": 0, "fgm": 3, "fga": 6, "tpm": 1, "tpa": 1, "ftm": 3, "fta": 4 }, { "pid": "d36", "name": "Tyrese Colby", "num": "12", "pts": 13, "reb": 7, "ast": 0, "stl": 0, "blk": 1, "to": 1, "fgm": 3, "fga": 8, "tpm": 1, "tpa": 3, "ftm": 6, "fta": 8 }, { "pid": "d37", "name": "Finn Gallant", "num": "25", "pts": 7, "reb": 2, "ast": 3, "stl": 1, "blk": 0, "to": 1, "fgm": 3, "fga": 5, "tpm": 1, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d38", "name": "Desmond Ayers", "num": "21", "pts": 9, "reb": 3, "ast": 3, "stl": 2, "blk": 0, "to": 1, "fgm": 4, "fga": 8, "tpm": 0, "tpa": 0, "ftm": 1, "fta": 2 }, { "pid": "d39", "name": "Kyle Renner", "num": "50", "pts": 2, "reb": 9, "ast": 1, "stl": 0, "blk": 0, "to": 0, "fgm": 0, "fga": 6, "tpm": 0, "tpa": 3, "ftm": 2, "fta": 2 }, { "pid": "d40", "name": "Bashir Nolan", "num": "7", "pts": 2, "reb": 4, "ast": 1, "stl": 3, "blk": 0, "to": 1, "fgm": 1, "fga": 2, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }] }, "W5-harborhawks-ironworks": { "week": 5, "date": "Thu, Nov 19, 2026", "home": "Harbor Hawks", "homeId": "harborhawks", "homeScore": 75, "away": "Ironworks", "awayId": "ironworks", "awayScore": 80, "homePlayers": [{ "pid": "d1", "name": "Marcus Ellery", "num": "32", "pts": 32, "reb": 1, "ast": 1, "stl": 0, "blk": 0, "to": 2, "fgm": 12, "fga": 16, "tpm": 4, "tpa": 7, "ftm": 4, "fta": 4 }, { "pid": "d2", "name": "Devin Okafor", "num": "24", "pts": 5, "reb": 5, "ast": 1, "stl": 1, "blk": 0, "to": 2, "fgm": 1, "fga": 7, "tpm": 0, "tpa": 2, "ftm": 3, "fta": 4 }, { "pid": "d3", "name": "Theo Brandt", "num": "4", "pts": 9, "reb": 4, "ast": 5, "stl": 1, "blk": 0, "to": 0, "fgm": 3, "fga": 9, "tpm": 1, "tpa": 5, "ftm": 2, "fta": 4 }, { "pid": "d4", "name": "Luis Carranza", "num": "3", "pts": 11, "reb": 6, "ast": 1, "stl": 2, "blk": 0, "to": 0, "fgm": 5, "fga": 10, "tpm": 1, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d5", "name": "Andre Whitlock", "num": "13", "pts": 6, "reb": 1, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 2, "fga": 4, "tpm": 2, "tpa": 4, "ftm": 0, "fta": 2 }, { "pid": "d6", "name": "Caleb Norwood", "num": "1", "pts": 8, "reb": 2, "ast": 1, "stl": 1, "blk": 1, "to": 1, "fgm": 2, "fga": 5, "tpm": 2, "tpa": 5, "ftm": 2, "fta": 2 }, { "pid": "d7", "name": "Sam Petrakis", "num": "30", "pts": 2, "reb": 4, "ast": 1, "stl": 3, "blk": 1, "to": 1, "fgm": 0, "fga": 3, "tpm": 0, "tpa": 1, "ftm": 2, "fta": 2 }, { "pid": "d8", "name": "Jonah Reyes-Hill", "num": "15", "pts": 2, "reb": 2, "ast": 1, "stl": 0, "blk": 0, "to": 0, "fgm": 1, "fga": 3, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d9", "name": "Terrence Vail", "num": "0", "pts": 24, "reb": 2, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 10, "fga": 19, "tpm": 3, "tpa": 4, "ftm": 1, "fta": 2 }, { "pid": "d10", "name": "Owen Castellan", "num": "11", "pts": 17, "reb": 6, "ast": 0, "stl": 1, "blk": 1, "to": 1, "fgm": 7, "fga": 11, "tpm": 1, "tpa": 2, "ftm": 2, "fta": 2 }, { "pid": "d11", "name": "Kofi Adair", "num": "1", "pts": 10, "reb": 4, "ast": 7, "stl": 1, "blk": 0, "to": 4, "fgm": 4, "fga": 4, "tpm": 2, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d12", "name": "Nate Lindqvist", "num": "34", "pts": 11, "reb": 5, "ast": 2, "stl": 1, "blk": 0, "to": 1, "fgm": 4, "fga": 6, "tpm": 2, "tpa": 3, "ftm": 1, "fta": 2 }, { "pid": "d13", "name": "Rico Santillan", "num": "30", "pts": 7, "reb": 5, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 3, "fga": 5, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d14", "name": "Derrick Moss", "num": "3", "pts": 6, "reb": 4, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 2, "fga": 5, "tpm": 0, "tpa": 0, "ftm": 2, "fta": 2 }, { "pid": "d15", "name": "Ben Harrow", "num": "12", "pts": 5, "reb": 3, "ast": 1, "stl": 1, "blk": 0, "to": 1, "fgm": 2, "fga": 5, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 0 }] }, "W5-backdoorcuts-nightshift": { "week": 5, "date": "Thu, Nov 19, 2026", "home": "Backdoor Cuts", "homeId": "backdoorcuts", "homeScore": 71, "away": "Night Shift", "awayId": "nightshift", "awayScore": 89, "homePlayers": [{ "pid": "d41", "name": "Leon Ackerby", "num": "5", "pts": 22, "reb": 3, "ast": 3, "stl": 2, "blk": 0, "to": 2, "fgm": 10, "fga": 13, "tpm": 0, "tpa": 0, "ftm": 2, "fta": 4 }, { "pid": "d42", "name": "Mitch Farrow", "num": "22", "pts": 8, "reb": 5, "ast": 1, "stl": 0, "blk": 2, "to": 1, "fgm": 4, "fga": 9, "tpm": 0, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d43", "name": "Xavier Stroud", "num": "8", "pts": 3, "reb": 4, "ast": 4, "stl": 0, "blk": 0, "to": 2, "fgm": 0, "fga": 4, "tpm": 0, "tpa": 1, "ftm": 3, "fta": 4 }, { "pid": "d44", "name": "Paul Denholm", "num": "25", "pts": 15, "reb": 4, "ast": 0, "stl": 0, "blk": 0, "to": 2, "fgm": 6, "fga": 8, "tpm": 1, "tpa": 2, "ftm": 2, "fta": 2 }, { "pid": "d45", "name": "Emeka Lawson", "num": "42", "pts": 4, "reb": 3, "ast": 2, "stl": 1, "blk": 0, "to": 3, "fgm": 2, "fga": 7, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d46", "name": "Trevor Stang", "num": "0", "pts": 7, "reb": 0, "ast": 3, "stl": 0, "blk": 0, "to": 1, "fgm": 3, "fga": 6, "tpm": 1, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d47", "name": "Gabe Whitfield", "num": "15", "pts": 4, "reb": 0, "ast": 1, "stl": 2, "blk": 0, "to": 2, "fgm": 1, "fga": 5, "tpm": 1, "tpa": 4, "ftm": 1, "fta": 2 }, { "pid": "d48", "name": "Noel Castin", "num": "33", "pts": 8, "reb": 4, "ast": 1, "stl": 1, "blk": 0, "to": 3, "fgm": 3, "fga": 3, "tpm": 2, "tpa": 2, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d17", "name": "Malik Ferrow", "num": "7", "pts": 22, "reb": 2, "ast": 3, "stl": 2, "blk": 0, "to": 1, "fgm": 9, "fga": 14, "tpm": 4, "tpa": 7, "ftm": 0, "fta": 0 }, { "pid": "d18", "name": "Chris Dunleaver", "num": "21", "pts": 13, "reb": 3, "ast": 2, "stl": 2, "blk": 0, "to": 1, "fgm": 5, "fga": 7, "tpm": 2, "tpa": 2, "ftm": 1, "fta": 2 }, { "pid": "d19", "name": "Tomas Varga", "num": "42", "pts": 5, "reb": 3, "ast": 3, "stl": 0, "blk": 0, "to": 1, "fgm": 2, "fga": 7, "tpm": 0, "tpa": 3, "ftm": 1, "fta": 4 }, { "pid": "d20", "name": "Jaylen Prescott", "num": "24", "pts": 14, "reb": 6, "ast": 0, "stl": 2, "blk": 1, "to": 4, "fgm": 6, "fga": 9, "tpm": 2, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d21", "name": "Eli Marchetti", "num": "1", "pts": 5, "reb": 3, "ast": 5, "stl": 2, "blk": 0, "to": 0, "fgm": 2, "fga": 3, "tpm": 1, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d22", "name": "Dante Holloway", "num": "12", "pts": 13, "reb": 3, "ast": 1, "stl": 0, "blk": 0, "to": 1, "fgm": 6, "fga": 10, "tpm": 1, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d23", "name": "Will Ashby", "num": "13", "pts": 8, "reb": 4, "ast": 0, "stl": 2, "blk": 0, "to": 2, "fgm": 3, "fga": 5, "tpm": 0, "tpa": 0, "ftm": 2, "fta": 2 }, { "pid": "d24", "name": "Omar Siddell", "num": "22", "pts": 9, "reb": 2, "ast": 3, "stl": 3, "blk": 0, "to": 2, "fgm": 4, "fga": 5, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 2 }] }, "W5-bricklayers-uptownfive": { "week": 5, "date": "Thu, Nov 19, 2026", "home": "Bricklayers", "homeId": "bricklayers", "homeScore": 68, "away": "Uptown Five", "awayId": "uptownfive", "awayScore": 47, "homePlayers": [{ "pid": "d25", "name": "Greg Tolland", "num": "34", "pts": 28, "reb": 4, "ast": 1, "stl": 1, "blk": 0, "to": 0, "fgm": 12, "fga": 22, "tpm": 3, "tpa": 6, "ftm": 1, "fta": 2 }, { "pid": "d26", "name": "Pete Kowalcek", "num": "24", "pts": 10, "reb": 3, "ast": 1, "stl": 0, "blk": 0, "to": 2, "fgm": 4, "fga": 7, "tpm": 2, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d27", "name": "Darnell Quist", "num": "22", "pts": 10, "reb": 5, "ast": 5, "stl": 0, "blk": 0, "to": 0, "fgm": 3, "fga": 7, "tpm": 2, "tpa": 3, "ftm": 2, "fta": 2 }, { "pid": "d28", "name": "Mateo Lunden", "num": "32", "pts": 7, "reb": 7, "ast": 0, "stl": 1, "blk": 0, "to": 1, "fgm": 3, "fga": 9, "tpm": 0, "tpa": 3, "ftm": 1, "fta": 2 }, { "pid": "d29", "name": "Ryan Osgoode", "num": "3", "pts": 5, "reb": 3, "ast": 1, "stl": 1, "blk": 0, "to": 5, "fgm": 2, "fga": 4, "tpm": 1, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d30", "name": "Corey Banfield", "num": "44", "pts": 5, "reb": 3, "ast": 3, "stl": 0, "blk": 0, "to": 3, "fgm": 2, "fga": 4, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d31", "name": "Hugh Delacourt", "num": "42", "pts": 3, "reb": 6, "ast": 1, "stl": 1, "blk": 1, "to": 0, "fgm": 1, "fga": 2, "tpm": 0, "tpa": 0, "ftm": 1, "fta": 2 }, { "pid": "d32", "name": "Vince Amaro", "num": "30", "pts": 0, "reb": 3, "ast": 1, "stl": 3, "blk": 0, "to": 1, "fgm": 0, "fga": 3, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d33", "name": "Quentin Shaw-Reed", "num": "44", "pts": 7, "reb": 2, "ast": 2, "stl": 1, "blk": 0, "to": 5, "fgm": 2, "fga": 10, "tpm": 0, "tpa": 2, "ftm": 3, "fta": 4 }, { "pid": "d34", "name": "Adrian Pell", "num": "34", "pts": 17, "reb": 5, "ast": 0, "stl": 0, "blk": 1, "to": 4, "fgm": 7, "fga": 13, "tpm": 0, "tpa": 3, "ftm": 3, "fta": 6 }, { "pid": "d35", "name": "Julian Mercado", "num": "11", "pts": 7, "reb": 4, "ast": 6, "stl": 2, "blk": 0, "to": 1, "fgm": 2, "fga": 7, "tpm": 2, "tpa": 4, "ftm": 1, "fta": 2 }, { "pid": "d36", "name": "Tyrese Colby", "num": "12", "pts": 10, "reb": 9, "ast": 0, "stl": 1, "blk": 1, "to": 1, "fgm": 3, "fga": 6, "tpm": 0, "tpa": 1, "ftm": 4, "fta": 6 }, { "pid": "d37", "name": "Finn Gallant", "num": "25", "pts": 6, "reb": 3, "ast": 1, "stl": 3, "blk": 0, "to": 3, "fgm": 2, "fga": 10, "tpm": 1, "tpa": 7, "ftm": 1, "fta": 2 }, { "pid": "d39", "name": "Kyle Renner", "num": "50", "pts": 0, "reb": 6, "ast": 2, "stl": 0, "blk": 0, "to": 0, "fgm": 0, "fga": 2, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }] }, "WSF-harborhawks-backdoorcuts": { "week": "SF", "date": "Thu, Dec 3, 2026", "home": "Harbor Hawks", "homeId": "harborhawks", "homeScore": 70, "away": "Backdoor Cuts", "awayId": "backdoorcuts", "awayScore": 72, "homePlayers": [{ "pid": "d1", "name": "Marcus Ellery", "num": "32", "pts": 19, "reb": 3, "ast": 2, "stl": 1, "blk": 0, "to": 0, "fgm": 9, "fga": 13, "tpm": 1, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d2", "name": "Devin Okafor", "num": "24", "pts": 9, "reb": 10, "ast": 1, "stl": 0, "blk": 3, "to": 2, "fgm": 4, "fga": 15, "tpm": 0, "tpa": 6, "ftm": 1, "fta": 2 }, { "pid": "d3", "name": "Theo Brandt", "num": "4", "pts": 8, "reb": 5, "ast": 9, "stl": 0, "blk": 0, "to": 1, "fgm": 4, "fga": 7, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d4", "name": "Luis Carranza", "num": "3", "pts": 12, "reb": 8, "ast": 0, "stl": 0, "blk": 1, "to": 1, "fgm": 4, "fga": 15, "tpm": 1, "tpa": 6, "ftm": 3, "fta": 4 }, { "pid": "d5", "name": "Andre Whitlock", "num": "13", "pts": 9, "reb": 1, "ast": 1, "stl": 1, "blk": 0, "to": 2, "fgm": 4, "fga": 7, "tpm": 1, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d6", "name": "Caleb Norwood", "num": "1", "pts": 7, "reb": 4, "ast": 1, "stl": 0, "blk": 0, "to": 1, "fgm": 3, "fga": 7, "tpm": 1, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d7", "name": "Sam Petrakis", "num": "30", "pts": 2, "reb": 7, "ast": 1, "stl": 1, "blk": 0, "to": 1, "fgm": 1, "fga": 1, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d8", "name": "Jonah Reyes-Hill", "num": "15", "pts": 4, "reb": 1, "ast": 1, "stl": 1, "blk": 1, "to": 0, "fgm": 2, "fga": 4, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d41", "name": "Leon Ackerby", "num": "5", "pts": 17, "reb": 3, "ast": 3, "stl": 0, "blk": 0, "to": 3, "fgm": 7, "fga": 22, "tpm": 0, "tpa": 2, "ftm": 3, "fta": 4 }, { "pid": "d42", "name": "Mitch Farrow", "num": "22", "pts": 18, "reb": 6, "ast": 2, "stl": 1, "blk": 0, "to": 1, "fgm": 5, "fga": 13, "tpm": 4, "tpa": 7, "ftm": 4, "fta": 6 }, { "pid": "d43", "name": "Xavier Stroud", "num": "8", "pts": 12, "reb": 3, "ast": 1, "stl": 1, "blk": 1, "to": 0, "fgm": 5, "fga": 8, "tpm": 0, "tpa": 3, "ftm": 2, "fta": 2 }, { "pid": "d44", "name": "Paul Denholm", "num": "25", "pts": 14, "reb": 13, "ast": 2, "stl": 0, "blk": 1, "to": 1, "fgm": 6, "fga": 11, "tpm": 2, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d45", "name": "Emeka Lawson", "num": "42", "pts": 8, "reb": 4, "ast": 2, "stl": 1, "blk": 0, "to": 0, "fgm": 3, "fga": 7, "tpm": 1, "tpa": 1, "ftm": 1, "fta": 2 }, { "pid": "d47", "name": "Gabe Whitfield", "num": "15", "pts": 1, "reb": 7, "ast": 1, "stl": 0, "blk": 0, "to": 1, "fgm": 0, "fga": 2, "tpm": 0, "tpa": 2, "ftm": 1, "fta": 2 }, { "pid": "d48", "name": "Noel Castin", "num": "33", "pts": 2, "reb": 3, "ast": 2, "stl": 0, "blk": 1, "to": 0, "fgm": 1, "fga": 4, "tpm": 0, "tpa": 3, "ftm": 0, "fta": 0 }] }, "WSF-nightshift-ironworks": { "week": "SF", "date": "Thu, Dec 3, 2026", "home": "Night Shift", "homeId": "nightshift", "homeScore": 76, "away": "Ironworks", "awayId": "ironworks", "awayScore": 82, "homePlayers": [{ "pid": "d17", "name": "Malik Ferrow", "num": "7", "pts": 16, "reb": 0, "ast": 2, "stl": 1, "blk": 0, "to": 1, "fgm": 5, "fga": 11, "tpm": 2, "tpa": 6, "ftm": 4, "fta": 6 }, { "pid": "d18", "name": "Chris Dunleaver", "num": "21", "pts": 13, "reb": 5, "ast": 1, "stl": 2, "blk": 0, "to": 2, "fgm": 6, "fga": 11, "tpm": 1, "tpa": 4, "ftm": 0, "fta": 0 }, { "pid": "d19", "name": "Tomas Varga", "num": "42", "pts": 25, "reb": 3, "ast": 3, "stl": 0, "blk": 0, "to": 1, "fgm": 9, "fga": 11, "tpm": 2, "tpa": 3, "ftm": 5, "fta": 6 }, { "pid": "d20", "name": "Jaylen Prescott", "num": "24", "pts": 2, "reb": 5, "ast": 0, "stl": 0, "blk": 2, "to": 0, "fgm": 1, "fga": 6, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d21", "name": "Eli Marchetti", "num": "1", "pts": 6, "reb": 1, "ast": 3, "stl": 1, "blk": 0, "to": 1, "fgm": 3, "fga": 8, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d22", "name": "Dante Holloway", "num": "12", "pts": 7, "reb": 2, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 3, "fga": 4, "tpm": 0, "tpa": 0, "ftm": 1, "fta": 2 }, { "pid": "d23", "name": "Will Ashby", "num": "13", "pts": 4, "reb": 5, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 2, "fga": 3, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d24", "name": "Omar Siddell", "num": "22", "pts": 3, "reb": 2, "ast": 4, "stl": 1, "blk": 0, "to": 1, "fgm": 1, "fga": 4, "tpm": 0, "tpa": 1, "ftm": 1, "fta": 2 }], "awayPlayers": [{ "pid": "d9", "name": "Terrence Vail", "num": "0", "pts": 20, "reb": 3, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 7, "fga": 11, "tpm": 2, "tpa": 3, "ftm": 4, "fta": 6 }, { "pid": "d10", "name": "Owen Castellan", "num": "11", "pts": 28, "reb": 9, "ast": 1, "stl": 2, "blk": 1, "to": 2, "fgm": 13, "fga": 22, "tpm": 1, "tpa": 2, "ftm": 1, "fta": 2 }, { "pid": "d11", "name": "Kofi Adair", "num": "1", "pts": 20, "reb": 4, "ast": 4, "stl": 0, "blk": 0, "to": 0, "fgm": 8, "fga": 13, "tpm": 2, "tpa": 3, "ftm": 2, "fta": 2 }, { "pid": "d12", "name": "Nate Lindqvist", "num": "34", "pts": 7, "reb": 7, "ast": 0, "stl": 1, "blk": 2, "to": 1, "fgm": 2, "fga": 4, "tpm": 0, "tpa": 2, "ftm": 3, "fta": 4 }, { "pid": "d13", "name": "Rico Santillan", "num": "30", "pts": 0, "reb": 1, "ast": 5, "stl": 1, "blk": 0, "to": 5, "fgm": 0, "fga": 2, "tpm": 0, "tpa": 1, "ftm": 0, "fta": 0 }, { "pid": "d16", "name": "Isaiah Trent", "num": "20", "pts": 7, "reb": 3, "ast": 6, "stl": 0, "blk": 0, "to": 3, "fgm": 2, "fga": 2, "tpm": 1, "tpa": 1, "ftm": 2, "fta": 2 }] }, "WF-ironworks-backdoorcuts": { "week": "F", "date": "Thu, Dec 10, 2026", "home": "Ironworks", "homeId": "ironworks", "homeScore": 72, "away": "Backdoor Cuts", "awayId": "backdoorcuts", "awayScore": 73, "homePlayers": [{ "pid": "d9", "name": "Terrence Vail", "num": "0", "pts": 23, "reb": 2, "ast": 0, "stl": 1, "blk": 0, "to": 1, "fgm": 10, "fga": 14, "tpm": 1, "tpa": 2, "ftm": 2, "fta": 2 }, { "pid": "d10", "name": "Owen Castellan", "num": "11", "pts": 9, "reb": 6, "ast": 1, "stl": 1, "blk": 0, "to": 3, "fgm": 2, "fga": 11, "tpm": 1, "tpa": 2, "ftm": 4, "fta": 6 }, { "pid": "d11", "name": "Kofi Adair", "num": "1", "pts": 26, "reb": 2, "ast": 2, "stl": 0, "blk": 0, "to": 2, "fgm": 9, "fga": 13, "tpm": 5, "tpa": 6, "ftm": 3, "fta": 4 }, { "pid": "d12", "name": "Nate Lindqvist", "num": "34", "pts": 6, "reb": 2, "ast": 0, "stl": 0, "blk": 0, "to": 0, "fgm": 2, "fga": 6, "tpm": 2, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d13", "name": "Rico Santillan", "num": "30", "pts": 0, "reb": 3, "ast": 2, "stl": 0, "blk": 0, "to": 0, "fgm": 0, "fga": 2, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d14", "name": "Derrick Moss", "num": "3", "pts": 6, "reb": 2, "ast": 3, "stl": 1, "blk": 0, "to": 1, "fgm": 3, "fga": 6, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d15", "name": "Ben Harrow", "num": "12", "pts": 0, "reb": 10, "ast": 1, "stl": 1, "blk": 0, "to": 1, "fgm": 0, "fga": 2, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d16", "name": "Isaiah Trent", "num": "20", "pts": 2, "reb": 2, "ast": 5, "stl": 1, "blk": 0, "to": 1, "fgm": 1, "fga": 5, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }], "awayPlayers": [{ "pid": "d41", "name": "Leon Ackerby", "num": "5", "pts": 18, "reb": 3, "ast": 3, "stl": 1, "blk": 1, "to": 3, "fgm": 8, "fga": 10, "tpm": 0, "tpa": 0, "ftm": 2, "fta": 4 }, { "pid": "d42", "name": "Mitch Farrow", "num": "22", "pts": 11, "reb": 7, "ast": 0, "stl": 0, "blk": 1, "to": 2, "fgm": 4, "fga": 12, "tpm": 3, "tpa": 7, "ftm": 0, "fta": 0 }, { "pid": "d43", "name": "Xavier Stroud", "num": "8", "pts": 9, "reb": 2, "ast": 8, "stl": 1, "blk": 0, "to": 0, "fgm": 4, "fga": 10, "tpm": 1, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d44", "name": "Paul Denholm", "num": "25", "pts": 20, "reb": 7, "ast": 1, "stl": 0, "blk": 0, "to": 1, "fgm": 9, "fga": 13, "tpm": 2, "tpa": 3, "ftm": 0, "fta": 0 }, { "pid": "d45", "name": "Emeka Lawson", "num": "42", "pts": 9, "reb": 3, "ast": 3, "stl": 0, "blk": 0, "to": 0, "fgm": 4, "fga": 8, "tpm": 0, "tpa": 0, "ftm": 1, "fta": 2 }, { "pid": "d46", "name": "Trevor Stang", "num": "0", "pts": 0, "reb": 2, "ast": 3, "stl": 0, "blk": 0, "to": 1, "fgm": 0, "fga": 1, "tpm": 0, "tpa": 0, "ftm": 0, "fta": 0 }, { "pid": "d47", "name": "Gabe Whitfield", "num": "15", "pts": 4, "reb": 9, "ast": 0, "stl": 1, "blk": 1, "to": 1, "fgm": 2, "fga": 6, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }, { "pid": "d48", "name": "Noel Castin", "num": "33", "pts": 2, "reb": 2, "ast": 2, "stl": 3, "blk": 0, "to": 2, "fgm": 1, "fga": 4, "tpm": 0, "tpa": 2, "ftm": 0, "fta": 0 }] } }, "teams": { "harborhawks": "Harbor Hawks", "ironworks": "Ironworks", "nightshift": "Night Shift", "bricklayers": "Bricklayers", "uptownfive": "Uptown Five", "backdoorcuts": "Backdoor Cuts" }, "players": { "d1": { "name": "Marcus Ellery", "team": "harborhawks", "num": "32" }, "d2": { "name": "Devin Okafor", "team": "harborhawks", "num": "24" }, "d3": { "name": "Theo Brandt", "team": "harborhawks", "num": "4" }, "d4": { "name": "Luis Carranza", "team": "harborhawks", "num": "3" }, "d5": { "name": "Andre Whitlock", "team": "harborhawks", "num": "13" }, "d6": { "name": "Caleb Norwood", "team": "harborhawks", "num": "1" }, "d7": { "name": "Sam Petrakis", "team": "harborhawks", "num": "30" }, "d8": { "name": "Jonah Reyes-Hill", "team": "harborhawks", "num": "15" }, "d9": { "name": "Terrence Vail", "team": "ironworks", "num": "0" }, "d10": { "name": "Owen Castellan", "team": "ironworks", "num": "11" }, "d11": { "name": "Kofi Adair", "team": "ironworks", "num": "1" }, "d12": { "name": "Nate Lindqvist", "team": "ironworks", "num": "34" }, "d13": { "name": "Rico Santillan", "team": "ironworks", "num": "30" }, "d14": { "name": "Derrick Moss", "team": "ironworks", "num": "3" }, "d15": { "name": "Ben Harrow", "team": "ironworks", "num": "12" }, "d16": { "name": "Isaiah Trent", "team": "ironworks", "num": "20" }, "d17": { "name": "Malik Ferrow", "team": "nightshift", "num": "7" }, "d18": { "name": "Chris Dunleaver", "team": "nightshift", "num": "21" }, "d19": { "name": "Tomas Varga", "team": "nightshift", "num": "42" }, "d20": { "name": "Jaylen Prescott", "team": "nightshift", "num": "24" }, "d21": { "name": "Eli Marchetti", "team": "nightshift", "num": "1" }, "d22": { "name": "Dante Holloway", "team": "nightshift", "num": "12" }, "d23": { "name": "Will Ashby", "team": "nightshift", "num": "13" }, "d24": { "name": "Omar Siddell", "team": "nightshift", "num": "22" }, "d25": { "name": "Greg Tolland", "team": "bricklayers", "num": "34" }, "d26": { "name": "Pete Kowalcek", "team": "bricklayers", "num": "24" }, "d27": { "name": "Darnell Quist", "team": "bricklayers", "num": "22" }, "d28": { "name": "Mateo Lunden", "team": "bricklayers", "num": "32" }, "d29": { "name": "Ryan Osgoode", "team": "bricklayers", "num": "3" }, "d30": { "name": "Corey Banfield", "team": "bricklayers", "num": "44" }, "d31": { "name": "Hugh Delacourt", "team": "bricklayers", "num": "42" }, "d32": { "name": "Vince Amaro", "team": "bricklayers", "num": "30" }, "d33": { "name": "Quentin Shaw-Reed", "team": "uptownfive", "num": "44" }, "d34": { "name": "Adrian Pell", "team": "uptownfive", "num": "34" }, "d35": { "name": "Julian Mercado", "team": "uptownfive", "num": "11" }, "d36": { "name": "Tyrese Colby", "team": "uptownfive", "num": "12" }, "d37": { "name": "Finn Gallant", "team": "uptownfive", "num": "25" }, "d38": { "name": "Desmond Ayers", "team": "uptownfive", "num": "21" }, "d39": { "name": "Kyle Renner", "team": "uptownfive", "num": "50" }, "d40": { "name": "Bashir Nolan", "team": "uptownfive", "num": "7" }, "d41": { "name": "Leon Ackerby", "team": "backdoorcuts", "num": "5" }, "d42": { "name": "Mitch Farrow", "team": "backdoorcuts", "num": "22" }, "d43": { "name": "Xavier Stroud", "team": "backdoorcuts", "num": "8" }, "d44": { "name": "Paul Denholm", "team": "backdoorcuts", "num": "25" }, "d45": { "name": "Emeka Lawson", "team": "backdoorcuts", "num": "42" }, "d46": { "name": "Trevor Stang", "team": "backdoorcuts", "num": "0" }, "d47": { "name": "Gabe Whitfield", "team": "backdoorcuts", "num": "15" }, "d48": { "name": "Noel Castin", "team": "backdoorcuts", "num": "33" } } }, "practice": { "name": "Practice League", "weeks": { "1": "Week 1", "2": "Week 2", "F": "Championship" }, "games": { "W1-harborhawks-backdoorcuts": { "week": 1, "date": "Tue, Jan 5, 2027", "home": "Harbor Hawks", "away": "Backdoor Cuts", "final": false, "startsAt": 17991936e5 }, "W1-uptownfive-ironworks": { "week": 1, "date": "Tue, Jan 5, 2027", "home": "Uptown Five", "away": "Ironworks", "final": false, "startsAt": 17991972e5 }, "W1-nightshift-bricklayers": { "week": 1, "date": "Tue, Jan 5, 2027", "home": "Night Shift", "away": "Bricklayers", "final": false, "startsAt": 17992008e5 }, "W2-uptownfive-harborhawks": { "week": 2, "date": "Tue, Jan 12, 2027", "home": "Uptown Five", "away": "Harbor Hawks", "final": false, "startsAt": 17997984e5 }, "W2-backdoorcuts-bricklayers": { "week": 2, "date": "Tue, Jan 12, 2027", "home": "Backdoor Cuts", "away": "Bricklayers", "final": false, "startsAt": 1799802e6 }, "W2-nightshift-ironworks": { "week": 2, "date": "Wed, Jan 13, 2027", "home": "Night Shift", "away": "Ironworks", "final": false, "startsAt": 17998884e5 } }, "forfeitPoints": 0, "stats": {}, "teams": { "harborhawks": "Harbor Hawks", "ironworks": "Ironworks", "nightshift": "Night Shift", "bricklayers": "Bricklayers", "uptownfive": "Uptown Five", "backdoorcuts": "Backdoor Cuts" }, "players": { "d1": { "name": "Marcus Ellery", "team": "harborhawks", "num": "32" }, "d2": { "name": "Devin Okafor", "team": "harborhawks", "num": "24" }, "d3": { "name": "Theo Brandt", "team": "harborhawks", "num": "4" }, "d4": { "name": "Luis Carranza", "team": "harborhawks", "num": "3" }, "d5": { "name": "Andre Whitlock", "team": "harborhawks", "num": "13" }, "d6": { "name": "Caleb Norwood", "team": "harborhawks", "num": "1" }, "d7": { "name": "Sam Petrakis", "team": "harborhawks", "num": "30" }, "d8": { "name": "Jonah Reyes-Hill", "team": "harborhawks", "num": "15" }, "d9": { "name": "Terrence Vail", "team": "ironworks", "num": "0" }, "d10": { "name": "Owen Castellan", "team": "ironworks", "num": "11" }, "d11": { "name": "Kofi Adair", "team": "ironworks", "num": "1" }, "d12": { "name": "Nate Lindqvist", "team": "ironworks", "num": "34" }, "d13": { "name": "Rico Santillan", "team": "ironworks", "num": "30" }, "d14": { "name": "Derrick Moss", "team": "ironworks", "num": "3" }, "d15": { "name": "Ben Harrow", "team": "ironworks", "num": "12" }, "d16": { "name": "Isaiah Trent", "team": "ironworks", "num": "20" }, "d17": { "name": "Malik Ferrow", "team": "nightshift", "num": "7" }, "d18": { "name": "Chris Dunleaver", "team": "nightshift", "num": "21" }, "d19": { "name": "Tomas Varga", "team": "nightshift", "num": "42" }, "d20": { "name": "Jaylen Prescott", "team": "nightshift", "num": "24" }, "d21": { "name": "Eli Marchetti", "team": "nightshift", "num": "1" }, "d22": { "name": "Dante Holloway", "team": "nightshift", "num": "12" }, "d23": { "name": "Will Ashby", "team": "nightshift", "num": "13" }, "d24": { "name": "Omar Siddell", "team": "nightshift", "num": "22" }, "d25": { "name": "Greg Tolland", "team": "bricklayers", "num": "34" }, "d26": { "name": "Pete Kowalcek", "team": "bricklayers", "num": "24" }, "d27": { "name": "Darnell Quist", "team": "bricklayers", "num": "22" }, "d28": { "name": "Mateo Lunden", "team": "bricklayers", "num": "32" }, "d29": { "name": "Ryan Osgoode", "team": "bricklayers", "num": "3" }, "d30": { "name": "Corey Banfield", "team": "bricklayers", "num": "44" }, "d31": { "name": "Hugh Delacourt", "team": "bricklayers", "num": "42" }, "d32": { "name": "Vince Amaro", "team": "bricklayers", "num": "30" }, "d33": { "name": "Quentin Shaw-Reed", "team": "uptownfive", "num": "44" }, "d34": { "name": "Adrian Pell", "team": "uptownfive", "num": "34" }, "d35": { "name": "Julian Mercado", "team": "uptownfive", "num": "11" }, "d36": { "name": "Tyrese Colby", "team": "uptownfive", "num": "12" }, "d37": { "name": "Finn Gallant", "team": "uptownfive", "num": "25" }, "d38": { "name": "Desmond Ayers", "team": "uptownfive", "num": "21" }, "d39": { "name": "Kyle Renner", "team": "uptownfive", "num": "50" }, "d40": { "name": "Bashir Nolan", "team": "uptownfive", "num": "7" }, "d41": { "name": "Leon Ackerby", "team": "backdoorcuts", "num": "5" }, "d42": { "name": "Mitch Farrow", "team": "backdoorcuts", "num": "22" }, "d43": { "name": "Xavier Stroud", "team": "backdoorcuts", "num": "8" }, "d44": { "name": "Paul Denholm", "team": "backdoorcuts", "num": "25" }, "d45": { "name": "Emeka Lawson", "team": "backdoorcuts", "num": "42" }, "d46": { "name": "Trevor Stang", "team": "backdoorcuts", "num": "0" }, "d47": { "name": "Gabe Whitfield", "team": "backdoorcuts", "num": "15" }, "d48": { "name": "Noel Castin", "team": "backdoorcuts", "num": "33" } } } };

// src/approve.html
var approve_default = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Games to approve</title>
<style nonce="NONCE">
:root{color-scheme:light dark;--bg:#f5f6f8;--card:#fff;--ink:#171b22;--soft:#5a6472;--line:#d9dee6;--go:#1a6b43;--go-ink:#fff;--warn:#8a4b00;--warn-bg:#fff3df;--stop:#a32020;--stop-bg:#fdeaea;--note:#24517f;--note-bg:#e8f1fb}
@media(prefers-color-scheme:dark){:root{--bg:#12151a;--card:#1b2027;--ink:#eef1f5;--soft:#a3adba;--line:#323a45;--go:#3aa871;--go-ink:#08150e;--warn:#ffc06b;--warn-bg:#35280f;--stop:#ff9a9a;--stop-bg:#3a1b1b;--note:#a9cdf5;--note-bg:#182a3d}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:760px;margin:0 auto;padding:20px 16px 60px}h1{font-size:26px;margin:0 0 4px}h2{font-size:18px;margin:32px 0 10px}
p{margin:0}#sub{margin-bottom:14px}.soft{color:var(--soft);font-size:14px}.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:12px}
.score{font-size:20px;font-weight:700;margin:4px 0}.late{color:var(--stop);font-weight:700}
.note{border-radius:8px;padding:10px 12px;margin-top:10px;font-size:14px}.note b{display:block}.note ul{margin:4px 0 0;padding-left:18px}
.stop{background:var(--stop-bg);color:var(--stop)}.look{background:var(--warn-bg);color:var(--warn)}.info{background:var(--note-bg);color:var(--note)}
.row{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;align-items:center}.between{justify-content:space-between;margin-top:0;flex-wrap:nowrap}.between+.between,.person{margin-top:14px;padding-top:14px;border-top:1px solid var(--line)}.between button{flex:none}
button,select,input{font:inherit;min-height:44px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:0 16px}button{cursor:pointer;font-weight:600}
button.go{background:var(--go);border-color:var(--go);color:var(--go-ink)}button:disabled{opacity:.45;cursor:not-allowed}:focus-visible{outline:3px solid var(--note);outline-offset:2px}
details{margin-top:12px}summary{cursor:pointer;min-height:32px;font-size:14px}.wide{overflow-x:auto}table{border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums;width:100%;margin:6px 0 12px}
th,td{padding:5px 8px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}th:first-child,td:first-child{text-align:left}
a{color:var(--note)}
#msg{position:sticky;top:0;z-index:1}#msg:not(:empty){background:var(--stop-bg);color:var(--stop);padding:12px;border-radius:10px;margin:10px 0}
input.link{width:100%;font-size:13px}label{font-size:14px;color:var(--soft);display:grid;gap:4px;flex:1 1 180px}
</style>
</head>
<body>
<main>
  <h1 id="title">Games to approve</h1>
  <p class="soft" id="sub">Loading\u2026</p>
  <p class="soft"><a href="/approve/setups">League setup forms</a></p>
  <div id="msg" role="alert"></div>
  <section id="waiting"></section>
  <section id="missing"></section>
  <section id="decided"></section>
  <section id="links"></section>
</main>
<script nonce="NONCE">
'use strict';
const $ = id => document.getElementById(id);
// Text is always added as text, never as code, because names come from scorers' phones.
function el(tag, props, ...kids) { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(k => k != null)); return n; }
const day = ms => new Date(ms).toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
function ago(ms) { const m = Math.max(0, Math.floor(ms / 60000)); return m < 1 ? 'just now' : m < 60 ? m + ' min' : m < 2880 ? Math.floor(m / 60) + ' hr' : Math.floor(m / 1440) + ' days'; }
const result = b => b.forfeit ? (b.forfeit === 'home' ? b.away + ' beat ' + b.home : b.home + ' beat ' + b.away) + ' by forfeit' : b.home + ' ' + b.homeScore + ', ' + b.away + ' ' + b.awayScore;
let newLink = null;

async function call(path, body) {
  const res = await fetch('/approve/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  // After a day or so the sign-in runs out and Cloudflare answers with its sign-in page instead.
  if (!(res.headers.get('Content-Type') || '').includes('json')) throw new Error('Your sign-in ran out. Reload this page.');
  const data = await res.json(); if (!res.ok) throw new Error(data.error); return data;
}
async function act(path, body) {
  document.querySelectorAll('button').forEach(b => { b.disabled = true; }); $('msg').textContent = '';
  let data = null;
  try { data = await call(path, body); } catch (e) { $('msg').textContent = e.message; }
  await load(); return data;
}
// Buttons that need a second tap.
function twice(button, ask, run) { let armed = false; button.onclick = () => { if (armed) return run(); armed = true; button.textContent = ask; }; return button; }
const note = (kind, title, items) => items && items.length ? el('div', { className: 'note ' + kind }, el('b', { textContent: title }), el('ul', {}, ...items.map(t => el('li', { textContent: t })))) : null;

function table(name, list) {
  const cols = [['PTS', p => p.pts], ['REB', p => p.reb], ['AST', p => p.ast], ['STL', p => p.stl], ['BLK', p => p.blk], ['TO', p => p.to], ['FG', p => p.fgm + '/' + p.fga], ['3P', p => p.tpm + '/' + p.tpa], ['FT', p => p.ftm + '/' + p.fta]];
  return el('div', { className: 'wide' }, el('table', {}, el('thead', {}, el('tr', {}, el('th', { textContent: name }), ...cols.map(c => el('th', { textContent: c[0] })))),
    el('tbody', {}, ...list.map(p => el('tr', {}, el('td', { textContent: '#' + p.num + ' ' + p.name }), ...cols.map(c => el('td', { textContent: c[1](p) })))))));
}
function card(g, now) {
  const wait = now - g.sentAt, blocked = g.stop.length > 0, flagged = g.look.length > 0;
  const go = el('button', { className: 'go', textContent: 'Approve', disabled: blocked || g.needsName });
  const who = g.needsName && !blocked ? el('input', { maxLength: 60, autocomplete: 'off', placeholder: 'Name and role' }) : null;
  if (who) who.oninput = () => { go.disabled = who.value.trim().length < 2; };
  const approve = () => act('decide', { id: g.id, action: 'approve', confirmedBy: who ? who.value : undefined });
  if (flagged && !blocked) twice(go, 'Tap again to approve anyway', approve); else go.onclick = approve;
  return el('article', { className: 'card' },
    el('p', { className: 'soft', textContent: g.league + ' \xB7 ' + g.week }),
    el('p', { className: 'score', textContent: result(g.box) }),
    el('p', { className: 'soft' }, 'Sent by ' + g.scorer + ' \xB7 ', el('span', { className: wait > 864e5 ? 'late' : '', textContent: ago(wait) === 'just now' ? 'just now' : 'waiting ' + ago(wait) })),
    note('stop', 'Can\\'t be approved yet', g.stop), note('look', 'Needs a look', g.look),
    g.changes ? note('info', 'Changes what is on the Hub', g.changes.length ? g.changes : ['Nothing. It matches the Hub.']) : null, note('info', 'Good to know', g.info),
    who && el('div', { className: 'row' }, el('label', {}, 'Who at the league confirmed the official score?', who)),
    g.box.forfeit ? null : el('details', {}, el('summary', { textContent: 'Box score' }), table(g.box.home, g.box.homePlayers), table(g.box.away, g.box.awayPlayers)),
    el('div', { className: 'row' }, go, twice(el('button', { textContent: 'Dismiss' }), 'Tap again to dismiss', () => act('decide', { id: g.id, action: 'dismiss' }))));
}
function links(d) {
  const league = el('select', {}, ...d.leagues.map(l => el('option', { value: l.id, textContent: l.name }))), scorer = el('input', { maxLength: 40, placeholder: 'First and last name', autocomplete: 'off' });
  const add = el('button', { textContent: 'Make link' });
  add.onclick = async () => { const name = scorer.value, r = await act('add-link', { league: league.value, scorer: name }); if (r) { newLink = { name, url: r.url }; await load(); } };
  let made = null;
  if (newLink) {
    const box = el('input', { className: 'link', readOnly: true, value: newLink.url, ariaLabel: 'New scorer link' }), copy = el('button', { textContent: 'Copy link' });
    copy.onclick = () => { box.select(); navigator.clipboard.writeText(box.value).then(() => { copy.textContent = 'Copied'; }, () => {}); };
    made = el('div', { className: 'note info' }, el('b', { textContent: 'Link for ' + newLink.name + '. Copy it now, it is only shown once.' }), box, el('div', { className: 'row' }, copy));
  }
  return [el('h2', { textContent: 'Scorer links' }), el('div', { className: 'card' },
    el('div', { className: 'row' }, el('label', {}, 'League', league), el('label', {}, 'Scorer', scorer), add), made,
    ...d.links.map(l => el('div', { className: 'row between person' }, el('span', { textContent: l.scorer + ' \xB7 ' + l.league }), twice(el('button', { textContent: 'Switch off' }), 'Tap again to switch off', () => act('remove-link', { id: l.id })))))];
}
async function load() {
  let d; try { d = await call('list'); } catch (e) { $('msg').textContent = e.message; document.querySelectorAll('button').forEach(b => { b.disabled = false; }); return; }
  const n = d.waiting.length;
  $('title').textContent = n ? n + (n === 1 ? ' game' : ' games') + ' to approve' : 'All caught up';
  $('sub').textContent = n ? 'Longest wait first.' : 'New games show up here when scorers send them.';
  $('waiting').replaceChildren(...d.waiting.map(g => card(g, d.now)));
  $('missing').replaceChildren(...(d.missing.length ? [el('h2', { textContent: 'Played but not received' }), el('div', { className: 'card' }, ...d.missing.map(m => el('p', { textContent: m.home + ' vs ' + m.away + ' \xB7 ' + m.week + ' \xB7 ' + m.league + ' \xB7 ' + day(m.startsAt) })))] : []));
  $('decided').replaceChildren(...(d.decided.length ? [el('h2', { textContent: 'Recently decided' }), el('div', { className: 'card' }, ...d.decided.map(g => el('div', { className: 'row between' },
    el('span', {}, el('span', { textContent: result(g.box) }), el('br'), el('span', { className: 'soft', textContent: (g.status === 'live' ? 'On the Hub' : 'Dismissed') + ' \xB7 ' + g.week + ' \xB7 ' + g.league })),
    twice(el('button', { textContent: 'Undo' }), 'Tap again to undo', () => act('decide', { id: g.id, action: 'undo' })))))] : []));
  $('links').replaceChildren(...links(d));
}
load();
document.addEventListener('visibilitychange', () => { if (!document.hidden && !newLink && !(document.activeElement && document.activeElement.tagName === 'INPUT')) load(); });
<\/script>
</body>
</html>
`;

// src/checks.js
var import_names = __toESM(require_names());
var STATS = ["pts", "reb", "ast", "stl", "blk", "to", "fgm", "fga", "tpm", "tpa", "ftm", "fta"];
var isCount = (n) => Number.isInteger(n) && n >= 0 && n <= 300;
var cleanText = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f<>&"`\\]/g, "").trim().slice(0, max);
function readGame(raw) {
  if (!raw || typeof raw !== "object") return null;
  const idOk = (v) => typeof v === "string" && /^[A-Za-z0-9-]{1,100}$/.test(v);
  const weekOk = isCount(raw.week) || typeof raw.week === "string" && /^[A-Za-z0-9]{1,8}$/.test(raw.week);
  if (!weekOk || !idOk(raw.gameId) || !idOk(raw.homeId) || !idOk(raw.awayId)) return null;
  if (!isCount(raw.homeScore) || !isCount(raw.awayScore)) return null;
  const side = (list2) => {
    if (!Array.isArray(list2) || list2.length > 40) return null;
    const out = list2.map((p) => {
      if (!p || !idOk(p.pid) || !STATS.every((s) => isCount(p[s]))) return null;
      const row = { pid: p.pid, name: cleanText(p.name, 60) || "Unknown", num: cleanText(p.num, 3) || "\u2014" };
      STATS.forEach((s) => {
        row[s] = p[s];
      });
      if (p.isNew === true) row.isNew = true;
      return row;
    });
    return out.includes(null) ? null : out;
  };
  const base = { gameId: raw.gameId, week: raw.week, homeId: raw.homeId, awayId: raw.awayId };
  if (raw.forfeit === "home" || raw.forfeit === "away") return { ...base, forfeit: raw.forfeit, homeScore: 0, awayScore: 0, homePlayers: [], awayPlayers: [] };
  const homePlayers = side(raw.homePlayers), awayPlayers = side(raw.awayPlayers), confirmedBy = cleanText(raw.confirmedBy, 60);
  if (!homePlayers || !awayPlayers) return null;
  return { ...base, homeScore: raw.homeScore, awayScore: raw.awayScore, homePlayers, awayPlayers, ...confirmedBy ? { confirmedBy } : {} };
}
var keyOf = (week, h, a) => "W" + week + "-" + h + "-" + a;
function matchSchedule(league, g) {
  const key = keyOf(g.week, g.homeId, g.awayId), flipped = keyOf(g.week, g.awayId, g.homeId);
  if (league.games[key] || !league.games[flipped]) return { key, game: g, swapped: false };
  return {
    key: flipped,
    swapped: true,
    game: {
      ...g,
      homeId: g.awayId,
      awayId: g.homeId,
      homeScore: g.awayScore,
      awayScore: g.homeScore,
      homePlayers: g.awayPlayers,
      awayPlayers: g.homePlayers,
      ...g.forfeit ? { forfeit: g.forfeit === "home" ? "away" : "home" } : {}
    }
  };
}
var total = (list2) => list2.reduce((n, p) => n + p.pts, 0);
function finalScore(league, g) {
  const won = league.forfeitPoints || 0;
  return g.forfeit ? { homeScore: g.forfeit === "home" ? 0 : won, awayScore: g.forfeit === "away" ? 0 : won } : { homeScore: g.homeScore, awayScore: g.awayScore };
}
function checkGame(league, key, g, { now = 0, other = false, newBefore = {} } = {}) {
  const stop = [], look = [], info = [], slot = league.games[key];
  if (slot && now && slot.startsAt && slot.startsAt > now) look.push("This game is not scheduled until " + slot.date + ".");
  if (other) look.push("This game is already final on the Hub, from another phone. Approving replaces it.");
  else if (slot && slot.final) look.push("This game was already final on the Hub. Approving replaces it.");
  const home = league.teams[g.homeId], away = league.teams[g.awayId];
  if (!slot) stop.push("This game is not on the schedule.");
  if (g.forfeit) {
    look.push((g.forfeit === "home" ? home : away) + " forfeited. Check with the league before approving.");
    return { stop, look, info, needsName: false };
  }
  if (g.homeScore === g.awayScore) stop.push("The final score is a tie.");
  const seen = {};
  [[g.homePlayers, g.homeId], [g.awayPlayers, g.awayId]].forEach(([list2, team]) => list2.forEach((p, i) => {
    list2.slice(0, i).forEach((q) => {
      if (p.num !== "\u2014" && p.num === q.num) look.push(q.name + " and " + p.name + " both have #" + p.num + " for " + (league.teams[team] || team) + ".");
    });
    if (seen[p.pid]) stop.push(p.name + " is listed twice.");
    seen[p.pid] = true;
    if (p.pts !== 2 * p.fgm + p.tpm + p.ftm || p.fgm > p.fga || p.tpm > p.tpa || p.ftm > p.fta || p.tpm > p.fgm || p.tpa > p.fga)
      stop.push(p.name + ": points and shots do not add up.");
    const known = league.players[p.pid];
    const earlier = p.isNew && (known || newBefore[p.pid]);
    if (earlier) look.push(p.name + " #" + p.num + " was typed in and shares a record with " + earlier.name + " #" + earlier.num + ". Make sure they are the same person before approving.");
    if (!known) {
      info.push("New player: " + p.name + " #" + p.num + " (" + (league.teams[team] || team) + ").");
      const alike = Object.entries(league.players).filter(([, k]) => k.team === team && (0, import_names.likelySame)(k.name, p.name)).map(([, k]) => k.name).concat(list2.filter((q) => q !== p && !league.players[q.pid] && list2.indexOf(q) < i && (0, import_names.likelySame)(q.name, p.name)).map((q) => q.name));
      if (alike.length) look.push(p.name + " was added as a new player but may be " + alike.join(" or ") + ". Approving gives them separate stats.");
    } else if (known.team !== team) look.push(known.name + " is on another team's roster.");
  }));
  let differs = false;
  [[home, g.homePlayers, g.homeScore], [away, g.awayPlayers, g.awayScore]].forEach(([name, list2, score]) => {
    const box = total(list2);
    if (box !== score) differs = true;
    if (!list2.length) look.push((name || "One team") + " has no player stats.");
    else if (box !== score) look.push((name || "One team") + ": player points add up to " + box + ", final score says " + score + ".");
  });
  if (differs && g.confirmedBy) info.push("Official score confirmed by " + g.confirmedBy + ".");
  return { stop, look, info, needsName: differs && !g.confirmedBy };
}
function boxScore(league, key, g) {
  const slot = league.games[key], score = finalScore(league, g), bh = total(g.homePlayers), ba = total(g.awayPlayers);
  const rows = (list2) => list2.map(({ pid, name, num, isNew, ...stats }) => ({ pid, name: league.players[pid] ? league.players[pid].name : name, num, ...stats }));
  return {
    week: g.week,
    date: slot ? slot.date : "",
    home: league.teams[g.homeId] || g.homeId,
    homeId: g.homeId,
    homeScore: score.homeScore,
    away: league.teams[g.awayId] || g.awayId,
    awayId: g.awayId,
    awayScore: score.awayScore,
    ...g.forfeit ? { forfeit: g.forfeit } : bh !== g.homeScore || ba !== g.awayScore ? { needsReview: true, boxHome: bh, boxAway: ba } : {},
    homePlayers: rows(g.homePlayers),
    awayPlayers: rows(g.awayPlayers)
  };
}
function changes(before, after) {
  const out = [], label = { pts: "points", reb: "rebounds", ast: "assists", stl: "steals", blk: "blocks", to: "turnovers", fgm: "shots made", fga: "shots taken", tpm: "threes made", tpa: "threes taken", ftm: "free throws made", fta: "free throws taken" };
  const result = (g) => g.forfeit ? "forfeit by " + (g.forfeit === "home" ? g.home : g.away) : g.homeScore + "\u2013" + g.awayScore;
  if ((before.forfeit || after.forfeit) && before.forfeit !== after.forfeit) out.push("Result: " + result(before) + " to " + result(after));
  else if (before.homeScore !== after.homeScore || before.awayScore !== after.awayScore)
    out.push("Final score: " + before.homeScore + "\u2013" + before.awayScore + " to " + after.homeScore + "\u2013" + after.awayScore);
  const all = (g) => Object.fromEntries(g.homePlayers.concat(g.awayPlayers).map((p) => [p.pid, p]));
  const a = all(before), b = all(after);
  Object.values(b).forEach((p) => {
    if (!a[p.pid]) return out.push(p.name + ": added, " + p.pts + " points");
    const diff = STATS.filter((s) => (a[p.pid][s] || 0) !== p[s]).map((s) => label[s] + " " + (a[p.pid][s] || 0) + " to " + p[s]);
    if (diff.length) out.push(p.name + ": " + diff.join(", "));
  });
  Object.values(a).forEach((p) => {
    if (!b[p.pid]) out.push(p.name + ": removed");
  });
  return out;
}

// src/access.js
var cached = { url: "", at: 0, keys: [] };
var bytes = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
var json = (s) => JSON.parse(new TextDecoder().decode(bytes(s)));
async function signingKeys(url, fresh) {
  if (!fresh && cached.url === url && Date.now() - cached.at < 36e5) return cached.keys;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Access keys: " + res.status);
  cached = { url, at: Date.now(), keys: (await res.json()).keys };
  return cached.keys;
}
async function isOwner(request, env) {
  if (!env.ACCESS_TEAM || !env.ACCESS_AUD || !env.OWNER_EMAIL) return false;
  const parts = (request.headers.get("Cf-Access-Jwt-Assertion") || "").split(".");
  if (parts.length !== 3) return false;
  try {
    const head = json(parts[0]), claims = json(parts[1]), issuer = "https://" + env.ACCESS_TEAM + ".cloudflareaccess.com";
    if (head.alg !== "RS256" || claims.iss !== issuer) return false;
    const find = (keys) => keys.find((k) => k.kid === head.kid), url = issuer + "/cdn-cgi/access/certs";
    const jwk = find(await signingKeys(url)) || find(await signingKeys(url, true));
    if (!jwk) return false;
    const key = await crypto.subtle.importKey("jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const signed = new TextEncoder().encode(parts[0] + "." + parts[1]);
    if (!await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, bytes(parts[2]), signed)) return false;
    const now = Date.now() / 1e3;
    return claims.exp > now && (!claims.nbf || claims.nbf <= now + 60) && [].concat(claims.aud).includes(env.ACCESS_AUD) && String(claims.email || "").toLowerCase() === env.OWNER_EMAIL.toLowerCase();
  } catch (e) {
    console.error("Access check failed", e.message);
    return false;
  }
}

// src/setup.html
var setup_default = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>League setup</title>
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Barlow:wght@400;500;600;700&display=swap">
<style>
:root{color-scheme:light;--o:#ff5a1f;--k:#15110e;--g:#5f5751;--l:#d9d2ca;--p:#fff1ea}
*{box-sizing:border-box;min-width:0}
html,body{height:100%}
body{margin:0;background:#fff;color:var(--k);font:500 17px/1.45 Barlow,Arial,sans-serif;display:flex;flex-direction:column}
header{background:var(--o);padding:14px 20px 0}
header div{max-width:600px;margin:auto;display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-weight:600;padding-bottom:12px}
#bar{height:6px;background:var(--k);width:0;transition:width .25s;margin:0 -20px}
main{flex:1;overflow-y:auto;padding:28px 20px 40px}
form,.nav{max-width:600px;margin:auto}
h1{font:800 clamp(38px,9vw,50px)/1 'Barlow Condensed','Arial Narrow',sans-serif;margin:0 0 8px;outline:0}
.sub{color:var(--g);margin:0 0 24px;max-width:52ch}
label,legend{font-weight:700;padding:0}
.f{margin:0 0 22px;border:0;padding:0}
.f small,.hint{display:block;color:var(--g);font-size:15px;font-weight:500}
input[type=text],input[type=tel],input[type=email],input[type=date],input[type=time],textarea{display:block;width:100%;min-height:52px;margin-top:6px;padding:12px 14px;font:500 17px/1.3 Barlow,Arial,sans-serif;color:var(--k);background:#fff;border:2px solid var(--l);border-radius:10px}
textarea{min-height:120px;resize:vertical}
:focus-visible{outline:3px solid var(--k);outline-offset:2px}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.chips label{position:relative;font-weight:600}
.chips input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
.chips span{display:flex;align-items:center;justify-content:center;min-height:48px;min-width:52px;padding:8px 16px;border:2px solid var(--l);border-radius:10px}
.chips input:checked+span{background:var(--k);border-color:var(--k);color:#fff}
.chips input:focus-visible+span{outline:3px solid var(--o);outline-offset:2px}
.team{display:grid;grid-template-columns:minmax(0,1fr) 52px 44px;gap:8px;margin-bottom:8px;align-items:center}
.team input[type=text]{margin:0}
input[type=color]{width:52px;height:52px;padding:4px;border:2px solid var(--l);border-radius:10px;background:#fff;cursor:pointer}
.x{border:0;background:none;font:600 24px/1 Barlow;width:44px;height:44px;cursor:pointer;color:var(--g)}
.colors{display:flex;gap:20px;margin-top:8px}.colors label{display:flex;align-items:center;gap:10px;font-weight:600}
.btn{min-height:52px;padding:10px 22px;border-radius:10px;border:2px solid var(--k);background:#fff;color:var(--k);font:700 17px/1.2 Barlow,Arial,sans-serif;cursor:pointer}
.go{background:var(--k);color:#fff;flex:1}
.nav{display:flex;gap:10px}
footer{border-top:1px solid var(--l);background:#fff;padding:12px 20px max(12px,env(safe-area-inset-bottom,0px))}
.pick{display:grid;gap:10px;margin-bottom:22px;border:0;padding:0}
.pick label{position:relative;display:block}
.pick input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
.pick span{display:block;border:2px solid var(--l);border-radius:12px;padding:14px 16px;font-size:18px}
.pick span small{display:block;font-size:15px;font-weight:500;color:var(--g)}
.pick input:checked+span{border-color:var(--k);background:var(--p);box-shadow:inset 0 0 0 1px var(--k)}
.pick input:focus-visible+span{outline:3px solid var(--o);outline-offset:2px}
.drop{display:block;position:relative;border:2px dashed #8b827b;border-radius:12px;padding:20px 16px;text-align:center;background:var(--p);margin-bottom:12px}
.drop input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.drop:focus-within{outline:3px solid var(--k)}
.files{margin:0 0 12px;padding:0;list-style:none}.files li{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--l);overflow-wrap:anywhere}
.test{background:var(--k);color:#fff;text-align:center;font-size:15px;font-weight:600;padding:8px 16px;margin:0}
.files small{display:block;color:var(--g)}.files .bad{color:#b3210a}
.ok{display:grid;grid-template-columns:28px minmax(0,1fr);gap:12px;align-items:start;margin-bottom:18px;font-weight:600}
.ok input{width:28px;height:28px;margin:0;accent-color:var(--k)}
.err{color:#b3210a;font-weight:700;margin:0 0 16px}
dl{margin:0 0 20px;border-top:2px solid var(--k)}
dl div{display:grid;grid-template-columns:110px minmax(0,1fr) auto;gap:12px;padding:10px 0;border-bottom:1px solid var(--l);align-items:baseline}
dt{font-weight:700}dd{margin:0;overflow-wrap:anywhere;white-space:pre-line}
dl button{border:0;background:none;text-decoration:underline;font:600 16px Barlow,Arial;min-height:44px;cursor:pointer;color:var(--k)}
.big{font-size:19px}
@media(max-width:430px){dl div{grid-template-columns:minmax(0,1fr) auto;gap:0 12px}dd{grid-column:1/-1;grid-row:2}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style></head><body>
<header><div><span>League setup</span><span id="count"></span></div><div style="display:block;max-width:none;padding:0"><p id="bar" style="margin-block:0"></p></div></header>
<p class="test">Test version. Please use made-up details for now.</p>
<main id="main"><form id="form" novalidate></form></main>
<footer><div class="nav"><button type="button" class="btn" id="back">Back</button><button type="submit" form="form" class="btn go" id="next">Next</button></div></footer>
<script nonce="NONCE">{
const KEY='league-setup-1', $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const newId=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
const blank=()=>({id:newId(),step:0,done:false,sent:false,d:{format:'Halves',bonus:'7',dbl:'10',pf:'5',to:'4',c1:'#ff5a1f',c2:'#15110e',sched:'',teams:[{n:'',c:'#1d4ed8'},{n:'',c:'#b91c1c'},{n:'',c:'#15803d'},{n:'',c:'#a16207'}],files:{logo:[],sched:[],roster:[]}}});
let s=blank(), problem='';
const COL=['#1d4ed8','#b91c1c','#15803d','#a16207','#6d28d9','#0f766e','#be185d','#374151','#ea580c','#0ea5e9'];
const text=(id,l,o={})=>\`<div class="f"><label for="\${id}">\${l}</label>\${o.h?\`<small>\${o.h}</small>\`:''}<input id="\${id}" data-k="\${id}" type="\${o.t||'text'}" value="\${esc(s.d[id])}" \${o.a?\`autocomplete="\${o.a}"\`:''} \${o.p?\`placeholder="\${o.p}"\`:''}></div>\`;
const chips=(id,l,opts,h)=>\`<fieldset class="f"><legend>\${l}</legend>\${h?\`<small>\${h}</small>\`:''}<div class="chips">\${opts.map((o,i)=>\`<label><input type="radio" name="\${id}" id="\${id}\${i}" data-k="\${id}" value="\${o}" \${s.d[id]===o?'checked':''}><span>\${o}</span></label>\`).join('')}</div></fieldset>\`;
const many=(id,l,opts)=>\`<fieldset class="f"><legend>\${l}</legend><div class="chips">\${opts.map((o,i)=>\`<label><input type="checkbox" id="\${id}\${i}" data-m="\${id}" value="\${o}" \${(s.d[id]||[]).includes(o)?'checked':''}><span>\${o}</span></label>\`).join('')}</div></fieldset>\`;
const drop=(k,l)=>\`<label class="drop"><b>\${l}</b><small class="hint">A photo, a screenshot or a file all work</small><input type="file" id="file-\${k}" data-f="\${k}" multiple accept="image/*,.pdf,.csv,.xlsx,.xls,.doc,.docx,.txt"></label>\${s.d.files[k].length?\`<ul class="files">\${s.d.files[k].map(f=>\`<li><span>\${esc(f.name)}\${f.state==='ok'?'':\`<small class="\${f.state==='up'?'':'bad'}">\${f.state==='up'?'Adding\u2026':esc(f.state)}</small>\`}</span><button type="button" class="x" data-rmf="\${k},\${f.id}" aria-label="Remove \${esc(f.name)}">\xD7</button></li>\`).join('')}</ul>\`:''}\`;
const area=(id,l,p)=>\`<div class="f"><label for="\${id}">\${l}</label><textarea id="\${id}" data-k="\${id}" placeholder="\${p}">\${esc(s.d[id])}</textarea></div>\`;
const named=()=>s.d.teams.filter(t=>t.n.trim());
const need=(k,m)=>()=>(s.d[k]||'').trim()?'':m;
const steps=[
 {n:'League',h:'Tell us about your league',sub:'Eight short screens. You don\u2019t need your rosters or schedule to finish.',
  v:()=>text('league','League name')+text('season','Season',{p:'Spring 2027'})+text('gym','Gym or city'),ck:need('league','Please add your league name.'),
  r:()=>[s.d.league,s.d.season,s.d.gym]},
 {n:'You',h:'How do we reach you?',sub:'Only we see this. It never goes on your league page.',
  v:()=>text('name','Your name',{a:'name'})+text('phone','Mobile number',{t:'tel',a:'tel'})+text('email','Email',{t:'email',a:'email'}),
  ck:()=>!(s.d.name||'').trim()?'Please add your name.':(s.d.phone||'').replace(/\\D/g,'').length<10?'Please add a phone number with area code.':!/^\\S+@\\S+\\.\\S+$/.test((s.d.email||'').trim())?'Please check the email address.':'',
  r:()=>[s.d.name,s.d.phone,s.d.email]},
 {n:'Teams',h:'Which teams are playing?',sub:'Add the ones you know. Tap the square to pick a team\u2019s color.',
  v:()=>s.d.teams.map((t,i)=>\`<div class="team"><input type="text" id="team\${i}" data-t="\${i}" aria-label="Team \${i+1} name" placeholder="Team \${i+1}" value="\${esc(t.n)}"><input type="color" id="tc\${i}" data-tc="\${i}" aria-label="Team \${i+1} color" value="\${t.c}"><button type="button" class="x" data-rm="\${i}" aria-label="Remove team \${i+1}">\xD7</button></div>\`).join('')+(s.d.teams.length<10?'<button type="button" class="btn" data-add>Add a team</button>':'<p class="hint">Your plan covers up to 10 teams. Have more? Tell us and we\u2019ll talk it over.</p>'),
  ck:()=>{const a=named().map(t=>t.n.trim().toLowerCase());return new Set(a).size<a.length?'Two teams have the same name.':''},
  r:()=>[named().map(t=>t.n.trim()).join('\\n')||'We\u2019ll get these from you later']},
 {n:'Look',h:'What are your league colors?',sub:'We use these on your league page.',
  v:()=>\`<fieldset class="f"><legend>Colors</legend><div class="colors"><label><input type="color" id="c1" data-k="c1" value="\${s.d.c1}">Main</label><label><input type="color" id="c2" data-k="c2" value="\${s.d.c2}">Second</label></div></fieldset><p style="margin:0 0 8px;font-weight:700">Logos</p>\`+drop('logo','Add your league logo and any team logos')+'<p class="hint">No logos yet? Skip this and send them later.</p>',
  r:()=>['Colors picked',s.d.files.logo.length?'Logo files: '+s.d.files.logo.length:'Logos later']},
 {n:'Rules',h:'Do these rules look right?',sub:'We filled in common rules. Change what\u2019s different and tap Next.',
  v:()=>chips('format','You play',['Halves','Quarters'],'Team fouls go back to 0 after each one.')+chips('bonus','Bonus starts at team foul',['5','6','7','8'])+chips('dbl','Double bonus starts at team foul',['8','9','10','None'])+chips('pf','A player fouls out at',['5','6','No limit'])+chips('to','Timeouts per team, per game',['2','3','4','5','6']),
  ck:()=>s.d.dbl!=='None'&&+s.d.dbl<=+s.d.bonus?'Double bonus has to come after the bonus.':'',
  r:()=>[\`\${s.d.format}. Bonus at \${s.d.bonus}, \${s.d.dbl==='None'?'no double bonus':'double bonus at '+s.d.dbl}\`,s.d.pf==='No limit'?'No foul-out limit':\`Players foul out at \${s.d.pf}\`,\`\${s.d.to} timeouts\`]},
 {n:'Playoffs',h:'How do playoffs work?',sub:'Not decided? Pick Not sure and we\u2019ll sort it out together.',
  v:()=>chips('po','Teams that make the playoffs',['2','4','6','8','All','No playoffs','Not sure'])+\`<fieldset class="pick"><legend style="margin-bottom:8px">When teams finish with the same record, what decides it?</legend>\${[['Head to head','Only count games between the tied teams. Best record in those games ranks higher, then best point difference in them. Works for two, three or more teams.'],['Point difference','Count points for and against in every game.'],['Not sure','We\u2019ll help you pick.']].map(([v,h],i)=>\`<label><input type="radio" name="tie" id="tie\${i}" data-k="tie" value="\${v}" \${s.d.tie===v?'checked':''}><span><b>\${v}</b><small>\${h}</small></span></label>\`).join('')}</fieldset>\`,
  r:()=>[s.d.po?(isNaN(s.d.po)?s.d.po:s.d.po+' teams'):'Not sure',s.d.tie&&s.d.tie!=='Not sure'?'Tie: '+s.d.tie.toLowerCase():'Tiebreaker: not sure']},
 {n:'Schedule',h:'Do you have a schedule yet?',sub:'Any answer is fine.',
  v:()=>\`<fieldset class="pick" aria-label="Schedule">\${[['have','Yes, I have one','Send it however it looks today'],['make','No, make one for me','Answer a few questions and we\u2019ll send you one to approve'],['later','I\u2019ll send it later','We\u2019ll check in with you']].map(([v,a,b])=>\`<label><input type="radio" name="sched" id="sched-\${v}" data-k="sched" data-re value="\${v}" \${s.d.sched===v?'checked':''}><span><b>\${a}</b><small>\${b}</small></span></label>\`).join('')}</fieldset>\`+
   (s.d.sched==='have'?drop('sched','Add your schedule')+area('schedText','Or paste it here','Mon 2/22, 7:00 PM, Hawks vs Kings'):s.d.sched==='make'?many('days','Usual game nights',['Mon','Tue','Wed','Thu','Fri','Sat','Sun'])+text('alt','Any games on a different night?',{h:'Leave this blank if not.',p:'Two games on Wed, March 10'})+\`<div class="two">\${text('first','First game date',{t:'date'})}\${text('start','First tip-off',{t:'time'})}</div>\`+chips('slots','Games in a row on each court',['1','2','3','4','5'])+chips('courts','Courts at once',['1','2','3','4'])+chips('weeks','Regular season weeks',['5','6','7','8','9','10','11','12'])+area('avoid','Dates to skip, or teams that can\u2019t play at certain times','No games on March 15'):''),
  ck:()=>!s.d.sched?'Please pick one. You can always send it later.':'',
  r:()=>s.d.sched==='have'?[s.d.files.sched.map(f=>f.name).join('\\n'),s.d.schedText,!s.d.files.sched.length&&!s.d.schedText?'You have one. We\u2019ll ask you for it':'']:s.d.sched==='make'?['Please make one for me',(s.d.days||[]).join(', '),s.d.alt&&'Different night: '+s.d.alt,s.d.first&&'Starts '+s.d.first+(s.d.start?' at '+s.d.start:''),[s.d.slots&&'Games in a row: '+s.d.slots,s.d.courts&&'Courts: '+s.d.courts,s.d.weeks&&'Weeks: '+s.d.weeks].filter(Boolean).join(', '),s.d.avoid]:s.d.sched?['I\u2019ll send it later']:['Not answered']},
 {n:'Rosters',h:'Got any rosters yet?',sub:'Send what you have, even one team. Rosters can keep coming, and changing, all season.',
  v:()=>drop('roster','Add rosters')+area('rosterText','Or paste them here','Hawks: 7 Jordan Smith, 12 Chris Lee')+'<p class="hint">Nothing yet? Tap Next. Just send names, teams and jersey numbers, please. No birthdays or phone numbers.</p>',
  r:()=>[s.d.files.roster.map(f=>f.name).join('\\n'),s.d.rosterText,!s.d.files.roster.length&&!s.d.rosterText?'Later':'']},
 {n:'Check',h:'Look good?',sub:'Tap Change to fix anything.',next:'Send',
  v:()=>\`<dl>\${steps.slice(0,-1).map((p,i)=>\`<div><dt>\${p.n}</dt><dd>\${esc(p.r().filter(x=>(x||'').toString().trim()).join('\\n')||'Not answered')}</dd><button type="button" data-go="\${i}" aria-label="Change \${p.n}">Change</button></div>\`).join('')}</dl><label class="ok"><input type="checkbox" id="adult" data-c="adult" \${s.d.adult?'checked':''}><span>This is an adult league. I\u2019m responsible for making sure every player is 18 or older.</span></label><label class="ok"><input type="checkbox" id="told" data-c="told" \${s.d.told?'checked':''}><span>I\u2019ll let players know their names, jersey numbers and stats will be on a public web page.</span></label>\`,
  ck:()=>s.d.adult&&s.d.told?'':'Please check both boxes to send.'}
];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
function draw(focus){
 const last=steps.length-1,p=steps[s.step];
 $('#count').textContent=s.done?'Done':s.step===last?'Last step':\`\${s.step+1} of \${last}\`;
 $('#bar').style.width=(s.done?100:Math.round((s.step+1)/steps.length*100))+'%';
 if(s.done){$('#form').innerHTML=\`<h1 tabindex="-1">Got it, \${esc((s.d.name||'').trim().split(' ')[0])}. Thank you.</h1><p class="big">Next, we build your league page and send you a link to look over.</p><p class="big">More rosters coming? Open this page again on this phone, add them and tap Send update.</p>\`;
  $('#back').textContent='Set up another league';$('#next').textContent='Add or change'}
 else{$('#form').innerHTML=\`<h1 tabindex="-1">\${p.h}</h1><p class="sub">\${p.sub}</p><p class="err" role="alert" \${problem?'':'hidden'}>\${problem}</p>\${p.v()}\`;
  $('#next').textContent=p.next?(s.sent?'Send update':p.next):'Next';$('#back').textContent='Back'}
 $('#back').hidden=!s.done&&s.step===0;
 if(focus){$('#main').scrollTop=0;$('#form h1').focus({preventScroll:true})}
 save();
}
const fail=()=>{const e=$('.err');e.hidden=!problem;e.textContent=problem;if(problem)e.scrollIntoView({block:'center'})};
$('#form').addEventListener('submit',e=>{e.preventDefault();
 if(busy)return;if(s.done){s.done=false;s.step=steps.length-1;problem='';return draw(true)}
 const p=steps[s.step];problem=p.ck?p.ck():'';if(problem)return fail();
 if(s.step===steps.length-1)return send(); s.step=s.back?steps.length-1:s.step+1;s.back=false;draw(true)});
$('#back').addEventListener('click',()=>{problem='';if(busy)return;if(s.done)s=blank();else if(s.step)s.step--;s.back=false;draw(true)});
$('#form').addEventListener('input',e=>{const t=e.target,a=t.dataset;
 if(a.k)s.d[a.k]=t.value;else if(a.c)s.d[a.c]=t.checked;else if(a.t)s.d.teams[a.t].n=t.value;else if(a.tc)s.d.teams[a.tc].c=t.value;
 else if(a.m){const all=[...document.querySelectorAll(\`[data-m="\${a.m}"]\`)];s.d[a.m]=all.filter(x=>x.checked).map(x=>x.value)}
 else return;
 if(a.k==='format'){Object.assign(s.d,t.value==='Quarters'?{bonus:'5',dbl:'None'}:{bonus:'7',dbl:'10'});redraw(t.id)}
 else if('re' in a)redraw(t.id);else save()});
let busy=false;
async function api(path,opt){const c=new AbortController(),t=setTimeout(()=>c.abort(),60000);try{const x=await fetch('/api/setup'+path,{...opt,signal:c.signal,headers:{...opt.headers,'X-Form':s.id}});let d={};try{d=await x.json()}catch(e){}if(!x.ok)throw Error(d.error||'Something went wrong. Please try again.');return d}catch(e){throw e instanceof TypeError||e.name==='AbortError'?Error('No connection. Check your signal and try again.'):e}finally{clearTimeout(t)}}
async function send(){
 const all=Object.values(s.d.files).flat();
 if(all.some(f=>f.state==='up'))problem='A file is still being added. Give it a moment, then tap Send.';
 else if(all.some(f=>f.state!=='ok'))problem='A file couldn\u2019t be added. Tap Change to remove it or try again.';
 if(problem)return fail();
 busy=true;$('#next').disabled=true;$('#next').textContent='Sending\u2026';
 const d={...s.d,teams:named(),files:Object.fromEntries(Object.entries(s.d.files).map(([k,v])=>[k,v.map(f=>f.id)]))};
 try{await api('',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});s.sent=s.done=true;problem=''}catch(e){problem=e.message}
 busy=false;$('#next').disabled=false;draw(true);if(problem)fail();
}
// Big photos are made smaller on the phone, so they send quickly on weak signal.
async function shrink(f){
 const photo=/^image\\//.test(f.type)&&f.type!=='image/svg+xml';
 if(!photo||(f.size<1.4e6&&/png|jpe?g|webp|gif/.test(f.type)))return f;
 try{const u=URL.createObjectURL(f),im=new Image();im.src=u;await im.decode();const k=Math.min(1,2200/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=im.naturalWidth*k;c.height=im.naturalHeight*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
  for(const q of [.85,.65,.45]){const b=await new Promise(r=>c.toBlob(r,'image/jpeg',q));if(b&&b.size<1.4e6)return b}}catch(e){}
 return f;
}
async function addFile(k,f){
 const e={id:newId(),name:f.name.slice(0,120),state:'up'},form=s.id;s.d.files[k].push(e);redraw('file-'+k);
 try{const b=await shrink(f);if(b.size>1.5e6)throw Error('Too big. Try a photo of it, or paste the text.');
  await api('/file?id='+e.id+'&kind='+k+'&name='+encodeURIComponent(e.name),{method:'POST',headers:{'Content-Type':b.type||'application/octet-stream'},body:b});e.state='ok'}
 catch(x){e.state=x.message}
 if(form!==s.id)return;save();
 // Change only this file's line, so someone typing below keeps their place.
 const li=document.querySelector(\`[data-rmf="\${k},\${e.id}"]\`)?.closest('li'),m=li?.querySelector('small');if(m){if(e.state==='ok')m.remove();else{m.textContent=e.state;m.className='bad'}}
}
const redraw=id=>{const y=$('#main').scrollTop;draw();$('#main').scrollTop=y;id&&document.getElementById(id)?.focus({preventScroll:true})};
$('#form').addEventListener('change',e=>{const k=e.target.dataset.f;if(!k)return;[...e.target.files].slice(0,20).forEach(f=>addFile(k,f))});
$('#form').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset;
 if('add' in a){const i=s.d.teams.length;s.d.teams.push({n:'',c:COL[i%10]});redraw('team'+i)}
 else if(a.rm){s.d.teams.splice(+a.rm,1);redraw()}
 else if(a.rmf){const [k,i]=a.rmf.split(',');s.d.files[k]=s.d.files[k].filter(f=>f.id!==i);api('/file?id='+i,{method:'DELETE'}).catch(()=>{});redraw()}
 else if(a.go){s.step=+a.go;s.back=true;problem='';draw(true)}});
try{const d=JSON.parse(localStorage.getItem(KEY));if(d?.id&&d.d){s=d;Object.values(s.d.files).flat().forEach(f=>{if(f.state==='up')f.state='This didn\u2019t finish. Remove it and add it again.'})}}catch(e){}
draw();
}<\/script></body></html>
`;

// src/setups.html
var setups_default = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>League setup forms</title>
<style>
:root{color-scheme:light dark;--bg:#f5f6f8;--card:#fff;--ink:#171b22;--soft:#5a6472;--line:#d9dee6;--link:#24517f}
@media(prefers-color-scheme:dark){:root{--bg:#12151a;--card:#1b2027;--ink:#eef1f5;--soft:#a3adba;--line:#323a45;--link:#a9cdf5}}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:760px;margin:0 auto;padding:20px 16px 60px}h1{font-size:26px;margin:0 0 4px}h2{font-size:21px;margin:0}
.soft{color:var(--soft);font-size:14px;margin:0 0 14px}a{color:var(--link)}
section{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:14px}
dl{margin:0}dl>div{display:grid;grid-template-columns:120px minmax(0,1fr);gap:12px;padding:9px 0;border-top:1px solid var(--line)}
dt{font-weight:600}dd{margin:0;white-space:pre-line;overflow-wrap:anywhere}
.dot{display:inline-block;width:14px;height:14px;border-radius:4px;border:1px solid var(--line);margin-right:8px;vertical-align:-1px}
.pics{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}.pics a{display:block;max-width:150px;font-size:13px;overflow-wrap:anywhere}.pics img{display:block;width:140px;height:140px;object-fit:contain;background:var(--bg);border:1px solid var(--line);border-radius:8px}
</style></head><body><main><h1>League setup forms</h1><p class="soft" id="sub">Loading\u2026</p><div id="list"></div></main>
<script nonce="NONCE">
'use strict';
const $ = id => document.getElementById(id);
function el(tag, props, ...kids) { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(k => k != null && k !== '')); return n; }
const day = ms => new Date(ms).toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const lines = (...v) => v.filter(Boolean).join('\\n');
const row = (name, ...kids) => { const k = kids.filter(x => x != null && x !== ''); return el('div', {}, el('dt', { textContent: name }), el('dd', {}, ...(k.length ? k : ['Not given yet']))); };
const files = list => list.length ? el('div', { className: 'pics' }, ...list.map(f => { const href = '/approve/setups/file?id=' + f.id; return el('a', { href, target: '_blank', rel: 'noopener' }, f.image ? el('img', { src: href, alt: '', loading: 'lazy' }) : null, f.name); })) : null;
const color = (c, t) => { const d = el('span', { className: 'dot' }); d.style.background = c; return el('div', {}, d, t); };
const DATE = v => { const m = /^(\\d+)-(\\d+)-(\\d+)$/.exec(v); return m ? new Date(+m[1], m[2] - 1, +m[3]).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : v; };
const TIME = v => { const m = /^(\\d+):(\\d+)/.exec(v); return m ? (m[1] % 12 || 12) + ':' + m[2] + (m[1] > 11 ? ' PM' : ' AM') : v; };
function card(f) {
  const a = f.answers, s = a.sched;
  return el('section', {}, el('h2', { textContent: a.league }),
    el('p', { className: 'soft', textContent: f.times > 1 ? 'Updated ' + day(f.sentAt) + ', first sent ' + day(f.firstAt) : 'Sent ' + day(f.sentAt) }),
    el('dl', {},
      row('Season', lines(a.season, a.gym)), row('Contact', lines(a.name, a.phone, a.email)),
      row('Teams', ...a.teams.map(t => color(t.c, t.n))),
      row('Look', color(a.c1, 'Main ' + a.c1), color(a.c2, 'Second ' + a.c2), files(a.files.logo)),
      row('Rules', lines(a.format, 'Bonus at ' + a.bonus, a.dbl === 'None' ? 'No double bonus' : 'Double bonus at ' + a.dbl, a.pf === 'No limit' ? 'No foul-out limit' : 'Players foul out at ' + a.pf, a.to + ' timeouts per game')),
      row('Playoffs', a.po && (isNaN(a.po) ? a.po : a.po + ' teams')), row('Same record', a.tie),
      row('Schedule', s === 'make' ? lines('Make one for them', a.days.length && 'Nights: ' + a.days.join(', '), a.alt && 'Different night: ' + a.alt, a.first && 'Starts ' + DATE(a.first), a.start && 'First tip-off ' + TIME(a.start), a.slots && 'Games in a row on each court: ' + a.slots, a.courts && 'Courts at once: ' + a.courts, a.weeks && 'Weeks: ' + a.weeks, a.avoid && 'Avoid: ' + a.avoid) : s === 'have' ? (a.schedText || (a.files.sched.length ? '' : 'They have one, not sent yet')) : 'Coming later', s === 'have' ? files(a.files.sched) : null),
      row('Rosters', a.rosterText, files(a.files.roster)),
      row('Agreed', 'Adult league, 18 or older. Will tell players their names and stats are public.')));
}
fetch('/approve/setups/list').then(r => { if (!r.ok || !(r.headers.get('Content-Type') || '').includes('json')) throw 0; return r.json(); }).then(all => {
  $('sub').replaceChildren(all.length ? all.length + (all.length === 1 ? ' league' : ' leagues') + ', newest first. ' : 'No forms yet. ', el('a', { href: '/setup', textContent: 'Open the form' }));
  $('list').append(...all.map(card));
}).catch(() => { $('sub').textContent = 'Could not load. Your sign-in may have run out. Reload this page.'; });
<\/script></body></html>
`;

// src/setup.js
var HOUR = 36e5;
var MAX_FILE = 15e5;
var MAX_BODY = 64 * 1024;
var LIMITS = { sendsPerForm: 20, sendsPerHour: 60, filesPerForm: 40, filesPerHour: 200, allFiles: 25e7 };
var ID = /^[0-9a-f]{32}$/;
var KINDS = ["logo", "sched", "roster"];
var SHOWN = ["image/png", "image/jpeg", "image/webp", "image/gif"];
var reply = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
var fail = (error, status) => reply({ error }, status);
var clean = (v, max) => String(v ?? "").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "").trim().slice(0, max);
function page(html, style) {
  const nonce = crypto.randomUUID();
  return new Response(html.replaceAll("NONCE", nonce), { headers: {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    "Referrer-Policy": "same-origin",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; style-src ${style}; font-src https://fonts.gstatic.com; img-src 'self' blob: data:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`
  } });
}
var SHORT = ["league", "season", "gym", "name", "phone", "email", "format", "bonus", "dbl", "pf", "to", "po", "tie", "sched", "alt", "first", "start", "slots", "courts", "weeks"];
var LONG = ["schedText", "avoid", "rosterText"];
var COLOR = /^#[0-9a-f]{6}$/i;
function readForm(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const out = {};
  SHORT.forEach((k) => {
    out[k] = clean(raw[k], 200);
  });
  LONG.forEach((k) => {
    out[k] = clean(raw[k], 15e3);
  });
  ["c1", "c2"].forEach((k) => {
    out[k] = COLOR.test(raw[k]) ? raw[k] : "";
  });
  out.days = (Array.isArray(raw.days) ? raw.days : []).slice(0, 7).map((d) => clean(d, 3));
  out.teams = (Array.isArray(raw.teams) ? raw.teams : []).slice(0, 40).map((t) => ({ n: clean(t && t.n, 80), c: COLOR.test(t && t.c) ? t.c : "" })).filter((t) => t.n);
  out.files = Object.fromEntries(KINDS.map((k) => [k, (Array.isArray(raw.files && raw.files[k]) ? raw.files[k] : []).filter((id) => ID.test(id)).slice(0, LIMITS.filesPerForm)]));
  out.adult = raw.adult === true;
  out.told = raw.told === true;
  return out.league && out.name && out.phone && out.email && out.adult && out.told ? out : null;
}
async function setupPublic(request, env, url) {
  if (url.pathname === "/setup") return request.method === "GET" || request.method === "HEAD" ? page(setup_default, "'unsafe-inline' https://fonts.googleapis.com") : fail("Not found.", 404);
  if (request.headers.get("Origin") !== url.origin) return fail("Not allowed.", 403);
  const form = request.headers.get("X-Form") || "", now = Date.now(), db = env.DB;
  if (!ID.test(form)) return fail("Please reload the page and try again.", 400);
  const one = (q, ...v) => db.prepare(q).bind(...v).first();
  if (url.pathname === "/api/setup/file") {
    const id = url.searchParams.get("id") || "", kind = url.searchParams.get("kind");
    if (!ID.test(id)) return fail("That file could not be read.", 400);
    if (request.method === "DELETE") {
      await db.prepare("DELETE FROM setup_files WHERE id = ? AND form_id = ?").bind(id, form).run();
      return reply({ ok: true });
    }
    if (request.method !== "POST" || !KINDS.includes(kind)) return fail("Not found.", 404);
    const tooBig = () => fail("Too big. Try a photo of it, or paste the text.", 413);
    if (+request.headers.get("Content-Length") > MAX_FILE) return tooBig();
    const data = await request.arrayBuffer();
    if (data.byteLength > MAX_FILE) return tooBig();
    if (!data.byteLength) return fail("That file is empty.", 400);
    const mine2 = await one("SELECT COUNT(*) AS n FROM setup_files WHERE form_id = ?", form);
    if (mine2.n >= LIMITS.filesPerForm) return fail("That is the most files one form can hold.", 429);
    const hour2 = await one("SELECT COUNT(*) AS n FROM setup_files WHERE added_at > ?", now - HOUR), all = await one("SELECT COALESCE(SUM(size), 0) AS n FROM setup_files");
    if (hour2.n >= LIMITS.filesPerHour || all.n + data.byteLength > LIMITS.allFiles) return fail("We can\u2019t take files right now. Please send it to us another way.", 429);
    await db.prepare("INSERT OR IGNORE INTO setup_files (id, form_id, kind, name, type, size, data, added_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(id, form, kind, clean(url.searchParams.get("name"), 120).replace(/\n/g, " ") || "file", clean((request.headers.get("Content-Type") || "").split(";")[0], 100), data.byteLength, data, now).run();
    return reply({ ok: true });
  }
  if (request.method !== "POST") return fail("Not found.", 404);
  const text = await request.text();
  if (text.length > MAX_BODY) return fail("That is too much text for one form. Please send long lists as a file.", 413);
  let raw = null;
  try {
    raw = JSON.parse(text);
  } catch (e) {
  }
  const answers = readForm(raw);
  if (!answers) return fail("Some answers are missing. Please check the form.", 400);
  const body = JSON.stringify(answers), last = await one("SELECT body FROM setups WHERE form_id = ? ORDER BY id DESC LIMIT 1", form);
  if (last && last.body === body) return reply({ ok: true });
  const mine = await one("SELECT COUNT(*) AS n FROM setups WHERE form_id = ? AND sent_at > ?", form, now - HOUR), hour = await one("SELECT COUNT(*) AS n FROM setups WHERE sent_at > ?", now - HOUR);
  if (mine.n >= LIMITS.sendsPerForm || hour.n >= LIMITS.sendsPerHour) return fail("Too many forms sent. Please try again later.", 429);
  await db.prepare("INSERT INTO setups (form_id, body, sent_at) VALUES (?, ?, ?)").bind(form, body, now).run();
  return reply({ ok: true });
}
async function setupOwner(request, env, url) {
  if (request.method !== "GET") return fail("Not found.", 404);
  if (url.pathname === "/approve/setups") return page(setups_default, "'unsafe-inline'");
  if (url.pathname === "/approve/setups/list") {
    const rows = (await env.DB.prepare("SELECT s.form_id, s.body, s.sent_at, m.first_at, m.n FROM setups s JOIN (SELECT MAX(id) AS id, MIN(sent_at) AS first_at, COUNT(*) AS n FROM setups GROUP BY form_id) m ON m.id = s.id ORDER BY s.sent_at DESC LIMIT 100").all()).results;
    const files = (await env.DB.prepare("SELECT id, form_id, name, type FROM setup_files WHERE form_id IN (SELECT form_id FROM setups)").all()).results, byId = {};
    files.forEach((f) => {
      byId[f.form_id + f.id] = { id: f.id, name: f.name, image: SHOWN.includes(f.type) };
    });
    return reply(rows.map((r) => {
      const a = JSON.parse(r.body);
      KINDS.forEach((k) => {
        a.files[k] = a.files[k].map((id) => byId[r.form_id + id]).filter(Boolean);
      });
      return { sentAt: r.sent_at, firstAt: r.first_at, times: r.n, answers: a };
    }));
  }
  if (url.pathname === "/approve/setups/file") {
    const f = await env.DB.prepare("SELECT name, type, data FROM setup_files WHERE id = ?").bind(url.searchParams.get("id") || "").first();
    if (!f) return new Response("Not found", { status: 404 });
    const shown = SHOWN.includes(f.type);
    return new Response(new Uint8Array(f.data), { headers: {
      "Content-Type": shown ? f.type : "application/octet-stream",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Content-Disposition": (shown ? "inline" : "attachment") + "; filename*=UTF-8''" + encodeURIComponent(f.name).replace(/['()*]/g, (c) => "%" + c.charCodeAt(0).toString(16))
    } });
  }
  return fail("Not found.", 404);
}

// src/index.js
var MAX_BODY2 = 64 * 1024;
var MAX_SENDS_PER_HOUR = 60;
var HOUR2 = 36e5;
var reply2 = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
var fail2 = (error, status) => reply2({ error }, status);
async function sha(text) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
var bearer = (request) => (request.headers.get("Authorization") || "").replace(/^Bearer /, "");
async function readBody(request) {
  if (+request.headers.get("Content-Length") > MAX_BODY2) return null;
  const text = await request.text();
  if (text.length > MAX_BODY2) return null;
  try {
    return JSON.parse(text);
  } catch (e) {
    return null;
  }
}
async function send(request, env) {
  const token = bearer(request);
  const link = token && await env.DB.prepare("SELECT * FROM links WHERE token_hash = ? AND off_at IS NULL").bind(await sha(token)).first();
  if (!link || !leagues_generated_default[link.league]) return fail2("This link is switched off.", 401);
  const raw = await readBody(request), sent = readGame(raw);
  if (!sent) return fail2("This game could not be read.", 400);
  if (raw.league !== link.league) return fail2("This link is for another league.", 403);
  const { key, game, swapped } = matchSchedule(leagues_generated_default[link.league], sent);
  const body = JSON.stringify({ ...game, swapped }), hash = await sha(body), now = Date.now();
  const mine = (await env.DB.prepare("SELECT id, status, body_hash FROM games WHERE league = ? AND device_game = ? AND status IN ('waiting','live')").bind(link.league, game.gameId).all()).results;
  const waiting = mine.find((g) => g.status === "waiting"), live = mine.find((g) => g.status === "live");
  if (waiting && waiting.body_hash === hash) return reply2({ ok: true, status: "waiting" });
  const setAside = env.DB.prepare("UPDATE games SET status = 'replaced', decided_at = ? WHERE league = ? AND device_game = ? AND status = 'waiting'").bind(now, link.league, game.gameId);
  if (live && live.body_hash === hash) {
    await setAside.run();
    return reply2({ ok: true, status: "live" });
  }
  const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM games WHERE link_id = ? AND sent_at > ?").bind(link.id, now - HOUR2).first();
  if (recent.n >= MAX_SENDS_PER_HOUR) return fail2("Too many games sent. Try again later.", 429);
  await env.DB.batch([setAside, env.DB.prepare(
    "INSERT INTO games (league, game_key, device_game, link_id, body, body_hash, status, sent_at) VALUES (?, ?, ?, ?, ?, ?, 'waiting', ?)"
  ).bind(link.league, key, game.gameId, link.id, body, hash, now)]);
  return reply2({ ok: true, status: "waiting" });
}
var liveGames = async (env, league) => (await env.DB.prepare(
  "SELECT game_key, body FROM games WHERE status = 'live' AND league = ? ORDER BY id"
).bind(league).all()).results.map((r) => ({ key: r.game_key, game: JSON.parse(r.body) }));
function newPlayers(league, live) {
  const found = {};
  live.forEach(({ game: g }) => [[g.homePlayers, g.homeId], [g.awayPlayers, g.awayId]].forEach(([list2, team]) => list2.forEach((p) => {
    if (!league.players[p.pid]) found[p.pid] = { id: p.pid, name: p.name, team, teamName: league.teams[team] || team, num: p.num, fillIn: true };
  })));
  return Object.values(found);
}
async function hubFile(env, id, file, asset) {
  const league = leagues_generated_default[id];
  let live;
  try {
    live = await liveGames(env, id);
  } catch (e) {
    console.error("Hub is showing published files only", e.message);
    return asset;
  }
  const text = await asset.text();
  const data = file === "roster.js" ? newPlayers(league, live) : live.map(({ key, game }) => ({ key, box: boxScore(league, key, game) }));
  const code = file === "roster.js" ? data.length ? "\n" + JSON.stringify(data) + ".forEach(function(p){ if (!PLAYERS_BASE.some(function(x){ return x.id===p.id; })) PLAYERS_BASE.push(p); });\n" : "" : "\n" + JSON.stringify(data) + `.forEach(function(g){
  if (g.box.forfeit) delete GAME_STATS[g.key]; else GAME_STATS[g.key]=g.box;
  SCHEDULE.forEach(function(w){ if (w.week===g.box.week) w.games.forEach(function(s){
    if (s.home===g.box.home && s.away===g.box.away) { s.homeScore=g.box.homeScore; s.awayScore=g.box.awayScore; s.status='final'; s.forfeit=g.box.forfeit; }
  }); });
});
`;
  return new Response(text.trimEnd().replace(/;?$/, ";") + code, { headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-cache" } });
}
async function overview(env, now) {
  const open = (await env.DB.prepare(
    "SELECT g.*, l.scorer FROM games g JOIN links l ON l.id = g.link_id WHERE g.status IN ('waiting','live') ORDER BY g.sent_at, g.id"
  ).all()).results.filter((r) => leagues_generated_default[r.league]).map((r) => ({ ...r, game: JSON.parse(r.body) }));
  const at = (r) => r.league + "|" + r.game_key, liveAt = {}, copies = {};
  open.forEach((r) => {
    if (r.status === "live") liveAt[at(r)] = r;
    else copies[at(r)] = (copies[at(r)] || 0) + 1;
  });
  const added = (r) => Object.fromEntries(newPlayers(leagues_generated_default[r.league], open.filter((o) => o.status === "live" && o.league === r.league && o.game_key !== r.game_key)).map((p) => [p.id, p]));
  const waiting = open.filter((r) => r.status === "waiting").map((r) => {
    const league = leagues_generated_default[r.league], on = liveAt[at(r)], { stop, look, info, needsName } = checkGame(league, r.game_key, r.game, { now, other: !!on && on.device_game !== r.device_game, newBefore: added(r) }), box = boxScore(league, r.game_key, r.game);
    const before = on ? boxScore(league, r.game_key, on.game) : league.stats[r.game_key];
    if (copies[at(r)] > 1) look.push("This game was sent more than once by different phones. Approve one and dismiss the other.");
    if (r.game.swapped) info.push("Home and away were switched to match the schedule.");
    return {
      id: r.id,
      league: league.name,
      week: weekName(league, r.game.week),
      scorer: r.scorer,
      sentAt: r.sent_at,
      box,
      stop,
      look,
      info,
      needsName,
      changes: before ? changes(before, box) : null
    };
  });
  const missing = [];
  Object.entries(leagues_generated_default).forEach(([id, league]) => Object.entries(league.games).forEach(([key, s]) => {
    if (s.final || !s.startsAt || s.startsAt + 3 * HOUR2 > now) return;
    if (!copies[id + "|" + key] && !liveAt[id + "|" + key]) missing.push({ league: league.name, week: weekName(league, s.week), home: s.home, away: s.away, startsAt: s.startsAt });
  }));
  missing.sort((a, b) => a.startsAt - b.startsAt);
  return { waiting, missing };
}
var weekName = (league, week) => league.weeks[week] || "Week " + week;
async function list(env) {
  const now = Date.now(), { waiting, missing } = await overview(env, now);
  const decided = (await env.DB.prepare(
    "SELECT g.id, g.league, g.game_key, g.status, g.body, g.decided_at, l.scorer FROM games g JOIN links l ON l.id = g.link_id WHERE g.status IN ('live','dismissed') ORDER BY g.decided_at DESC LIMIT 20"
  ).all()).results.filter((r) => leagues_generated_default[r.league]).map((r) => {
    const box = boxScore(leagues_generated_default[r.league], r.game_key, JSON.parse(r.body));
    return { id: r.id, league: leagues_generated_default[r.league].name, week: weekName(leagues_generated_default[r.league], box.week), status: r.status, decidedAt: r.decided_at, box: { home: box.home, away: box.away, homeScore: box.homeScore, awayScore: box.awayScore, forfeit: box.forfeit } };
  });
  const links = (await env.DB.prepare("SELECT id, league, scorer, created_at FROM links WHERE off_at IS NULL ORDER BY league, scorer").all()).results.map((l) => ({ id: l.id, scorer: l.scorer, league: leagues_generated_default[l.league] ? leagues_generated_default[l.league].name : l.league }));
  return reply2({ now, waiting, missing, decided, links, leagues: Object.entries(leagues_generated_default).map(([id, l]) => ({ id, name: l.name })) });
}
async function decide(env, { id, action, confirmedBy }) {
  const row = Number.isInteger(id) && await env.DB.prepare("SELECT * FROM games WHERE id = ?").bind(id).first();
  if (!row || !leagues_generated_default[row.league]) return fail2("That game was not found.", 404);
  const now = Date.now(), db = env.DB, stale = () => fail2("This game changed since the list loaded. The list has been refreshed.", 409);
  let result;
  if (action === "approve") {
    if (row.status !== "waiting") return stale();
    const game = JSON.parse(row.body), { stop, needsName } = checkGame(leagues_generated_default[row.league], row.game_key, game);
    if (stop.length) return fail2(stop.join(" "), 422);
    if (needsName) {
      game.confirmedBy = cleanText(confirmedBy, 60);
      if (game.confirmedBy.length < 2) return fail2("Type the name of the person at the league who confirmed the official score.", 422);
    }
    const still = "EXISTS (SELECT 1 FROM games WHERE id = ? AND status = 'waiting')";
    result = await db.batch([
      db.prepare(`UPDATE games SET previous_id = (SELECT id FROM games WHERE league = ? AND game_key = ? AND status = 'live') WHERE id = ? AND status = 'waiting'`).bind(row.league, row.game_key, id),
      db.prepare(`UPDATE games SET status = 'old' WHERE league = ? AND game_key = ? AND status = 'live' AND ${still}`).bind(row.league, row.game_key, id),
      db.prepare("UPDATE games SET status = 'live', decided_at = ?, body = ? WHERE id = ? AND status = 'waiting'").bind(now, JSON.stringify(game), id)
    ]);
  } else if (action === "dismiss") {
    result = [await db.prepare("UPDATE games SET status = 'dismissed', decided_at = ? WHERE id = ? AND status = 'waiting'").bind(now, id).run()];
  } else if (action === "undo") {
    if (row.status !== "live" && row.status !== "dismissed") return stale();
    const back = db.prepare(`UPDATE games SET decided_at = NULL, status = CASE WHEN EXISTS (SELECT 1 FROM games n WHERE n.league = games.league AND n.device_game = games.device_game AND n.status = 'waiting')
      THEN 'replaced' ELSE 'waiting' END WHERE id = ? AND status = ?`).bind(id, row.status);
    const restore = db.prepare("UPDATE games SET status = 'live' WHERE id = ? AND status = 'old' AND EXISTS (SELECT 1 FROM games WHERE id = ? AND status IN ('waiting','replaced'))").bind(row.previous_id, id);
    result = await db.batch(row.status === "live" && row.previous_id ? [back, restore] : [back]);
    if (!result[0].meta.changes) return stale();
    return reply2({ ok: true });
  } else return fail2("Unknown action.", 400);
  return result[result.length - 1].meta.changes ? reply2({ ok: true }) : stale();
}
async function addLink(env, { league, scorer }, origin) {
  const name = cleanText(scorer, 40);
  if (!Object.hasOwn(leagues_generated_default, league) || !name) return fail2("Choose a league and type the scorer's name.", 400);
  const token = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24)))).replace(/\+/g, "-").replace(/\//g, "_");
  await env.DB.prepare("INSERT INTO links (league, scorer, token_hash, created_at) VALUES (?, ?, ?, ?)").bind(league, name, await sha(token), Date.now()).run();
  return reply2({ ok: true, url: origin + "/" + league + "/scorekeeper.html#k=" + token });
}
async function owner(request, env, url) {
  if (!await isOwner(request, env)) return new Response("This page is private.", { status: 403, headers: { "Cache-Control": "no-store" } });
  if (request.method === "GET" && url.pathname === "/approve") {
    const nonce = crypto.randomUUID();
    return new Response(approve_default.replaceAll("NONCE", nonce), { headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "same-origin",
      "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'nonce-${nonce}'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`
    } });
  }
  if (url.pathname.startsWith("/approve/setups")) return setupOwner(request, env, url);
  if (request.method === "GET" && url.pathname === "/approve/list") return list(env);
  if (request.method !== "POST") return fail2("Not found.", 404);
  if (request.headers.get("Origin") !== url.origin) return fail2("Not allowed.", 403);
  const body = await readBody(request);
  if (!body) return fail2("Could not read that.", 400);
  if (url.pathname === "/approve/decide") return decide(env, body);
  if (url.pathname === "/approve/add-link") return addLink(env, body, url.origin);
  if (url.pathname === "/approve/remove-link") {
    await env.DB.prepare("UPDATE links SET off_at = ? WHERE id = ? AND off_at IS NULL").bind(Date.now(), +body.id || 0).run();
    return reply2({ ok: true });
  }
  return fail2("Not found.", 404);
}
async function counts(request, env) {
  if (!env.COUNTS_KEY || await sha(bearer(request)) !== await sha(env.COUNTS_KEY)) return fail2("Not allowed.", 401);
  const now = Date.now(), { waiting, missing } = await overview(env, now);
  return reply2({
    waiting: waiting.length,
    needsLook: waiting.filter((g) => g.stop.length || g.look.length).length,
    longestWaitHours: waiting.length ? Math.floor((now - waiting[0].sentAt) / HOUR2) : 0,
    notReceived: missing.length
  });
}
var index_default = {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname;
    try {
      if (path === "/api/send") return request.method === "POST" ? await send(request, env) : fail2("Not found.", 404);
      if (path === "/setup" || path === "/api/setup" || path === "/api/setup/file") return await setupPublic(request, env, url);
      if (path === "/api/counts") return request.method === "GET" ? await counts(request, env) : fail2("Not found.", 404);
      if (path === "/approve" || path.startsWith("/approve/")) return await owner(request, env, url);
      if (request.method !== "GET" && request.method !== "HEAD") return fail2("Not found.", 404);
      const [, id, file, more] = path.split("/");
      if (!Object.hasOwn(leagues_generated_default, id) || more !== void 0) return new Response("Not found", { status: 404 });
      if (file === void 0) return Response.redirect(url.origin + "/" + id + "/", 301);
      if (file === "") return env.ASSETS.fetch(new Request(url.origin + "/" + id + "/index.html", request));
      if (request.method === "GET" && (file === "stats.js" || file === "roster.js")) {
        return await hubFile(env, id, file, await env.ASSETS.fetch(url.origin + path));
      }
      return env.ASSETS.fetch(request);
    } catch (e) {
      console.error(path, e.stack);
      return fail2("Something went wrong. Try again.", 500);
    }
  }
};
export {
  index_default as default
};
