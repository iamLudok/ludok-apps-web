// Ludok Time frente a Letterboxd: el diario de películas con comunidad.
import type { Post } from './types';

const post: Post = {
  slug: 'ludok-time-vs-letterboxd',
  app: 'time',
  rival: 'Letterboxd',
  date: '2026-11-28',
  text: {
    es: {
      title: 'Ludok Time vs Letterboxd: tu diario de películas, sin cuenta',
      description:
        'Letterboxd es la red social del cine; Ludok Time, un diario privado de películas, series y libros. Qué hace cada una, qué cuesta y cuándo te conviene la otra.',
      lead: 'Letterboxd es el sitio donde medio mundo apunta, puntúa y comenta las películas que ve. Ludok Time hace la parte de apuntar y puntuar, añade series y libros, y se queda todo en tu móvil. Lo que no tiene es la parte social.',
      table: [
        { feature: 'Qué sigue', ludok: 'Películas, series y libros', rival: 'Películas' },
        { feature: 'Cuenta', ludok: 'No hace falta', rival: 'Obligatoria' },
        { feature: 'Dónde están tus datos', ludok: 'En tu móvil', rival: 'En sus servidores' },
        { feature: 'Diario y revisionados', ludok: 'Sí, con la fecha de cada vez', rival: 'Sí' },
        { feature: 'Reseñas, listas y seguidores', ludok: 'No', rival: 'Sí: es su punto fuerte' },
        { feature: 'Estadísticas', ludok: 'Gratis', rival: 'Con Pro o Patron' },
        { feature: 'Dónde verla', ludok: 'Gratis (datos de JustWatch, en España)', rival: 'Filtros y avisos de JustWatch con Pro' },
        { feature: 'Precio', ludok: 'Gratis, paga lo que quieras', rival: 'Gratis con anuncios; Pro 18,99 $/año y Patron 48,99 $/año (App Store EE. UU.)' },
        { feature: 'Plataformas', ludok: 'Android', rival: 'Web, Android e iPhone' },
      ],
      sections: [
        {
          title: 'Dos ideas distintas',
          body: [
            'Letterboxd es una red social: tu diario es público por defecto, escribes reseñas, haces listas, sigues a gente y ves qué opinan de cada película. Mucha gente lo usa más para leer a otros que para apuntar lo suyo.',
            'Ludok Time es un diario privado. Apuntas qué has visto y cuándo, le pones tu nota y nadie más lo ve. No hay perfil, ni seguidores, ni feed: solo tu biblioteca, guardada en una base de datos dentro de tu móvil.',
          ],
        },
        {
          title: 'Películas, y también series y libros',
          body: [
            'Letterboxd se centra en películas. En Ludok Time las películas van con su fecha de visionado y con cada vez que la vuelves a ver, pero en la misma app llevas las series episodio a episodio, con los próximos estrenos, y los libros por página.',
            'Si sigues a un actor, sus estrenos te salen en Próximos. Y Estadísticas suma el tiempo real que le has dedicado a todo, con la duración de cada película y cada episodio, y lo reparte por género, idioma original y año.',
          ],
        },
        {
          title: 'Lo que en Letterboxd es de pago',
          body: [
            'Letterboxd se puede usar gratis, con anuncios. Las estadísticas anuales y de siempre, los filtros por plataforma y los avisos de JustWatch cuando algo de tu lista llega a un servicio que tienes van con Pro, y Patron añade, entre otras cosas, elegir fondos y carátulas.',
            'En Ludok Time no hay versión de pago: las estadísticas están desde el primer día y cada ficha te dice dónde verla en España, por suscripción, gratis o en alquiler. En «Mis plataformas» eliges los servicios que tienes, y la app te avisa cuando una serie que estás viendo llega a uno de ellos.',
          ],
        },
        {
          title: 'Lo que Ludok Time no tiene',
          body: [
            'Ni reseñas, ni listas compartidas, ni comunidad. Tampoco importa el CSV que exporta Letterboxd, así que pasar tu diario es a mano. Para buscar películas hace falta una clave gratuita de la API de TMDB, y la app solo existe para Android, con la interfaz en castellano.',
          ],
        },
        {
          title: '¿Cuál te conviene?',
          body: [
            'Si te gusta escribir reseñas, leer las de otros y descubrir cine por la gente a la que sigues, Letterboxd no tiene rival, y su versión gratis da para mucho.',
            'Si lo que quieres es tu propio registro, con series y libros en el mismo sitio, sin cuenta y sin que nadie más lo vea, Ludok Time es para ti. Y no son excluyentes: hay quien apunta en Ludok Time y lee reseñas en Letterboxd.',
          ],
        },
      ],
      sources: [
        { label: 'Letterboxd: suscripciones de pago (en inglés)', href: 'https://letterboxd.com/about/pro/' },
        { label: 'Letterboxd en el App Store, con los precios', href: 'https://apps.apple.com/app/id1054271011' },
        { label: 'Ludok Time en GitHub', href: 'https://github.com/iamLudok/Ludok-time' },
      ],
    },
    en: {
      title: 'Ludok Time vs Letterboxd: your film diary, no account needed',
      description:
        'Letterboxd is the social network for film; Ludok Time is a private diary for movies, TV shows and books. What each one does, what it costs and when the other one suits you better.',
      lead: 'Letterboxd is where half the world logs, rates and reviews the films they watch. Ludok Time does the logging and rating, adds TV shows and books, and keeps everything on your phone. What it does not have is the social side.',
      table: [
        { feature: 'What it tracks', ludok: 'Movies, TV shows and books', rival: 'Movies' },
        { feature: 'Account', ludok: 'Not needed', rival: 'Required' },
        { feature: 'Where your data is', ludok: 'On your phone', rival: 'On their servers' },
        { feature: 'Diary and rewatches', ludok: 'Yes, with the date of each one', rival: 'Yes' },
        { feature: 'Reviews, lists and followers', ludok: 'No', rival: 'Yes: it is its strength' },
        { feature: 'Stats', ludok: 'Free', rival: 'With Pro or Patron' },
        { feature: 'Where to watch', ludok: 'Free (JustWatch data, for Spain)', rival: 'JustWatch filters and alerts with Pro' },
        { feature: 'Price', ludok: 'Free, pay what you want', rival: 'Free with ads; Pro $18.99/year and Patron $48.99/year (US App Store)' },
        { feature: 'Platforms', ludok: 'Android', rival: 'Web, Android and iPhone' },
      ],
      sections: [
        {
          title: 'Two different ideas',
          body: [
            'Letterboxd is a social network: your diary is public by default, you write reviews, make lists, follow people and see what they think of each film. Many people use it more to read others than to log their own.',
            'Ludok Time is a private diary. You log what you watched and when, give it your rating, and nobody else sees it. There is no profile, no followers and no feed: just your library, stored in a database inside your phone.',
          ],
        },
        {
          title: 'Movies, and also TV shows and books',
          body: [
            'Letterboxd is about films. In Ludok Time, movies come with their watch date and every rewatch, but in the same app you track TV shows episode by episode, with upcoming releases, and books by page.',
            'If you follow an actor, their new releases show up in Upcoming. And Stats adds up the real time you have spent on everything, using the length of each movie and episode, broken down by genre, original language and year.',
          ],
        },
        {
          title: 'What Letterboxd charges for',
          body: [
            'Letterboxd can be used for free, with ads. Yearly and all-time stats, streaming service filters and JustWatch alerts when something on your watchlist reaches a service you have come with Pro, and Patron adds, among other things, choosing backdrops and posters.',
            'Ludok Time has no paid version: stats are there from day one, and every title tells you where to watch it in Spain, by subscription, for free or to rent. In “My platforms” you pick the services you have, and the app tells you when a show you are watching arrives on one of them.',
          ],
        },
        {
          title: 'What Ludok Time does not have',
          body: [
            'No reviews, no shared lists, no community. It does not import the CSV that Letterboxd exports either, so moving your diary over is done by hand. Searching for movies needs a free TMDB API key, and the app only exists for Android, with a Spanish interface.',
          ],
        },
        {
          title: 'Which one suits you?',
          body: [
            'If you like writing reviews, reading other people’s and discovering films through the people you follow, Letterboxd has no rival, and its free version goes a long way.',
            'If what you want is your own record, with TV shows and books in the same place, no account and nobody else seeing it, Ludok Time is for you. And they are not mutually exclusive: some people log in Ludok Time and read reviews on Letterboxd.',
          ],
        },
      ],
      sources: [
        { label: 'Letterboxd: paid subscriptions', href: 'https://letterboxd.com/about/pro/' },
        { label: 'Letterboxd on the App Store, with prices', href: 'https://apps.apple.com/app/id1054271011' },
        { label: 'Ludok Time on GitHub', href: 'https://github.com/iamLudok/Ludok-time' },
      ],
    },
  },
};

export default post;
