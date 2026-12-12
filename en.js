const artistKeywords = {
  "Freddy Mercury": [
    "singer"
  ],
  "Frank Sinatra": [
    "2 singers",
    "two singers"
  ],
  "Leonardo Di Caprio": [
    "actor"
  ],
  "Julia Roberts": [
    "actress"
  ],
  "Pablo Picasso": [
    "painter"
  ],
  "Leonardo da Vinci": [
    "2 painters",
    "two painters"
  ],
  "Stephen King": [
    "writer"
  ],
  "William Shakespeare": [
    "2 writers",
    "two writers"
  ],
  "Santiago Calatrava": [
    "engineer"
  ],
  "Gustave Eiffel": [
    "2 engineers",
    "two engineers"
  ]
};
const works = {
  "Freddy Mercury": {
    "1st": "https://en.wikipedia.org/wiki/Bohemian_Rhapsody",
    "2nd": "https://en.wikipedia.org/wiki/Don%27t_Stop_Me_Now",
    "3rd": "https://en.wikipedia.org/wiki/We_Are_the_Champions",
    "4th": "https://en.wikipedia.org/wiki/Killer_Queen",
    "5th": "https://en.wikipedia.org/wiki/The_Show_Must_Go_On",
    "first": "https://en.wikipedia.org/wiki/Bohemian_Rhapsody",
    "second": "https://en.wikipedia.org/wiki/Don%27t_Stop_Me_Now",
    "third": "https://en.wikipedia.org/wiki/We_Are_the_Champions",
    "fourth": "https://en.wikipedia.org/wiki/Killer_Queen",
    "fifth": "https://en.wikipedia.org/wiki/The_Show_Must_Go_On"
  },
  "Frank Sinatra": {
    "1st": "https://en.wikipedia.org/wiki/Fly_Me_to_the_Moon",
    "2nd": "https://en.wikipedia.org/wiki/Theme_from_New_York,_New_York",
    "3rd": "https://en.wikipedia.org/wiki/Let_It_Snow!_Let_It_Snow!_Let_It_Snow!",
    "4th": "https://en.wikipedia.org/wiki/My_Way",
    "5th": "https://en.wikipedia.org/wiki/The_Girl_from_Ipanema",
    "first": "https://en.wikipedia.org/wiki/Fly_Me_to_the_Moon",
    "second": "https://en.wikipedia.org/wiki/New_York,_New_York_(song)",
    "third": "https://en.wikipedia.org/wiki/Let_It_Snow!_Let_It_Snow!_Let_It_Snow!",
    "fourth": "https://en.wikipedia.org/wiki/My_Way",
    "fifth": "https://en.wikipedia.org/wiki/The_Girl_from_Ipanema"
  },
  "Leonardo Di Caprio": {
    "1st": "https://en.wikipedia.org/wiki/Titanic_(1997_film)",
    "2nd": "https://en.wikipedia.org/wiki/Inception",
    "3rd": "https://en.wikipedia.org/wiki/Shutter_Island",
    "4th": "https://en.wikipedia.org/wiki/The_Departed",
    "5th": "https://en.wikipedia.org/wiki/The_Wolf_of_Wall_Street_(2013_film)",
    "first": "https://en.wikipedia.org/wiki/Titanic_(1997_film)",
    "second": "https://en.wikipedia.org/wiki/Inception",
    "third": "https://en.wikipedia.org/wiki/Shutter_Island",
    "fourth": "https://en.wikipedia.org/wiki/The_Departed",
    "fifth": "https://en.wikipedia.org/wiki/The_Wolf_of_Wall_Street_(2013_film)"
  },
  "Julia Roberts": {
    "1st": "https://en.wikipedia.org/wiki/Pretty_Woman",
    "2nd": "https://en.wikipedia.org/wiki/Notting_Hill_(film)",
    "3rd": "https://en.wikipedia.org/wiki/Ocean%27s_Eleven",
    "4th": "https://en.wikipedia.org/wiki/Eat_Pray_Love",
    "5th": "https://en.wikipedia.org/wiki/Erin_Brockovich_(film)",
    "first": "https://en.wikipedia.org/wiki/Pretty_Woman",
    "second": "https://en.wikipedia.org/wiki/Notting_Hill_(film)",
    "third": "https://en.wikipedia.org/wiki/Ocean%27s_Eleven",
    "fourth": "https://en.wikipedia.org/wiki/Eat_Pray_Love",
    "fifth": "https://en.wikipedia.org/wiki/Erin_Brockovich_(film)"
  },
  "Pablo Picasso": {
    "1st": "https://en.wikipedia.org/wiki/Les_Demoiselles_d%27Avignon",
    "2nd": "https://en.wikipedia.org/wiki/Guernica_(Picasso)",
    "3rd": "https://en.wikipedia.org/wiki/Le_R%C3%AAve_(Picasso)",
    "4th": "https://en.wikipedia.org/wiki/Gar%C3%A7on_%C3%A0_la_pipe",
    "5th": "https://en.wikipedia.org/wiki/Three_Dancers",
    "first": "https://en.wikipedia.org/wiki/Les_Demoiselles_d%27Avignon",
    "second": "https://en.wikipedia.org/wiki/Guernica_(Picasso)",
    "third": "https://en.wikipedia.org/wiki/Le_R%C3%AAve_(Picasso)",
    "fourth": "https://en.wikipedia.org/wiki/Gar%C3%A7on_%C3%A0_la_pipe",
    "fifth": "https://en.wikipedia.org/wiki/Three_Dancers"
  },
  "Leonardo da Vinci": {
    "1st": "https://en.wikipedia.org/wiki/Mona_Lisa",
    "2nd": "https://en.wikipedia.org/wiki/The_Last_Supper_(Leonardo)",
    "3rd": "https://en.wikipedia.org/wiki/Vitruvian_Man",
    "4th": "https://en.wikipedia.org/wiki/Salvator_Mundi_(Leonardo)",
    "5th": "https://en.wikipedia.org/wiki/Self-portrait_(Leonardo)",
    "first": "https://en.wikipedia.org/wiki/Mona_Lisa",
    "second": "https://en.wikipedia.org/wiki/The_Last_Supper_(Leonardo)",
    "third": "https://en.wikipedia.org/wiki/Vitruvian_Man",
    "fourth": "https://en.wikipedia.org/wiki/Salvator_Mundi",
    "fifth": "https://en.wikipedia.org/wiki/Self-portrait_(Leonardo)"
  },
  "Stephen King": {
    "1st": "https://en.wikipedia.org/wiki/It_(novel)",
    "2nd": "https://en.wikipedia.org/wiki/The_Shining_(novel)",
    "3rd": "https://en.wikipedia.org/wiki/The_Green_Mile_(novel)",
    "4th": "https://en.wikipedia.org/wiki/1408_(short_story)",
    "5th": "https://en.wikipedia.org/wiki/Carrie_(novel)",
    "first": "https://en.wikipedia.org/wiki/It_(novel)",
    "second": "https://en.wikipedia.org/wiki/The_Shining_(novel)",
    "third": "https://en.wikipedia.org/wiki/The_Green_Mile_(novel)",
    "fourth": "https://en.wikipedia.org/wiki/1408_(short_story)",
    "fifth": "https://en.wikipedia.org/wiki/Carrie_(novel)"
  },
  "William Shakespeare": {
    "1st": "https://en.wikipedia.org/wiki/Hamlet",
    "2nd": "https://en.wikipedia.org/wiki/Macbeth",
    "3rd": "https://en.wikipedia.org/wiki/Romeo_and_Juliet",
    "4th": "https://en.wikipedia.org/wiki/Othello",
    "5th": "https://en.wikipedia.org/wiki/King_Lear",
    "first": "https://en.wikipedia.org/wiki/Hamlet",
    "second": "https://en.wikipedia.org/wiki/Macbeth",
    "third": "https://en.wikipedia.org/wiki/Romeo_and_Juliet",
    "fourth": "https://en.wikipedia.org/wiki/Othello",
    "fifth": "https://en.wikipedia.org/wiki/King_Lear"
  },
  "Santiago Calatrava": {
    "1st": "https://en.wikipedia.org/wiki/Alamillo_Bridge",
    "2nd": "https://en.wikipedia.org/wiki/Brookfield_Place_(Toronto)",
    "3rd": "https://en.wikipedia.org/wiki/City_of_Arts_and_Sciences",
    "4th": "https://en.wikipedia.org/wiki/Olympic_Stadium_(Athens)",
    "5th": "https://en.wikipedia.org/wiki/Milwaukee_Art_Museum",
    "first": "https://en.wikipedia.org/wiki/Alamillo_Bridge",
    "second": "https://en.wikipedia.org/wiki/Brookfield_Place_(Toronto)",
    "third": "https://en.wikipedia.org/wiki/City_of_Arts_and_Sciences",
    "fourth": "https://en.wikipedia.org/wiki/Olympic_Stadium_(Athens)",
    "fifth": "https://en.wikipedia.org/wiki/Milwaukee_Art_Museum"
  },
  "Gustave Eiffel": {
    "1st": "https://en.wikipedia.org/wiki/Statue_of_Liberty",
    "2nd": "https://en.wikipedia.org/wiki/Eiffel_Tower",
    "3rd": "https://fr.wikipedia.org/wiki/Passerelle_Eiffel",
    "4th": "https://en.wikipedia.org/wiki/Budapest_Nyugati_station",
    "5th": "https://en.wikipedia.org/wiki/Maria_Pia_Bridge",
    "first": "https://en.wikipedia.org/wiki/Statue_of_Liberty",
    "second": "https://en.wikipedia.org/wiki/Eiffel_Tower",
    "third": "https://fr.wikipedia.org/wiki/Passerelle_Eiffel",
    "fourth": "https://en.wikipedia.org/wiki/Budapest_Nyugati_station",
    "fifth": "https://en.wikipedia.org/wiki/Maria_Pia_Bridge"
  }
};
