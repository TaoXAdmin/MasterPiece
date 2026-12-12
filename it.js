const artistKeywords = {
  "Freddie Mercury": [
    "cantante"
  ],
  "Frank Sinatra": [
    "2 cantanti",
    "due cantanti"
  ],
  "Leonardo DiCaprio": [
    "attore"
  ],
  "Julia Roberts": [
    "attrice"
  ],
  "Pablo Picasso": [
    "pittore"
  ],
  "Leonardo da Vinci": [
    "2 pittori",
    "due pittori"
  ],
  "Stephen King": [
    "scrittore",
    "autore"
  ],
  "William Shakespeare": [
    "2 scrittori",
    "due scrittori",
    "2 autori",
    "due autori"
  ],
  "Santiago Calatrava": [
    "ingegnere",
    "architetto"
  ],
  "Gustave Eiffel": [
    "2 ingegneri",
    "due ingegneri",
    "2 architetti",
    "due architetti"
  ]
};
const works = {
  "Freddie Mercury": {
    "1": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Bohemian%20Rhapsody",
    "primo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Bohemian%20Rhapsody",
    "2": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Don%27t%20Stop%20Me%20Now",
    "secondo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Don%27t%20Stop%20Me%20Now",
    "3": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=We%20Are%20the%20Champions",
    "terzo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=We%20Are%20the%20Champions",
    "4": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Killer%20Queen",
    "quarto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Killer%20Queen",
    "5": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Show%20Must%20Go%20On",
    "quinto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Show%20Must%20Go%20On"
  },
  "Frank Sinatra": {
    "1": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Fly%20Me%20to%20the%20Moon",
    "primo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Fly%20Me%20to%20the%20Moon",
    "2": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Theme%20from%20New%20York%2C%20New%20York",
    "secondo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Theme%20from%20New%20York%2C%20New%20York",
    "3": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Let%20It%20Snow%21%20Let%20It%20Snow%21%20Let%20It%20Snow%21",
    "terzo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Let%20It%20Snow%21%20Let%20It%20Snow%21%20Let%20It%20Snow%21",
    "4": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=My%20Way",
    "quarto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=My%20Way",
    "5": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Girl%20from%20Ipanema",
    "quinto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Girl%20from%20Ipanema"
  },
  "Leonardo DiCaprio": {
    "1": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Titanic%20%281997%29",
    "primo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Titanic%20%281997%29",
    "2": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Inception",
    "secondo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Inception",
    "3": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Shutter%20Island%20%28film%29",
    "terzo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Shutter%20Island%20%28film%29",
    "4": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Departed",
    "quarto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Departed",
    "5": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Wolf%20of%20Wall%20Street",
    "quinto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Wolf%20of%20Wall%20Street"
  },
  "Julia Roberts": {
    "1": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Pretty%20Woman",
    "primo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Pretty%20Woman",
    "2": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Notting%20Hill%20%28film%29",
    "secondo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Notting%20Hill%20%28film%29",
    "3": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Ocean%27s%20Eleven",
    "terzo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Ocean%27s%20Eleven",
    "4": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Mangia%20prega%20ama",
    "quarto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Mangia%20prega%20ama",
    "5": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Erin%20Brockovich",
    "quinto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Erin%20Brockovich"
  },
  "Pablo Picasso": {
    "1": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Les%20demoiselles%20d%27Avignon",
    "primo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Les%20demoiselles%20d%27Avignon",
    "2": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Guernica%20%28Picasso%29",
    "secondo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Guernica%20%28Picasso%29",
    "3": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Il%20sogno%20Picasso",
    "terzo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Il%20sogno%20Picasso",
    "4": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Ragazzo%20con%20pipa",
    "quarto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Ragazzo%20con%20pipa",
    "5": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=I%20tre%20ballerini%20Picasso",
    "quinto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=I%20tre%20ballerini%20Picasso"
  },
  "Leonardo da Vinci": {
    "1": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Gioconda",
    "primo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Gioconda",
    "2": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Ultima%20Cena%20Leonardo",
    "secondo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Ultima%20Cena%20Leonardo",
    "3": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Uomo%20vitruviano",
    "terzo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Uomo%20vitruviano",
    "4": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Salvator%20mundi%20Leonardo",
    "quarto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Salvator%20mundi%20Leonardo",
    "5": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Autoritratto%20Leonardo%20da%20Vinci",
    "quinto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Autoritratto%20Leonardo%20da%20Vinci"
  },
  "Stephen King": {
    "1": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=It%20%28romanzo%29",
    "primo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=It%20%28romanzo%29",
    "2": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Shining%20%28romanzo%29",
    "secondo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Shining%20%28romanzo%29",
    "3": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Il%20miglio%20verde%20%28romanzo%29",
    "terzo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Il%20miglio%20verde%20%28romanzo%29",
    "4": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=1408%20racconto",
    "quarto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=1408%20racconto",
    "5": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Carrie%20%28romanzo%29",
    "quinto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Carrie%20%28romanzo%29"
  },
  "William Shakespeare": {
    "1": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Romeo%20e%20Giulietta",
    "primo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Romeo%20e%20Giulietta",
    "2": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Amleto",
    "secondo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Amleto",
    "3": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Otello%20Shakespeare",
    "terzo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Otello%20Shakespeare",
    "4": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Macbeth",
    "quarto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Macbeth",
    "5": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Sogno%20di%20una%20notte%20di%20mezza%20estate",
    "quinto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Sogno%20di%20una%20notte%20di%20mezza%20estate"
  },
  "Santiago Calatrava": {
    "1": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Ponte%20dell%27Alamillo",
    "primo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Ponte%20dell%27Alamillo",
    "2": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Brookfield%20Place%20Toronto",
    "secondo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Brookfield%20Place%20Toronto",
    "3": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Citt%C3%A0%20delle%20arti%20e%20delle%20scienze",
    "terzo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Citt%C3%A0%20delle%20arti%20e%20delle%20scienze",
    "4": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Stadio%20olimpico%20di%20Atene",
    "quarto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Stadio%20olimpico%20di%20Atene",
    "5": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Milwaukee%20Art%20Museum",
    "quinto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Milwaukee%20Art%20Museum"
  },
  "Gustave Eiffel": {
    "1": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Statua%20della%20Libert%C3%A0",
    "primo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Statua%20della%20Libert%C3%A0",
    "2": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Torre%20Eiffel",
    "secondo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Torre%20Eiffel",
    "3": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Passerelle%20Eiffel%20Bordeaux",
    "terzo": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Passerelle%20Eiffel%20Bordeaux",
    "4": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Stazione%20di%20Budapest%20Nyugati",
    "quarto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Stazione%20di%20Budapest%20Nyugati",
    "5": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Ponte%20Maria%20Pia",
    "quinto": "https://it.wikipedia.org/wiki/Special:Search?go=Go&search=Ponte%20Maria%20Pia"
  }
};
