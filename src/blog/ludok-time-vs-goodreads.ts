// Ludok Time frente a Goodreads: los libros que lees, con o sin red social.
import type { Post } from './types';

const post: Post = {
  slug: 'ludok-time-vs-goodreads',
  app: 'time',
  rival: 'Goodreads',
  date: '2026-11-28',
  text: {
    es: {
      title: 'Ludok Time vs Goodreads: tus lecturas sin cuenta de Amazon',
      description:
        'Goodreads es la red social de lectores de Amazon; Ludok Time lleva tus libros por página, junto a tus series y películas, sin cuenta. Qué hace cada una y cuándo te conviene la otra.',
      lead: 'Goodreads es donde millones de lectores apuntan lo que leen, escriben reseñas y se marcan un reto de libros al año. Ludok Time hace lo básico, que es saber qué estás leyendo y por qué página vas, sin cuenta y con tus datos en tu móvil, y en la misma app que tus series y películas.',
      table: [
        { feature: 'Qué sigue', ludok: 'Libros, series y películas', rival: 'Libros' },
        { feature: 'Cuenta', ludok: 'No hace falta', rival: 'Obligatoria (de Goodreads o de Amazon)' },
        { feature: 'Quién está detrás', ludok: 'Un desarrollador, con el código abierto', rival: 'Amazon, desde 2013' },
        { feature: 'Dónde están tus datos', ludok: 'En tu móvil', rival: 'En sus servidores' },
        { feature: 'Progreso', ludok: 'Por página, con el porcentaje leído', rival: 'Por página o porcentaje' },
        { feature: 'Reseñas, estanterías y reto anual', ludok: 'No', rival: 'Sí' },
        { feature: 'Catálogo', ludok: 'Open Library, o a mano si no está', rival: 'El suyo, muy completo' },
        { feature: 'Precio', ludok: 'Gratis, paga lo que quieras', rival: 'Gratis' },
        { feature: 'Plataformas', ludok: 'Android', rival: 'Web, Android, iPhone y Kindle' },
      ],
      sections: [
        {
          title: 'Dos maneras de llevar tus lecturas',
          body: [
            'Goodreads es, ante todo, una comunidad: reseñas, valoraciones de otros lectores, grupos, recomendaciones y el reto de lectura anual. Es de Amazon desde 2013 y está muy unido a Kindle, así que lo que lees en el lector puede acabar en tu perfil.',
            'Ludok Time es un registro privado. Buscas el libro, lo añades y vas apuntando por qué página vas. La app te enseña el porcentaje leído, le pones tu nota cuando lo terminas y las páginas leídas se suman en Estadísticas. No hay perfil público ni nadie más que lo vea.',
          ],
        },
        {
          title: 'Libros, series y películas en el mismo sitio',
          body: [
            'La gracia de Ludok Time es que no es solo de libros. En la misma biblioteca llevas las series episodio a episodio, con cuándo sale el siguiente, y las películas con cada vez que las has visto. Filtras por tipo y estado (leyendo, pendiente, terminado, en pausa o abandonado) y tienes todo lo que consumes de un vistazo.',
          ],
        },
        {
          title: 'Sin cuenta y sin clave',
          body: [
            'Los libros se buscan en Open Library, el catálogo abierto del Internet Archive, sin cuenta y sin clave. Si un libro no aparece, se añade a mano con su título, autor y páginas. La app solo le pregunta a Open Library lo que buscas y las portadas: tu biblioteca, tus notas y tu progreso no salen del móvil.',
            'Para hacer copia, exportas todo a un fichero o activas la copia diaria a tu propio Nextcloud. Si cambias de móvil, importas la copia y sigues donde lo dejaste.',
          ],
        },
        {
          title: 'Lo que Ludok Time no tiene',
          body: [
            'No hay reseñas, ni estanterías propias, ni reto anual, ni grupos, ni recomendaciones de otros lectores. No se conecta con Kindle ni importa el CSV que exporta Goodreads, así que tus lecturas pasadas se añaden a mano. Y Open Library, aunque es enorme, tiene menos ediciones en castellano que Goodreads. La app es solo para Android y está en castellano.',
          ],
        },
        {
          title: '¿Cuál te conviene?',
          body: [
            'Si te motivan el reto anual, leer reseñas antes de empezar un libro o compartir lo que lees, Goodreads te dará más.',
            'Si solo quieres saber qué estás leyendo, por dónde vas y cuánto has leído este año, sin cuenta de Amazon y junto a lo que ves, Ludok Time es más sencilla y tus datos son tuyos.',
          ],
        },
      ],
      sources: [
        { label: 'Goodreads', href: 'https://www.goodreads.com/' },
        { label: 'Goodreads en Wikipedia', href: 'https://es.wikipedia.org/wiki/Goodreads' },
        { label: 'Open Library', href: 'https://openlibrary.org/' },
        { label: 'Ludok Time en GitHub', href: 'https://github.com/iamLudok/Ludok-time' },
      ],
    },
    en: {
      title: 'Ludok Time vs Goodreads: your reading without an Amazon account',
      description:
        'Goodreads is Amazon’s social network for readers; Ludok Time tracks your books by page, next to your TV shows and movies, with no account. What each one does and when the other one suits you better.',
      lead: 'Goodreads is where millions of readers log what they read, write reviews and set themselves a yearly reading challenge. Ludok Time does the basics, which is knowing what you are reading and what page you are on, with no account and your data on your phone, in the same app as your TV shows and movies.',
      table: [
        { feature: 'What it tracks', ludok: 'Books, TV shows and movies', rival: 'Books' },
        { feature: 'Account', ludok: 'Not needed', rival: 'Required (Goodreads or Amazon)' },
        { feature: 'Who is behind it', ludok: 'One developer, open source', rival: 'Amazon, since 2013' },
        { feature: 'Where your data is', ludok: 'On your phone', rival: 'On their servers' },
        { feature: 'Progress', ludok: 'By page, with the percentage read', rival: 'By page or percentage' },
        { feature: 'Reviews, shelves and yearly challenge', ludok: 'No', rival: 'Yes' },
        { feature: 'Catalog', ludok: 'Open Library, or by hand if missing', rival: 'Its own, very complete' },
        { feature: 'Price', ludok: 'Free, pay what you want', rival: 'Free' },
        { feature: 'Platforms', ludok: 'Android', rival: 'Web, Android, iPhone and Kindle' },
      ],
      sections: [
        {
          title: 'Two ways to track your reading',
          body: [
            'Goodreads is, above all, a community: reviews, other readers’ ratings, groups, recommendations and the yearly reading challenge. It has been owned by Amazon since 2013 and is closely tied to Kindle, so what you read on your e-reader can end up on your profile.',
            'Ludok Time is a private record. You search for the book, add it and log what page you are on. The app shows you the percentage read, you give it your rating when you finish, and the pages you read add up in Stats. There is no public profile and nobody else sees it.',
          ],
        },
        {
          title: 'Books, TV shows and movies in one place',
          body: [
            'The point of Ludok Time is that it is not just for books. In the same library you track TV shows episode by episode, with when the next one comes out, and movies with every time you have watched them. You filter by type and status (reading, pending, finished, paused or dropped) and see everything you consume at a glance.',
          ],
        },
        {
          title: 'No account and no key',
          body: [
            'Books are searched on Open Library, the Internet Archive’s open catalog, with no account and no key. If a book does not show up, you add it by hand with its title, author and pages. The app only asks Open Library for what you search and the covers: your library, your ratings and your progress never leave your phone.',
            'For backups, you export everything to a file or turn on the daily backup to your own Nextcloud. If you change phones, you import the backup and carry on where you left off.',
          ],
        },
        {
          title: 'What Ludok Time does not have',
          body: [
            'There are no reviews, no custom shelves, no yearly challenge, no groups and no recommendations from other readers. It does not connect to Kindle or import the CSV that Goodreads exports, so your past reading is added by hand. And Open Library, although huge, has fewer editions in some languages than Goodreads. The app is Android only, with a Spanish interface.',
          ],
        },
        {
          title: 'Which one suits you?',
          body: [
            'If the yearly challenge motivates you, or you like reading reviews before starting a book or sharing what you read, Goodreads will give you more.',
            'If you just want to know what you are reading, where you are and how much you have read this year, with no Amazon account and next to what you watch, Ludok Time is simpler and your data is yours.',
          ],
        },
      ],
      sources: [
        { label: 'Goodreads', href: 'https://www.goodreads.com/' },
        { label: 'Goodreads on Wikipedia', href: 'https://en.wikipedia.org/wiki/Goodreads' },
        { label: 'Open Library', href: 'https://openlibrary.org/' },
        { label: 'Ludok Time on GitHub', href: 'https://github.com/iamLudok/Ludok-time' },
      ],
    },
  },
};

export default post;
