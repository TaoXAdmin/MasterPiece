const artistKeywords = {
  "Freddy Mercury": [
    "cantante"
  ],
  "Frank Sinatra": [
    "2 cantantes",
    "dos cantantes"
  ],
  "Leonardo Di Caprio": [
    "actor"
  ],
  "Julia Roberts": [
    "actriz"
  ],
  "Pablo Picasso": [
    "pintor"
  ],
  "Leonardo da Vinci": [
    "2 pintores",
    "dos pintores"
  ],
  "Stephen King": [
    "escritor"
  ],
  "William Shakespeare": [
    "2 escritores",
    "dos escritores"
  ],
  "Santiago Calatrava": [
    "ingeniero"
  ],
  "Gustave Eiffel": [
    "2 ingenieros",
    "dos ingenieros"
  ]
};
const works = {
  "Freddy Mercury": {
    "1st": "https://es.wikipedia.org/wiki/Bohemian_Rhapsody",
    "2nd": "https://es.wikipedia.org/wiki/Don%27t_Stop_Me_Now",
    "3rd": "https://es.wikipedia.org/wiki/We_Are_the_Champions",
    "4th": "https://es.wikipedia.org/wiki/Killer_Queen",
    "5th": "https://es.wikipedia.org/wiki/The_Show_Must_Go_On_(canci%C3%B3n_de_Queen)",
    "primero": "https://es.wikipedia.org/wiki/Bohemian_Rhapsody",
    "primera": "https://es.wikipedia.org/wiki/Bohemian_Rhapsody",
    "segundo": "https://es.wikipedia.org/wiki/Don%27t_Stop_Me_Now",
    "segunda": "https://es.wikipedia.org/wiki/Don%27t_Stop_Me_Now",
    "tercero": "https://es.wikipedia.org/wiki/We_Are_the_Champions",
    "tercera": "https://es.wikipedia.org/wiki/We_Are_the_Champions",
    "cuarto": "https://es.wikipedia.org/wiki/Killer_Queen",
    "cuarta": "https://es.wikipedia.org/wiki/Killer_Queen",
    "quinto": "https://es.wikipedia.org/wiki/The_Show_Must_Go_On_(canci%C3%B3n_de_Queen)",
    "quinta": "https://es.wikipedia.org/wiki/The_Show_Must_Go_On_(canci%C3%B3n_de_Queen)"
  },
  "Frank Sinatra": {
    "1st": "https://es.wikipedia.org/wiki/Fly_Me_to_the_Moon",
    "2nd": "https://es.wikipedia.org/wiki/New_York,_New_York_(canción)",
    "3rd": "https://en.wikipedia.org/wiki/Let_It_Snow!_Let_It_Snow!_Let_It_Snow!",
    "4th": "https://es.wikipedia.org/wiki/My_Way_(Comme_d%27habitude)",
    "5th": "https://es.wikipedia.org/wiki/Garota_de_Ipanema",
    "primero": "https://es.wikipedia.org/wiki/Fly_Me_to_the_Moon",
    "primera": "https://es.wikipedia.org/wiki/Fly_Me_to_the_Moon",
    "segundo": "https://es.wikipedia.org/wiki/New_York,_New_York_(canción)",
    "segunda": "https://es.wikipedia.org/wiki/New_York,_New_York_(canción)",
    "tercero": "https://en.wikipedia.org/wiki/Let_It_Snow!_Let_It_Snow!_Let_It_Snow!",
    "tercera": "https://en.wikipedia.org/wiki/Let_It_Snow!_Let_It_Snow!_Let_It_Snow!",
    "cuarto": "https://es.wikipedia.org/wiki/My_Way_(Comme_d%27habitude)",
    "cuarta": "https://es.wikipedia.org/wiki/My_Way_(Comme_d%27habitude)",
    "quinto": "https://es.wikipedia.org/wiki/Garota_de_Ipanema",
    "quinta": "https://es.wikipedia.org/wiki/Garota_de_Ipanema"
  },
  "Leonardo Di Caprio": {
    "1st": "https://es.wikipedia.org/wiki/Titanic_(película_de_1997)",
    "2nd": "https://es.wikipedia.org/wiki/Origen_(película)",
    "3rd": "https://es.wikipedia.org/wiki/La_isla_siniestra",
    "4th": "https://es.wikipedia.org/wiki/The_Departed",
    "5th": "https://es.wikipedia.org/wiki/El_lobo_de_Wall_Street",
    "primero": "https://es.wikipedia.org/wiki/Titanic_(película_de_1997)",
    "primera": "https://es.wikipedia.org/wiki/Titanic_(película_de_1997)",
    "segundo": "https://es.wikipedia.org/wiki/Origen_(película)",
    "segunda": "https://es.wikipedia.org/wiki/Origen_(película)",
    "tercero": "https://es.wikipedia.org/wiki/La_isla_siniestra",
    "tercera": "https://es.wikipedia.org/wiki/La_isla_siniestra",
    "cuarto": "https://es.wikipedia.org/wiki/The_Departed",
    "cuarta": "https://es.wikipedia.org/wiki/The_Departed",
    "quinto": "https://es.wikipedia.org/wiki/El_lobo_de_Wall_Street",
    "quinta": "https://es.wikipedia.org/wiki/El_lobo_de_Wall_Street"
  },
  "Julia Roberts": {
    "1st": "https://es.wikipedia.org/wiki/Mujer_bonita",
    "2nd": "https://es.wikipedia.org/wiki/Notting_Hill_(pel%C3%ADcula)",
    "3rd": "https://es.wikipedia.org/wiki/Ocean%27s_Eleven_(pel%C3%ADcula_de_2001)",
    "4th": "https://es.wikipedia.org/wiki/Come,_reza,_ama",
    "5th": "https://es.wikipedia.org/wiki/Erin_Brockovich_(pel%C3%ADcula)",
    "primero": "https://es.wikipedia.org/wiki/Mujer_bonita",
    "primera": "https://es.wikipedia.org/wiki/Mujer_bonita",
    "segundo": "https://es.wikipedia.org/wiki/Notting_Hill_(pel%C3%ADcula)",
    "segunda": "https://es.wikipedia.org/wiki/Notting_Hill_(pel%C3%ADcula)",
    "tercero": "https://es.wikipedia.org/wiki/Ocean%27s_Eleven_(pel%C3%ADcula_de_2001)",
    "tercera": "https://es.wikipedia.org/wiki/Ocean%27s_Eleven_(pel%C3%ADcula_de_2001)",
    "cuarto": "https://es.wikipedia.org/wiki/Come,_reza,_ama",
    "cuarta": "https://es.wikipedia.org/wiki/Come,_reza,_ama",
    "quinto": "https://es.wikipedia.org/wiki/Erin_Brockovich_(pel%C3%ADcula)",
    "quinta": "https://es.wikipedia.org/wiki/Erin_Brockovich_(pel%C3%ADcula)"
  },
  "Pablo Picasso": {
    "1st": "https://es.wikipedia.org/wiki/Las_señoritas_de_Avignon",
    "2nd": "https://es.wikipedia.org/wiki/Guernica_(cuadro)",
    "3rd": "https://es.wikipedia.org/wiki/El_sueño_(Picasso)",
    "4th": "https://es.wikipedia.org/wiki/Garçon_à_la_pipe",
    "5th": "https://es.wikipedia.org/wiki/La_danza",
    "primero": "https://es.wikipedia.org/wiki/Las_señoritas_de_Avignon",
    "primera": "https://es.wikipedia.org/wiki/Las_señoritas_de_Avignon",
    "segundo": "https://es.wikipedia.org/wiki/Guernica_(cuadro)",
    "segunda": "https://es.wikipedia.org/wiki/Guernica_(cuadro)",
    "tercero": "https://es.wikipedia.org/wiki/El_sueño_(Picasso)",
    "tercera": "https://es.wikipedia.org/wiki/El_sueño_(Picasso)",
    "cuarto": "https://es.wikipedia.org/wiki/Garçon_à_la_pipe",
    "cuarta": "https://es.wikipedia.org/wiki/Garçon_à_la_pipe",
    "quinto": "https://es.wikipedia.org/wiki/La_danza",
    "quinta": "https://es.wikipedia.org/wiki/La_danza"
  },
  "Leonardo da Vinci": {
    "1st": "https://es.wikipedia.org/wiki/Mona_Lisa",
    "2nd": "https://es.wikipedia.org/wiki/La_Última_Cena_(Leonardo)",
    "3rd": "https://es.wikipedia.org/wiki/Hombre_de_Vitruvio",
    "4th": "https://es.wikipedia.org/wiki/Salvator_Mundi_(Leonardo_da_Vinci)",
    "5th": "https://es.wikipedia.org/wiki/Autorretrato_(Leonardo)",
    "primero": "https://es.wikipedia.org/wiki/Mona_Lisa",
    "primera": "https://es.wikipedia.org/wiki/Mona_Lisa",
    "segundo": "https://es.wikipedia.org/wiki/La_Última_Cena_(Leonardo)",
    "segunda": "https://es.wikipedia.org/wiki/La_Última_Cena_(Leonardo)",
    "tercero": "https://es.wikipedia.org/wiki/Hombre_de_Vitruvio",
    "tercera": "https://es.wikipedia.org/wiki/Hombre_de_Vitruvio",
    "cuarto": "https://es.wikipedia.org/wiki/Salvator_Mundi_(Leonardo_da_Vinci)",
    "cuarta": "https://es.wikipedia.org/wiki/Salvator_Mundi_(Leonardo_da_Vinci)",
    "quinto": "https://es.wikipedia.org/wiki/Autorretrato_(Leonardo)",
    "quinta": "https://es.wikipedia.org/wiki/Autorretrato_(Leonardo)"
  },
  "Stephen King": {
    "1st": "https://es.wikipedia.org/wiki/It_(novela)",
    "2nd": "https://es.wikipedia.org/wiki/El_resplandor_(novela)",
    "3rd": "https://es.wikipedia.org/wiki/La_milla_verde_(novela)",
    "4th": "https://es.wikipedia.org/wiki/1408_(relato_corto)",
    "5th": "https://es.wikipedia.org/wiki/Carrie_(novela)",
    "primero": "https://es.wikipedia.org/wiki/It_(novela)",
    "primera": "https://es.wikipedia.org/wiki/It_(novela)",
    "segundo": "https://es.wikipedia.org/wiki/El_resplandor_(novela)",
    "segunda": "https://es.wikipedia.org/wiki/El_resplandor_(novela)",
    "tercero": "https://es.wikipedia.org/wiki/La_milla_verde_(novela)",
    "tercera": "https://es.wikipedia.org/wiki/La_milla_verde_(novela)",
    "cuarto": "https://es.wikipedia.org/wiki/1408_(relato_corto)",
    "cuarta": "https://es.wikipedia.org/wiki/1408_(relato_corto)",
    "quinto": "https://es.wikipedia.org/wiki/Carrie_(novela)",
    "quinta": "https://es.wikipedia.org/wiki/Carrie_(novela)"
  },
  "William Shakespeare": {
    "1st": "https://es.wikipedia.org/wiki/Romeo_y_Julieta",
    "2nd": "https://es.wikipedia.org/wiki/Hamlet",
    "3rd": "https://es.wikipedia.org/wiki/Otelo",
    "4th": "https://es.wikipedia.org/wiki/Macbeth",
    "5th": "https://es.wikipedia.org/wiki/El_sueño_de_una_noche_de_verano",
    "primero": "https://es.wikipedia.org/wiki/Romeo_y_Julieta",
    "primera": "https://es.wikipedia.org/wiki/Romeo_y_Julieta",
    "segundo": "https://es.wikipedia.org/wiki/Hamlet",
    "segunda": "https://es.wikipedia.org/wiki/Hamlet",
    "tercero": "https://es.wikipedia.org/wiki/Otelo",
    "tercera": "https://es.wikipedia.org/wiki/Otelo",
    "cuarto": "https://es.wikipedia.org/wiki/Macbeth",
    "cuarta": "https://es.wikipedia.org/wiki/Macbeth",
    "quinto": "https://es.wikipedia.org/wiki/El_sueño_de_una_noche_de_verano",
    "quinta": "https://es.wikipedia.org/wiki/El_sueño_de_una_noche_de_verano"
  },
  "Santiago Calatrava": {
    "1st": "https://es.wikipedia.org/wiki/Puente_del_Alamillo_(Sevilla)",
    "2nd": "https://es.wikipedia.org/wiki/Brookfield_Place",
    "3rd": "https://es.wikipedia.org/wiki/Ciudad_de_las_Artes_y_las_Ciencias",
    "4th": "https://es.wikipedia.org/wiki/Estadio_Ol%C3%ADmpico_de_Atenas",
    "5th": "https://es.wikipedia.org/wiki/Museo_de_Arte_de_Milwaukee",
    "primero": "https://es.wikipedia.org/wiki/Puente_del_Alamillo_(Sevilla)",
    "primera": "https://es.wikipedia.org/wiki/Puente_del_Alamillo_(Sevilla)",
    "segundo": "https://es.wikipedia.org/wiki/Brookfield_Place",
    "segunda": "https://es.wikipedia.org/wiki/Brookfield_Place",
    "tercero": "https://es.wikipedia.org/wiki/Ciudad_de_las_Artes_y_las_Ciencias",
    "tercera": "https://es.wikipedia.org/wiki/Ciudad_de_las_Artes_y_las_Ciencias",
    "cuarto": "https://es.wikipedia.org/wiki/Estadio_Ol%C3%ADmpico_de_Atenas",
    "cuarta": "https://es.wikipedia.org/wiki/Estadio_Ol%C3%ADmpico_de_Atenas",
    "quinto": "https://es.wikipedia.org/wiki/Museo_de_Arte_de_Milwaukee",
    "quinta": "https://es.wikipedia.org/wiki/Museo_de_Arte_de_Milwaukee"
  },
  "Gustave Eiffel": {
    "1st": "https://es.wikipedia.org/wiki/Estatua_de_la_Libertad",
    "2nd": "https://es.wikipedia.org/wiki/Torre_Eiffel",
    "3rd": "https://es.wikipedia.org/wiki/Pasarela_Eiffel",
    "4th": "https://es.wikipedia.org/wiki/Estaci%C3%B3n_Budapest-Nyugati",
    "5th": "https://es.wikipedia.org/wiki/Puente_Mar%C3%ADa_P%C3%ADa",
    "primero": "https://es.wikipedia.org/wiki/Estatua_de_la_Libertad",
    "primera": "https://es.wikipedia.org/wiki/Estatua_de_la_Libertad",
    "segundo": "https://es.wikipedia.org/wiki/Torre_Eiffel",
    "segunda": "https://es.wikipedia.org/wiki/Torre_Eiffel",
    "tercero": "https://es.wikipedia.org/wiki/Pasarela_Eiffel",
    "tercera": "https://es.wikipedia.org/wiki/Pasarela_Eiffel",
    "cuarto": "https://es.wikipedia.org/wiki/Estaci%C3%B3n_Budapest-Nyugati",
    "cuarta": "https://es.wikipedia.org/wiki/Estaci%C3%B3n_Budapest-Nyugati",
    "quinto": "https://es.wikipedia.org/wiki/Puente_Mar%C3%ADa_P%C3%ADa",
    "quinta": "https://es.wikipedia.org/wiki/Puente_Mar%C3%ADa_P%C3%ADa"
  }
};
