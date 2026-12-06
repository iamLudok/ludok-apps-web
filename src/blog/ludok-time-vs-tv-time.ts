// Ludok Time frente a TV Time, que cerró el 15 de julio de 2026. Ludok Time nació justo de eso.
import type { Post } from './types';

const post: Post = {
  slug: 'ludok-time-vs-tv-time',
  app: 'time',
  rival: 'TV Time',
  date: '2026-11-28',
  text: {
    es: {
      title: 'Ludok Time vs TV Time: una alternativa que no puede cerrar',
      description:
        'TV Time cerró en julio de 2026 y borró los historiales de sus usuarios. Qué ofrece Ludok Time en su lugar, qué no, y por qué aquí tus series no dependen de un servidor.',
      lead: 'El 15 de julio de 2026 TV Time cerró y, con él, el historial de millones de personas. Ludok Time nació de esa pérdida: una app para apuntar series, películas y libros donde tus datos viven en tu móvil y no pueden desaparecer porque una empresa cambie de planes.',
      table: [
        { feature: 'Estado', ludok: 'Activa, con el código en GitHub', rival: 'Cerrada desde el 15 de julio de 2026' },
        { feature: 'Cuenta', ludok: 'No hace falta', rival: 'Obligatoria' },
        { feature: 'Dónde están tus datos', ludok: 'En tu móvil, con copia a un fichero o a tu Nextcloud', rival: 'En sus servidores (borrados tras el cierre)' },
        { feature: 'Qué sigue', ludok: 'Series, películas y libros', rival: 'Series y películas' },
        { feature: 'Próximos episodios', ludok: 'Sí, y los estrenos de los actores que sigues', rival: 'Sí' },
        { feature: 'Comunidad y comentarios', ludok: 'No', rival: 'Sí' },
        { feature: 'Precio', ludok: 'Gratis, paga lo que quieras', rival: 'Gratis, con anuncios' },
        { feature: 'Plataformas', ludok: 'Android', rival: 'Android, iPhone y web' },
      ],
      sections: [
        {
          title: 'Qué pasó con TV Time',
          body: [
            'Whip Media, su dueña, avisó el 1 de julio de 2026 de que cerraba TV Time el día 15. Dio un par de semanas para pedir una exportación de datos; después, los datos personales se borraron sin opción de recuperarlos. Los comentarios, las reacciones y los seguidores no se podían llevar a ningún sitio.',
            'El motivo fue el dinero: según su aviso, ya no era sostenible mantenerla gratis y no había bastante demanda para una versión de pago. Es lo que pasa con cualquier app que guarda tus datos en su servidor: el día que deja de salirle a cuenta, tu historial se va con ella.',
          ],
        },
        {
          title: 'Por qué existe Ludok Time',
          body: [
            'Ludok Time se hizo después de perder un historial entero cuando TV Time dejó de funcionar. Por eso su regla número uno es no perder nunca datos: no hay cuenta ni servidor propio, todo vive en una base de datos dentro de la app y puedes exportarlo a un fichero cuando quieras.',
            'Si activas la copia automática a tu Nextcloud, la app sube una copia diaria al abrirla con WiFi. Y si llevas días sin copia, te avisa en la biblioteca. Aunque Ludok dejase de existir mañana, la app seguiría funcionando en tu móvil y tus copias seguirían siendo tuyas: el código es abierto, con licencia MIT.',
          ],
        },
        {
          title: 'Lo que hace igual que TV Time',
          body: [
            'Marcas cada episodio, una temporada entera o «hasta aquí», con su fecha. «Ver siguiente» te dice por dónde vas, y Próximos te enseña cuándo sale el siguiente episodio de cada serie que sigues, ordenado por lo que llega antes. Las fichas, carátulas, repartos y fechas salen de TMDB.',
            'Además lleva películas, con cada vez que las vuelves a ver, y libros por página, con el porcentaje leído. Puedes seguir a actores para que sus estrenos salgan en Próximos, empezar una serie de nuevo sin perder cuándo la viste la primera vez, y ver en Estadísticas el tiempo real que le has dedicado a todo, con la duración de cada episodio.',
          ],
        },
        {
          title: 'Lo que no tiene',
          body: [
            'No hay comunidad: ni comentarios por episodio, ni reacciones, ni amigos. Es una app para ti. Tampoco importa la exportación de TV Time, así que tu biblioteca se vuelve a montar a mano, buscando cada serie; marcar una temporada entera es un toque.',
            'Para buscar series y películas necesita una clave de la API de TMDB, que es gratis y la app explica cómo sacarla. Y por ahora solo hay versión para Android, con la interfaz en castellano.',
          ],
        },
        {
          title: '¿Cuál te conviene?',
          body: [
            'TV Time ya no es una opción. Si lo que echabas de menos era la parte social, hay apps nuevas que intentan recuperarla, como Bingers, que hace uno de los fundadores de TV Time y dice importar las exportaciones que se pidieron antes del cierre.',
            'Si lo que quieres es llevar la cuenta de lo que ves sin volver a depender de que una empresa mantenga sus servidores, Ludok Time es justo eso: gratis, sin cuenta y con tus datos en tu móvil.',
          ],
        },
      ],
      sources: [
        {
          label: 'TechCrunch: la popular app TV Time cierra (julio de 2026, en inglés)',
          href: 'https://techcrunch.com/2026/07/02/popular-tv-tracking-app-tv-time-is-shutting-down-as-company-focuses-on-ai',
        },
        {
          label: 'MacRumors: TV Time cierra el 15 de julio (en inglés)',
          href: 'https://www.macrumors.com/2026/07/02/show-tracking-app-tv-time-shutting-down/',
        },
        {
          label: 'TechCrunch: un cofundador de TV Time lanza Bingers (agosto de 2026, en inglés)',
          href: 'https://techcrunch.com/2026/08/04/tv-time-co-founder-launches-bingers-to-revive-the-beloved-tv-tracking-app/',
        },
        { label: 'Ludok Time en GitHub', href: 'https://github.com/iamLudok/Ludok-time' },
      ],
    },
    en: {
      title: 'Ludok Time vs TV Time: an alternative that cannot shut down',
      description:
        'TV Time shut down in July 2026 and deleted its users’ watch histories. What Ludok Time offers instead, what it does not, and why your shows here do not depend on a server.',
      lead: 'On July 15, 2026, TV Time shut down, and with it went the watch history of millions of people. Ludok Time was born from that loss: an app to log TV shows, movies and books where your data lives on your phone and cannot disappear because a company changes its plans.',
      table: [
        { feature: 'Status', ludok: 'Active, with the code on GitHub', rival: 'Shut down since July 15, 2026' },
        { feature: 'Account', ludok: 'Not needed', rival: 'Required' },
        { feature: 'Where your data is', ludok: 'On your phone, backed up to a file or your Nextcloud', rival: 'On their servers (deleted after the shutdown)' },
        { feature: 'What it tracks', ludok: 'TV shows, movies and books', rival: 'TV shows and movies' },
        { feature: 'Upcoming episodes', ludok: 'Yes, plus new releases from actors you follow', rival: 'Yes' },
        { feature: 'Community and comments', ludok: 'No', rival: 'Yes' },
        { feature: 'Price', ludok: 'Free, pay what you want', rival: 'Free, with ads' },
        { feature: 'Platforms', ludok: 'Android', rival: 'Android, iPhone and web' },
      ],
      sections: [
        {
          title: 'What happened to TV Time',
          body: [
            'Whip Media, its owner, announced on July 1, 2026 that TV Time would close on the 15th. Users had a couple of weeks to request a data export; after that, personal data was deleted with no way to recover it. Comments, reactions and followers could not be taken anywhere.',
            'The reason was money: according to its notice, running it as a free app was no longer sustainable and there was not enough demand for a paid one. That is what happens with any app that keeps your data on its server: the day it stops paying off, your history goes with it.',
          ],
        },
        {
          title: 'Why Ludok Time exists',
          body: [
            'Ludok Time was made after losing an entire watch history when TV Time stopped working. That is why its first rule is to never lose data: there is no account and no server of its own, everything lives in a database inside the app, and you can export it to a file whenever you want.',
            'If you turn on the automatic backup to your Nextcloud, the app uploads a daily copy when you open it on WiFi. And if you go days without a backup, it warns you in the library. Even if Ludok stopped existing tomorrow, the app would keep working on your phone and your backups would still be yours: the code is open source, under the MIT license.',
          ],
        },
        {
          title: 'What it does just like TV Time',
          body: [
            'You mark each episode, a whole season or “up to here”, with its date. Up next tells you where you are, and Upcoming shows when the next episode of every show you follow comes out, sorted by what arrives first. Details, posters, cast and dates come from TMDB.',
            'It also tracks movies, with every rewatch, and books by page, with the percentage read. You can follow actors so their new releases show up in Upcoming, start a show over without losing when you first watched it, and see in Stats the real time you have spent on everything, using the length of each episode.',
          ],
        },
        {
          title: 'What it does not have',
          body: [
            'There is no community: no comments per episode, no reactions, no friends. It is an app for you. It does not import the TV Time export either, so you rebuild your library by hand, searching for each show; marking a whole season is one tap.',
            'To search shows and movies it needs a TMDB API key, which is free, and the app explains how to get one. And for now there is only an Android version, with a Spanish interface.',
          ],
        },
        {
          title: 'Which one suits you?',
          body: [
            'TV Time is no longer an option. If what you miss is the social side, there are new apps trying to bring it back, such as Bingers, made by one of TV Time’s founders, which says it imports the exports requested before the shutdown.',
            'If what you want is to keep track of what you watch without depending again on a company keeping its servers running, Ludok Time is exactly that: free, no account, and your data on your phone.',
          ],
        },
      ],
      sources: [
        {
          label: 'TechCrunch: popular TV tracking app TV Time is shutting down (July 2026)',
          href: 'https://techcrunch.com/2026/07/02/popular-tv-tracking-app-tv-time-is-shutting-down-as-company-focuses-on-ai',
        },
        {
          label: 'MacRumors: show tracking app TV Time shutting down on July 15',
          href: 'https://www.macrumors.com/2026/07/02/show-tracking-app-tv-time-shutting-down/',
        },
        {
          label: 'TechCrunch: TV Time co-founder launches Bingers (August 2026)',
          href: 'https://techcrunch.com/2026/08/04/tv-time-co-founder-launches-bingers-to-revive-the-beloved-tv-tracking-app/',
        },
        { label: 'Ludok Time on GitHub', href: 'https://github.com/iamLudok/Ludok-time' },
      ],
    },
  },
};

export default post;
