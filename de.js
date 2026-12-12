const artistKeywords = {
  "Freddie Mercury": [
    "Sänger"
  ],
  "Frank Sinatra": [
    "2 Sänger",
    "zwei Sänger"
  ],
  "Leonardo DiCaprio": [
    "Schauspieler"
  ],
  "Julia Roberts": [
    "Schauspielerin"
  ],
  "Pablo Picasso": [
    "Maler"
  ],
  "Leonardo da Vinci": [
    "2 Maler",
    "zwei Maler"
  ],
  "Stephen King": [
    "Schriftsteller",
    "Autor"
  ],
  "William Shakespeare": [
    "2 Schriftsteller",
    "zwei Schriftsteller",
    "2 Autoren",
    "zwei Autoren"
  ],
  "Santiago Calatrava": [
    "Ingenieur",
    "Architekt"
  ],
  "Gustave Eiffel": [
    "2 Ingenieure",
    "zwei Ingenieure",
    "2 Architekten",
    "zwei Architekten"
  ]
};
const works = {
  "Freddie Mercury": {
    "1": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Bohemian%20Rhapsody",
    "erste": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Bohemian%20Rhapsody",
    "2": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Don%27t%20Stop%20Me%20Now",
    "zweite": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Don%27t%20Stop%20Me%20Now",
    "3": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=We%20Are%20the%20Champions",
    "dritte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=We%20Are%20the%20Champions",
    "4": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Killer%20Queen",
    "vierte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Killer%20Queen",
    "5": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Show%20Must%20Go%20On",
    "fünfte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Show%20Must%20Go%20On"
  },
  "Frank Sinatra": {
    "1": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Fly%20Me%20to%20the%20Moon",
    "erste": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Fly%20Me%20to%20the%20Moon",
    "2": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Theme%20from%20New%20York%2C%20New%20York",
    "zweite": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Theme%20from%20New%20York%2C%20New%20York",
    "3": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Let%20It%20Snow%21%20Let%20It%20Snow%21%20Let%20It%20Snow%21",
    "dritte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Let%20It%20Snow%21%20Let%20It%20Snow%21%20Let%20It%20Snow%21",
    "4": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=My%20Way",
    "vierte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=My%20Way",
    "5": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Girl%20from%20Ipanema",
    "fünfte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Girl%20from%20Ipanema"
  },
  "Leonardo DiCaprio": {
    "1": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Titanic%20%281997%29",
    "erste": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Titanic%20%281997%29",
    "2": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Inception",
    "zweite": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Inception",
    "3": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Shutter%20Island%20%28film%29",
    "dritte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Shutter%20Island%20%28film%29",
    "4": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Departed%20Unter%20Feinden",
    "vierte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Departed%20Unter%20Feinden",
    "5": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Wolf%20of%20Wall%20Street",
    "fünfte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Wolf%20of%20Wall%20Street"
  },
  "Julia Roberts": {
    "1": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Pretty%20Woman",
    "erste": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Pretty%20Woman",
    "2": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Notting%20Hill%20%28Film%29",
    "zweite": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Notting%20Hill%20%28Film%29",
    "3": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Ocean%E2%80%99s%20Eleven",
    "dritte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Ocean%E2%80%99s%20Eleven",
    "4": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Eat%20Pray%20Love",
    "vierte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Eat%20Pray%20Love",
    "5": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Erin%20Brockovich%20%28Film%29",
    "fünfte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Erin%20Brockovich%20%28Film%29"
  },
  "Pablo Picasso": {
    "1": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Les%20Demoiselles%20d%E2%80%99Avignon",
    "erste": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Les%20Demoiselles%20d%E2%80%99Avignon",
    "2": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Guernica%20%28Bild%29",
    "zweite": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Guernica%20%28Bild%29",
    "3": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Le%20R%C3%AAve%20Picasso",
    "dritte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Le%20R%C3%AAve%20Picasso",
    "4": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Gar%C3%A7on%20%C3%A0%20la%20pipe",
    "vierte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Gar%C3%A7on%20%C3%A0%20la%20pipe",
    "5": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Die%20drei%20T%C3%A4nzer%20Picasso",
    "fünfte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Die%20drei%20T%C3%A4nzer%20Picasso"
  },
  "Leonardo da Vinci": {
    "1": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Mona%20Lisa",
    "erste": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Mona%20Lisa",
    "2": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Das%20Abendmahl%20Leonardo",
    "zweite": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Das%20Abendmahl%20Leonardo",
    "3": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Vitruvianischer%20Mensch",
    "dritte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Vitruvianischer%20Mensch",
    "4": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Salvator%20mundi%20Leonardo",
    "vierte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Salvator%20mundi%20Leonardo",
    "5": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Selbstbildnis%20Leonardo%20da%20Vinci",
    "fünfte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Selbstbildnis%20Leonardo%20da%20Vinci"
  },
  "Stephen King": {
    "1": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Es%20%28Roman%29",
    "erste": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Es%20%28Roman%29",
    "2": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Shining%20%28Roman%29",
    "zweite": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Shining%20%28Roman%29",
    "3": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Green%20Mile%20%28Roman%29",
    "dritte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=The%20Green%20Mile%20%28Roman%29",
    "4": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=1408%20Stephen%20King%20Kurzgeschichte",
    "vierte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=1408%20Stephen%20King%20Kurzgeschichte",
    "5": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Carrie%20%28Roman%29",
    "fünfte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Carrie%20%28Roman%29"
  },
  "William Shakespeare": {
    "1": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Romeo%20und%20Julia",
    "erste": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Romeo%20und%20Julia",
    "2": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Hamlet",
    "zweite": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Hamlet",
    "3": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Othello%20Shakespeare",
    "dritte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Othello%20Shakespeare",
    "4": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Macbeth",
    "vierte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Macbeth",
    "5": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Ein%20Sommernachtstraum",
    "fünfte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Ein%20Sommernachtstraum"
  },
  "Santiago Calatrava": {
    "1": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Puente%20del%20Alamillo",
    "erste": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Puente%20del%20Alamillo",
    "2": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Brookfield%20Place%20Toronto",
    "zweite": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Brookfield%20Place%20Toronto",
    "3": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Ciudad%20de%20las%20Artes%20y%20las%20Ciencias",
    "dritte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Ciudad%20de%20las%20Artes%20y%20las%20Ciencias",
    "4": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Olympiastadion%20Athen",
    "vierte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Olympiastadion%20Athen",
    "5": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Milwaukee%20Art%20Museum",
    "fünfte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Milwaukee%20Art%20Museum"
  },
  "Gustave Eiffel": {
    "1": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Freiheitsstatue",
    "erste": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Freiheitsstatue",
    "2": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Eiffelturm",
    "zweite": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Eiffelturm",
    "3": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Passerelle%20Eiffel%20Bordeaux",
    "dritte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Passerelle%20Eiffel%20Bordeaux",
    "4": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Budapest%20Nyugati%20p%C3%A1lyaudvar",
    "vierte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Budapest%20Nyugati%20p%C3%A1lyaudvar",
    "5": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Ponte%20Maria%20Pia",
    "fünfte": "https://de.wikipedia.org/wiki/Special:Search?go=Go&search=Ponte%20Maria%20Pia"
  }
};
