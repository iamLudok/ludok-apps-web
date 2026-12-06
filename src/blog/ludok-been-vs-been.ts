// Ludok Been frente a been, la app de mapa de países visitados.
import type { Post } from './types';

const post: Post = {
  slug: 'ludok-been-vs-been',
  app: 'been',
  rival: 'been',
  date: '2026-11-28',
  text: {
    es: {
      title: 'Ludok Been vs been: tu mapa de viajes, sin cuenta ni premium',
      description:
        'been es la app clásica para marcar los países visitados; Ludok Been hace lo mismo gratis, sin cuenta y con todo en tu móvil. Qué tiene cada una, qué es de pago y cuándo te conviene la otra.',
      lead: 'been lleva años siendo la app para pintar en un mapa los países en los que has estado. Ludok Been hace lo mismo con otra idea: sin cuenta, sin compras dentro de la app y con tu historial de viajes guardado solo en tu móvil.',
      table: [
        { feature: 'Cuenta', ludok: 'No hace falta', rival: 'No para empezar; sí para copia y sincronización (Apple o Google)' },
        { feature: 'Dónde están tus datos', ludok: 'En tu móvil, con copia a un fichero o a tu Nextcloud', rival: 'En el móvil y, si inicias sesión, en tu cuenta' },
        { feature: '«Quiero ir»', ludok: 'Gratis y sin límite', rival: '5 sitios gratis; sin límite con premium' },
        { feature: 'Regiones y ciudades', ludok: 'Solo territorios singulares (Euskadi, Canarias, Tíbet…)', rival: 'Más de 1.000 regiones en 50 países y más de 7.000 ciudades, con premium' },
        { feature: 'Cómo te moviste', ludok: 'Sí: avión, tren, coche, barco…', rival: 'No aparece entre sus funciones' },
        { feature: 'Retos y rarezas', ludok: 'Sí: puntos de aventura, nivel y 16 retos', rival: 'No aparece entre sus funciones' },
        { feature: 'Globo en 3D', ludok: 'No: mapa plano que da la vuelta', rival: 'Con premium' },
        { feature: 'Precio', ludok: 'Gratis, paga lo que quieras', rival: 'Gratis con anuncios; premium de pago dentro de la app' },
        { feature: 'Plataformas', ludok: 'Android', rival: 'Android e iPhone' },
      ],
      sections: [
        {
          title: 'Lo mismo, con otra filosofía',
          body: [
            'En las dos tocas un país y se pinta, y ves cuántos llevas y qué parte del mundo es. La diferencia está en lo que hay alrededor. been se puede empezar a usar sin cuenta, pero la copia y la sincronización entre dispositivos pasan por iniciar sesión con Apple o Google. La versión gratis lleva anuncios y una lista de deseos de 5 sitios; el premium, que se compra dentro de la app, desbloquea las regiones, las ciudades, el globo en 3D, las notas y la lista sin límite.',
            'Ludok Been no tiene cuenta ni versión de pago: todo está desde el primer día. Tus viajes se guardan en una base de datos dentro de la app y no salen del móvil, salvo la copia a tu propio Nextcloud si la activas.',
          ],
        },
        {
          title: 'Lo que Ludok Been tiene de más',
          body: [
            'Cada país se marca como visitado o como «quiero ir», sin límite y con el año si quieres, y con cómo te moviste por él: avión, tren, coche, autobús, barco, moto, bici, a pie o el que escribas tú. Estadísticas lo desglosa por continente y por transporte.',
            'Cada lugar tiene una rareza de 1 (Francia, el país más visitado) a 100 (Tuvalu), según las llegadas de turistas, y tu total te da un nivel, de Turista a Leyenda. Hay 16 retos con forma de sello de pasaporte, como los microestados de Europa o 10 países encadenados por tierra; tu huella, que es el porcentaje de superficie y de población del mundo donde has estado; tus extremos norte, sur, este y oeste; y tu año a año.',
            'Los 195 países (los 193 de la ONU más el Vaticano y Palestina) son lo único que cuenta para tu porcentaje. Todo lo demás que merece la pena marcar va aparte, como territorio: estados de facto como Transnistria, las naciones del Reino Unido, regiones singulares como Euskadi o Canarias y dependencias como Gibraltar o las Feroe.',
          ],
        },
        {
          title: 'Lo que no tiene',
          body: [
            'No hay regiones dentro de cada país (provincias o estados de EE. UU.), ni ciudades, ni globo en 3D: el mapa es plano, se acerca hasta 60 veces y da la vuelta. No hay sincronización entre dispositivos: para cambiar de móvil exportas una copia y la importas en el nuevo. Y es solo para Android, con la interfaz en castellano.',
          ],
        },
        {
          title: '¿Cuál te conviene?',
          body: [
            'Si quieres marcar las regiones o ciudades de cada país, ver tu mapa en un globo 3D, tenerlo sincronizado entre varios dispositivos o usarla en iPhone, been es la opción.',
            'Si te basta con países y territorios y prefieres no crear cuenta ni pagar por funciones, Ludok Been te da todo gratis, sin anuncios, con retos y estadísticas que been no anuncia, y tus viajes solo en tu móvil.',
          ],
        },
      ],
      sources: [
        { label: 'been: funciones y premium', href: 'https://been.app/es' },
        { label: 'Ludok Been en GitHub', href: 'https://github.com/iamLudok/Ludok-been' },
      ],
    },
    en: {
      title: 'Ludok Been vs been: your travel map, no account and no premium',
      description:
        'been is the classic app to mark the countries you have visited; Ludok Been does the same for free, with no account and everything on your phone. What each one has, what costs money and when the other one suits you better.',
      lead: 'For years, been has been the app to color in the countries you have been to on a map. Ludok Been does the same with a different idea: no account, no in-app purchases, and your travel history kept only on your phone.',
      table: [
        { feature: 'Account', ludok: 'Not needed', rival: 'Not to start; yes for backup and sync (Apple or Google)' },
        { feature: 'Where your data is', ludok: 'On your phone, backed up to a file or your Nextcloud', rival: 'On your phone and, if you sign in, in your account' },
        { feature: 'Want to go', ludok: 'Free and unlimited', rival: '5 places free; unlimited with premium' },
        { feature: 'Regions and cities', ludok: 'Only singular territories (Basque Country, Canary Islands, Tibet…)', rival: 'Over 1,000 regions in 50+ countries and 7,000+ cities, with premium' },
        { feature: 'How you got around', ludok: 'Yes: plane, train, car, boat…', rival: 'Not listed among its features' },
        { feature: 'Challenges and rarity', ludok: 'Yes: adventure points, level and 16 challenges', rival: 'Not listed among its features' },
        { feature: '3D globe', ludok: 'No: a flat map that wraps around', rival: 'With premium' },
        { feature: 'Price', ludok: 'Free, pay what you want', rival: 'Free with ads; premium bought in the app' },
        { feature: 'Platforms', ludok: 'Android', rival: 'Android and iPhone' },
      ],
      sections: [
        {
          title: 'The same thing, with a different philosophy',
          body: [
            'In both, you tap a country and it gets colored in, and you see how many you have and what share of the world that is. The difference is what surrounds it. You can start using been without an account, but backup and syncing between devices go through signing in with Apple or Google. The free version has ads and a 5-place wishlist; premium, bought in the app, unlocks regions, cities, the 3D globe, notes and an unlimited wishlist.',
            'Ludok Been has no account and no paid version: everything is there from day one. Your trips are stored in a database inside the app and never leave your phone, except for the backup to your own Nextcloud if you turn it on.',
          ],
        },
        {
          title: 'What Ludok Been has on top',
          body: [
            'Each country is marked as visited or as want to go, with no limit and with the year if you like, and with how you got around it: plane, train, car, bus, boat, motorbike, bike, on foot or one of your own. Stats breaks it down by continent and by transport.',
            'Every place has a rarity from 1 (France, the most visited country) to 100 (Tuvalu), based on tourist arrivals, and your total gives you a level, from Turista to Leyenda. There are 16 challenges shaped like passport stamps, such as Europe’s microstates or 10 countries chained by land borders; your footprint, which is the share of the world’s land and population where you have been; your northernmost, southernmost, easternmost and westernmost places; and your year by year.',
            'The 195 countries (the 193 UN members plus Vatican City and Palestine) are the only thing that counts towards your percentage. Everything else worth marking goes apart, as a territory: de facto states such as Transnistria, the UK nations, singular regions such as the Basque Country or the Canary Islands, and dependencies such as Gibraltar or the Faroe Islands.',
          ],
        },
        {
          title: 'What it does not have',
          body: [
            'There are no regions within each country (provinces or US states), no cities and no 3D globe: the map is flat, zooms in up to 60 times and wraps around. There is no sync between devices: to change phones you export a backup and import it on the new one. And it is Android only, with a Spanish interface.',
          ],
        },
        {
          title: 'Which one suits you?',
          body: [
            'If you want to mark the regions or cities of each country, see your map on a 3D globe, keep it in sync across several devices or use it on an iPhone, been is the option.',
            'If countries and territories are enough and you would rather not create an account or pay for features, Ludok Been gives you everything for free, with no ads, with challenges and stats that been does not advertise, and your trips only on your phone.',
          ],
        },
      ],
      sources: [
        { label: 'been: features and premium', href: 'https://been.app/' },
        { label: 'Ludok Been on GitHub', href: 'https://github.com/iamLudok/Ludok-been' },
      ],
    },
  },
};

export default post;
