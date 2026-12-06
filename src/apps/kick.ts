// Ludok Kick: fútbol arcade 1 contra 1 con DJs cabezones. Los textos y las capturas salen de su
// README (docs/screenshots/ del repo), y las capturas son apaisadas: el juego va en horizontal.
//
// Sale sin pagos, como Ludok Monster: los DJ son parodias de artistas reales, y cobrar por un juego
// con sus caricaturas sería usar su imagen con fines comerciales. Si se decide lo contrario, basta
// con poner pay a true.
import type { App } from './types';

const kick: App = {
  slug: 'kick',
  name: 'Ludok Kick',
  short: 'Kick',
  repo: 'iamLudok/Ludok-kick',
  available: true,
  pay: false,
  platforms: ['Android'],
  landscape: true,
  schemaCategory: 'GameApplication',
  text: {
    es: {
      title: 'fútbol arcade 1 contra 1 con DJs que juegan al ritmo',
      category: 'Juego',
      tagline: 'Fútbol arcade 1 contra 1 con DJs cabezones que juegan al ritmo.',
      lead: 'Vista lateral, partidos de 90 segundos, un vinilo por balón y altavoces por porterías. La música no es de fondo: si golpeas el vinilo justo en el bombo, el disparo sale más fuerte. Y cada gol es un drop.',
      features: [
        {
          title: 'Juega al ritmo',
          body: 'Cada toque se juzga contra el bombo más cercano: a menos de 80 ms es un PERFECT y el disparo sale un 35 % más fuerte. Un anillo que se cierra te marca el golpe.',
        },
        {
          title: 'Cada DJ, su música',
          body: 'Once géneros sintetizados en directo, del minimal al techno industrial, entre 122 y 145 BPM. Sin un solo fichero de audio.',
        },
        {
          title: 'Cada gol es un drop',
          body: 'El juego se congela mientras la música sube, el drop cae en el tiempo y la onda expansiva manda a volar a quien encaja.',
        },
        {
          title: 'Una habilidad por DJ',
          body: 'Los PERFECT llenan tu barra de energía y, llena, lanzas la habilidad de tu DJ: luna, alas, láser, modo robot y hasta catorce.',
        },
        {
          title: 'Escalera de rivales',
          body: 'Empiezas con Ludok y vas ganando a diez rivales seguidos. Cada victoria abre el siguiente peldaño y desbloquea a ese DJ, y la IA aprieta más según subes.',
        },
        {
          title: 'Insignias, monedas y tienda',
          body: 'Ocho insignias por rival y monedas por cada partido, para mejorar velocidad, disparo, salto, sprint y energía.',
        },
      ],
      privacy:
        'Nada: la app no tiene ni una línea de código de red. Tu historial y tu progreso viven en el móvil, y la copia de seguridad solo va adonde tú la mandes desde el menú de compartir.',
      privacyPoints: [
        'Sin cuentas, sin analítica, sin anuncios y sin conexión a internet.',
        'Copia de seguridad en un fichero, cuando quieras.',
        'Todo el progreso sale del historial de partidos: la copia lo lleva todo.',
      ],
      needs: [
        'Se juega en horizontal.',
        'Con auriculares Bluetooth, calibra el retardo en Ajustes: si no, el ritmo no cuadra.',
      ],
      note: 'Los DJ son parodias: Ludok Kick no tiene relación con los artistas a los que guiñan ni cuenta con su respaldo. Sus nombres e imagen son suyos.',
      shots: [
        {
          image: 'partido',
          alt: 'Un partido de Ludok Kick: Marsmelou golpea un PERFECT mientras Klaptone vuela con su habilidad Alas',
          title: 'Un partido, al ritmo del bombo',
          body: 'Golpea en el bombo y sale un PERFECT. Llena la barra y lanza la habilidad de tu DJ.',
        },
        {
          image: 'gol',
          alt: 'Klaptone marca: el juego se congela y espera al drop',
          title: 'Cada gol es un drop',
          body: 'El juego se congela, la música sube y el drop cae justo en el tiempo.',
        },
        {
          image: 'elegir-dj',
          alt: 'Elige tu DJ: Marsmelou con su género, su tempo y su habilidad, y la parrilla de once DJs',
          title: 'Once DJs para elegir',
          body: 'Cada uno con su género, su tempo y su habilidad. Los desbloqueas ganándoles.',
        },
        {
          image: 'rivales',
          alt: 'Elige rival: Klaptone en el peldaño 8 de la escalera, con sus ocho insignias y los tres escenarios',
          title: 'La escalera de rivales',
          body: 'Diez rivales, ocho insignias cada uno y tres escenarios: una nave en Bilbao, un atardecer en Donostia y una rave en un caserío.',
        },
        {
          image: 'resultado',
          alt: 'Resultado: Marsmelou gana 4-2 a Klaptone, gana monedas, desbloquea a Klaptone y una insignia nueva',
          title: 'Monedas e insignias',
          body: 'Cada partido da monedas, y más si ganas, subes de peldaño o consigues una insignia.',
        },
        {
          image: 'tienda',
          alt: 'La tienda: mejoras de velocidad, disparo, salto, sprint y energía a cambio de monedas',
          title: 'Mejora a tu jugador',
          body: 'Cinco mejoras del 0 al 10 que valen para cualquier DJ.',
        },
      ],
    },
    en: {
      title: '1v1 arcade football with DJs who play to the beat',
      category: 'Game',
      tagline: '1v1 arcade football with big-headed DJs who play to the beat.',
      lead: 'Side view, 90-second matches, a vinyl record for a ball and speakers for goals. The music is not background: hit the vinyl right on the kick drum and your shot comes out stronger. And every goal is a drop.',
      features: [
        {
          title: 'Play to the beat',
          body: 'Every touch is judged against the nearest kick drum: within 80 ms it is a PERFECT and the shot is 35 % stronger. A closing ring shows you when to hit.',
        },
        {
          title: 'Every DJ, their own music',
          body: 'Eleven genres synthesized live, from minimal to industrial techno, between 122 and 145 BPM. Not a single audio file.',
        },
        {
          title: 'Every goal is a drop',
          body: 'The game freezes while the music builds up, the drop lands on the beat and the shockwave sends whoever conceded flying.',
        },
        {
          title: 'One ability per DJ',
          body: 'PERFECT hits fill your energy bar and, once it is full, you fire your DJ’s ability: moon, wings, laser, robot mode and up to fourteen.',
        },
        {
          title: 'Rival ladder',
          body: 'Start with Ludok and beat ten rivals in a row. Each win opens the next rung and unlocks that DJ, and the AI gets tougher as you climb.',
        },
        {
          title: 'Badges, coins and shop',
          body: 'Eight badges per rival and coins for every match, to upgrade speed, kick, jump, dash and power.',
        },
      ],
      privacy:
        'Nothing: the app has no network code at all. Your history and progress live on your phone, and a backup only goes where you send it from the share menu.',
      privacyPoints: [
        'No accounts, no analytics, no ads and no internet connection.',
        'Backup to a file, whenever you want.',
        'All progress comes from your match history: the backup carries everything.',
      ],
      needs: [
        'It is played in landscape.',
        'With Bluetooth headphones, calibrate the delay in Settings: otherwise the rhythm will be off.',
      ],
      note: 'The DJs are parodies: Ludok Kick has no relation to, and is not endorsed by, the artists they wink at. Their names and likenesses belong to them.',
      shots: [
        {
          image: 'partido',
          alt: 'A Ludok Kick match (in Spanish): Marsmelou hits a PERFECT while Klaptone flies with his Wings ability',
          title: 'A match, to the kick drum',
          body: 'Hit on the kick drum for a PERFECT. Fill the bar and fire your DJ’s ability.',
        },
        {
          image: 'gol',
          alt: 'Klaptone scores: the game freezes and waits for the drop',
          title: 'Every goal is a drop',
          body: 'The game freezes, the music builds up and the drop lands right on the beat.',
        },
        {
          image: 'elegir-dj',
          alt: 'Pick your DJ (in Spanish): Marsmelou with his genre, tempo and ability, and the grid of eleven DJs',
          title: 'Eleven DJs to pick from',
          body: 'Each one with their genre, tempo and ability. You unlock them by beating them.',
        },
        {
          image: 'rivales',
          alt: 'Pick your rival (in Spanish): Klaptone on rung 8 of the ladder, with his eight badges and the three stages',
          title: 'The rival ladder',
          body: 'Ten rivals, eight badges each and three stages: a warehouse in Bilbao, a sunset in Donostia and a rave in a Basque farmhouse.',
        },
        {
          image: 'resultado',
          alt: 'Result screen (in Spanish): Marsmelou beats Klaptone 4-2, earns coins, unlocks Klaptone and a new badge',
          title: 'Coins and badges',
          body: 'Every match gives coins, and more for winning, climbing a rung or earning a badge.',
        },
        {
          image: 'tienda',
          alt: 'The shop (in Spanish): speed, kick, jump, dash and power upgrades for coins',
          title: 'Upgrade your player',
          body: 'Five upgrades from 0 to 10 that work with any DJ.',
        },
      ],
    },
  },
};

export default kick;
