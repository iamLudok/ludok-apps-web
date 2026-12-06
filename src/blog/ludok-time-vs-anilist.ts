// Ludok Time frente a AniList: el anime, dentro o fuera de una app solo de anime.
import type { Post } from './types';

const post: Post = {
  slug: 'ludok-time-vs-anilist',
  app: 'time',
  rival: 'AniList',
  date: '2026-11-28',
  text: {
    es: {
      title: 'Ludok Time vs AniList: tu anime junto al resto de tus series',
      description:
        'AniList es la referencia para seguir anime y manga; Ludok Time lleva el anime junto a tus series, películas y libros, sin cuenta. Qué hace cada una y cuándo te conviene la otra.',
      lead: 'AniList es la casa de quien vive el anime: cada temporada al detalle, la tabla de estrenos de cada season, puntuaciones de la comunidad y el manga en el mismo sitio. Ludok Time no es una app de anime, pero si el anime es una parte más de lo que ves, lo lleva junto a todo lo demás, sin cuenta.',
      table: [
        { feature: 'Qué sigue', ludok: 'Series (anime incluido), películas y libros', rival: 'Anime y manga' },
        { feature: 'Cuenta', ludok: 'No hace falta', rival: 'Obligatoria para llevar tu lista' },
        { feature: 'Dónde están tus datos', ludok: 'En tu móvil', rival: 'En sus servidores' },
        { feature: 'Datos de las series', ludok: 'TMDB: cada anime es una serie con sus temporadas', rival: 'Los suyos: cada temporada es una entrada aparte' },
        { feature: 'Manga', ludok: 'No, por ahora', rival: 'Sí' },
        { feature: 'Próximos episodios', ludok: 'Sí, junto al resto de tus series', rival: 'Sí, y el calendario de cada temporada' },
        { feature: 'Comunidad', ludok: 'No', rival: 'Sí: puntuaciones, reseñas y foros' },
        { feature: 'Precio', ludok: 'Gratis, paga lo que quieras', rival: 'Gratis' },
        { feature: 'Cómo se usa', ludok: 'App de Android', rival: 'Web y apps de terceros' },
      ],
      sections: [
        {
          title: 'Una app de anime frente a una app para todo',
          body: [
            'AniList está hecha solo para anime y manga, y se nota: tiene la ficha de cada temporada y de cada cour, el estudio, la tabla de la temporada que empieza, las puntuaciones de la comunidad y un perfil con tus estadísticas. Se usa desde la web o desde apps de terceros, como AniHyou, que se conectan a tu cuenta.',
            'Ludok Time es para todo lo que ves y lees: series, películas y libros. El anime entra como cualquier otra serie, con los datos de TMDB, y lo ves en la misma biblioteca que tu serie de Netflix o el libro que tienes a medias.',
          ],
        },
        {
          title: 'Pensada para que el anime no se pierda',
          body: [
            'Las recomendaciones de cada ficha se filtran por idioma original, para que un anime no te recomiende series occidentales solo porque comparten género. En Estadísticas ves el tiempo que llevas por idioma original, así que sabes cuántas horas llevas en japonés.',
            'En «Mis plataformas» puedes marcar Crunchyroll y el resto de servicios que tienes, y cada ficha te dice dónde verla en España. Próximos te avisa de cuándo sale el siguiente episodio de los anime que sigues, mezclados con tus demás series por fecha.',
          ],
        },
        {
          title: 'Lo que Ludok Time no tiene',
          body: [
            'No lleva manga: se quitó en noviembre de 2026 hasta pensarlo mejor (el que ya estaba apuntado no se borró). Como usa TMDB, cada anime es una serie con sus temporadas, y no siempre coincide con cómo lo cuenta la comunidad del anime, donde cada temporada o cour es una entrada aparte.',
            'Tampoco hay puntuaciones de la comunidad, ni tabla de la temporada, ni foros, ni importa tu lista de AniList: se monta a mano. Para buscar hace falta una clave gratuita de la API de TMDB, y la app es solo para Android y en castellano.',
          ],
        },
        {
          title: '¿Cuál te conviene?',
          body: [
            'Si ves mucho anime, lees manga o te gusta seguir cada temporada al día con la comunidad, AniList es mejor herramienta.',
            'Si el anime es una parte de lo que ves, junto a series, películas y libros, y prefieres no tener otra cuenta más, Ludok Time lo junta todo en una app, con tus datos en tu móvil.',
          ],
        },
      ],
      sources: [
        { label: 'AniList', href: 'https://anilist.co/' },
        { label: 'AniHyou, un cliente de AniList para Android', href: 'https://github.com/axiel7/AniHyou-android' },
        { label: 'Ludok Time en GitHub', href: 'https://github.com/iamLudok/Ludok-time' },
      ],
    },
    en: {
      title: 'Ludok Time vs AniList: your anime next to the rest of your shows',
      description:
        'AniList is the go-to place to track anime and manga; Ludok Time keeps anime next to your TV shows, movies and books, with no account. What each one does and when the other one suits you better.',
      lead: 'AniList is home for people who live anime: every season in detail, the chart of each season’s new shows, community scores and manga in the same place. Ludok Time is not an anime app, but if anime is just one more part of what you watch, it tracks it next to everything else, with no account.',
      table: [
        { feature: 'What it tracks', ludok: 'TV shows (anime included), movies and books', rival: 'Anime and manga' },
        { feature: 'Account', ludok: 'Not needed', rival: 'Required to keep your list' },
        { feature: 'Where your data is', ludok: 'On your phone', rival: 'On their servers' },
        { feature: 'Show data', ludok: 'TMDB: each anime is one show with its seasons', rival: 'Its own: each season is a separate entry' },
        { feature: 'Manga', ludok: 'No, for now', rival: 'Yes' },
        { feature: 'Upcoming episodes', ludok: 'Yes, next to the rest of your shows', rival: 'Yes, plus each season’s calendar' },
        { feature: 'Community', ludok: 'No', rival: 'Yes: scores, reviews and forums' },
        { feature: 'Price', ludok: 'Free, pay what you want', rival: 'Free' },
        { feature: 'How you use it', ludok: 'Android app', rival: 'Web and third-party apps' },
      ],
      sections: [
        {
          title: 'An anime app versus an app for everything',
          body: [
            'AniList is made only for anime and manga, and it shows: it has a page for each season and each cour, the studio, the chart for the season that is starting, community scores and a profile with your stats. You use it on the web or through third-party apps, such as AniHyou, that connect to your account.',
            'Ludok Time is for everything you watch and read: TV shows, movies and books. Anime comes in like any other show, with TMDB data, and you see it in the same library as your Netflix show or the book you are halfway through.',
          ],
        },
        {
          title: 'Built so anime does not get lost',
          body: [
            'The recommendations on each title are filtered by original language, so an anime does not recommend Western shows just because they share a genre. In Stats you see your time by original language, so you know how many hours you have watched in Japanese.',
            'In “My platforms” you can pick Crunchyroll and the other services you have, and each title tells you where to watch it in Spain. Upcoming tells you when the next episode of the anime you follow comes out, mixed in by date with your other shows.',
          ],
        },
        {
          title: 'What Ludok Time does not have',
          body: [
            'It does not track manga: that was removed in November 2026 until it is better thought out (manga already logged was not deleted). Since it uses TMDB, each anime is one show with its seasons, which does not always match how the anime community counts them, where each season or cour is a separate entry.',
            'There are no community scores, no season chart, no forums, and it does not import your AniList list: you rebuild it by hand. Searching needs a free TMDB API key, and the app is Android only, with a Spanish interface.',
          ],
        },
        {
          title: 'Which one suits you?',
          body: [
            'If you watch a lot of anime, read manga or like following every season as it airs with the community, AniList is the better tool.',
            'If anime is one part of what you watch, next to TV shows, movies and books, and you would rather not have yet another account, Ludok Time brings it all together in one app, with your data on your phone.',
          ],
        },
      ],
      sources: [
        { label: 'AniList', href: 'https://anilist.co/' },
        { label: 'AniHyou, an AniList client for Android', href: 'https://github.com/axiel7/AniHyou-android' },
        { label: 'Ludok Time on GitHub', href: 'https://github.com/iamLudok/Ludok-time' },
      ],
    },
  },
};

export default post;
