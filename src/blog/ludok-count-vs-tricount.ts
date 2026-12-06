// Ludok Count frente a Tricount: los gastos de la cuadrilla, en un móvil o en el de todos.
import type { Post } from './types';

const post: Post = {
  slug: 'ludok-count-vs-tricount',
  app: 'count',
  rival: 'Tricount',
  date: '2026-12-06',
  text: {
    es: {
      title: 'Ludok Count vs Tricount: los gastos de la cuadrilla, en un solo móvil',
      description:
        'Tricount reparte los gastos de un grupo con todos sus móviles sincronizados; Ludok Count lo lleva una sola persona, sin cuenta ni servidores, y además apunta el sushi, las rondas y el mus. Qué hace cada una y cuándo te conviene la otra.',
      lead: 'Tricount es la app de siempre para repartir gastos en un viaje o en un piso: cada uno apunta lo que paga desde su móvil y la app dice quién debe a quién. Ludok Count hace las cuentas igual de bien, pero con otra idea: la lleva una sola persona y apunta por todos, sin que nadie más tenga que instalarse nada.',
      table: [
        { feature: 'Quién apunta', ludok: 'Una persona, por todo el grupo', rival: 'Cada uno desde su móvil' },
        { feature: 'Quién tiene que instalarla', ludok: 'Solo quien la lleva', rival: 'Todo el que quiera apuntar o ver el grupo' },
        { feature: 'Dónde están los datos', ludok: 'En tu móvil, con copia a un fichero o a tu Nextcloud', rival: 'En sus servidores, para sincronizar el grupo' },
        { feature: 'Cómo se reparte', ludok: 'A partes iguales, por partes o por importes exactos', rival: 'A partes iguales o ajustando la parte de cada uno' },
        { feature: 'Quedar en paz', ludok: 'Los pagos mínimos, al céntimo', rival: 'Reembolsos sugeridos y peticiones de pago' },
        { feature: 'Varias monedas', ludok: 'No', rival: 'Sí' },
        { feature: 'Exportar', ludok: 'Copia completa en un fichero, cuando quieras', rival: 'CSV y PDF ya no, desde que quitó Premium' },
        { feature: 'Además', ludok: 'Sushi, rondas de bebida y marcador del mus', rival: 'Gastos automáticos con la tarjeta de bunq' },
        { feature: 'Precio', ludok: 'Gratis, paga lo que quieras', rival: 'Gratis, sin anuncios' },
        { feature: 'Plataformas', ludok: 'Android', rival: 'Android e iPhone' },
      ],
      sections: [
        {
          title: 'Dos maneras de llevar las cuentas',
          body: [
            'En Tricount, el grupo vive en sus servidores: lo creas, invitas a los demás y cada uno apunta lo que paga desde su móvil. Todos ven lo mismo y al momento, incluso si apuntas sin cobertura, porque se sincroniza al volver a tener conexión. Es cómodo cuando todos la usan, y por eso hace falta que todos la tengan.',
            'Ludok Count parte de lo que pasa en la mayoría de cuadrillas: siempre hay uno que lleva las cuentas. Esa persona apunta quién pagó qué y entre quién se reparte, y cuando toca, enseña el móvil y dice quién paga a quién. Nadie más se instala nada ni se crea ninguna cuenta, y los datos no salen de su móvil.',
          ],
        },
        {
          title: 'Las cuentas, al céntimo',
          body: [
            'Cada gasto se reparte a partes iguales, por partes o por importes exactos. El dinero se guarda en céntimos enteros y el reparto siempre suma exactamente el importe: si 110 € no se dividen justos entre 6, el céntimo que sobra se lo queda quien pagó, así nadie debe de menos y nadie paga de más por redondear.',
            'Para quedar en paz, la app calcula los pagos a partir de lo que debe o le deben a cada uno en total: si A le debe a B y B le debe a C, te sale directamente «A paga a C». Con n personas, como mucho n−1 pagos. Y al pulsar «Pagado» el reembolso queda apuntado y los saldos vuelven a cuadrar.',
          ],
        },
        {
          title: 'Más que gastos',
          body: [
            'Ludok Count nació para la cuadrilla, no solo para los viajes. Lleva las sesiones de sushi en el buffet, con cuántos trozos se come cada uno y la clasificación por media (no ir no baja tu media); las rondas, con un contador por persona y por tipo de bebida y un botón de «ronda para todos»; y el marcador del mus por parejas, que se cierra solo al llegar a las piedras de la partida.',
            'Quien deja de venir se archiva, pero no se borra: su historial sigue contando. Y si la persona ya aparece en los gastos de un grupo, no se puede quitar de él, para que su deuda no se quede huérfana.',
          ],
        },
        {
          title: 'Lo que Tricount ha cambiado',
          body: [
            'Tricount es de bunq desde 2022. Con su app nueva dejó de existir Tricount Premium, y con él se fueron exportar el grupo en CSV y PDF, el modo personal, ordenar los gastos y, de momento, las estadísticas y guardar repartos personalizados; su ayuda dice que para exportar hay que escribir a soporte. A cambio, todo lo demás es gratis y sin anuncios, y si tienes tarjeta de bunq, los gastos compartidos se pueden apuntar solos.',
            'En Ludok Count, la copia de seguridad es un fichero con todo, que exportas cuando quieras desde Ajustes, y si activas la copia automática a tu Nextcloud, sube una al día.',
          ],
        },
        {
          title: 'Lo que Ludok Count no tiene',
          body: [
            'No sincroniza entre móviles: los demás no ven los saldos en el suyo, los ven en el tuyo. No lleva varias monedas, ni fotos de los tiques, ni manda peticiones de pago. Solo existe para Android y la interfaz está en castellano.',
          ],
        },
        {
          title: '¿Cuál te conviene?',
          body: [
            'Si cada uno quiere apuntar lo suyo y ver el grupo en su móvil, o vais de viaje con gastos en varias monedas, Tricount es la mejor opción, y es gratis.',
            'Si en tu cuadrilla hay uno que lleva las cuentas, si no quieres que nadie tenga que instalarse nada ni crear cuentas, o si además del bote queréis saber quién come más sushi y quién va ganando al mus, Ludok Count es para vosotros.',
          ],
        },
      ],
      sources: [
        { label: 'Tricount: funciones (en inglés)', href: 'https://www.tricount.com/en/features' },
        {
          label: 'Ayuda de Tricount: qué pasó con Tricount Premium (en inglés)',
          href: 'https://help.tricount.com/articles/what-happened-with-tricount-premium',
        },
        {
          label: 'TechCrunch: bunq compra Tricount (2022, en inglés)',
          href: 'https://techcrunch.com/2022/05/03/bunq-to-acquire-group-expenses-app-tricount/',
        },
        { label: 'Ludok Count en GitHub', href: 'https://github.com/iamLudok/Ludok-count' },
      ],
    },
    en: {
      title: 'Ludok Count vs Tricount: your group’s expenses, on a single phone',
      description:
        'Tricount splits a group’s expenses with everyone’s phones in sync; Ludok Count is run by one person, with no account and no servers, and also tracks sushi, drink rounds and mus. What each one does and when the other one suits you better.',
      lead: 'Tricount is the classic app for splitting costs on a trip or in a shared flat: everyone logs what they pay from their own phone and the app says who owes whom. Ludok Count does the maths just as well, but with a different idea: one person runs it and logs for everyone, and nobody else has to install anything.',
      table: [
        { feature: 'Who logs', ludok: 'One person, for the whole group', rival: 'Everyone from their own phone' },
        { feature: 'Who has to install it', ludok: 'Only the person running it', rival: 'Anyone who wants to log or see the group' },
        { feature: 'Where the data is', ludok: 'On your phone, backed up to a file or your Nextcloud', rival: 'On their servers, to keep the group in sync' },
        { feature: 'How it splits', ludok: 'Equally, by shares or by exact amounts', rival: 'Equally or by adjusting each person’s share' },
        { feature: 'Settling up', ludok: 'The fewest payments, to the cent', rival: 'Suggested repayments and payment requests' },
        { feature: 'Multiple currencies', ludok: 'No', rival: 'Yes' },
        { feature: 'Export', ludok: 'A full backup to a file, whenever you want', rival: 'No more CSV or PDF since Premium was dropped' },
        { feature: 'Also', ludok: 'Sushi, drink rounds and a mus scoreboard', rival: 'Automatic expenses with a bunq card' },
        { feature: 'Price', ludok: 'Free, pay what you want', rival: 'Free, no ads' },
        { feature: 'Platforms', ludok: 'Android', rival: 'Android and iPhone' },
      ],
      sections: [
        {
          title: 'Two ways to keep the accounts',
          body: [
            'In Tricount, the group lives on their servers: you create it, invite the others, and everyone logs what they pay from their own phone. Everyone sees the same thing right away, even if you log with no signal, because it syncs once you are back online. It is handy when everyone uses it, and that is why everyone needs to have it.',
            'Ludok Count starts from what happens in most groups of friends: there is always one person who keeps the accounts. That person logs who paid what and who it is split between, and when the time comes, shows their phone and says who pays whom. Nobody else installs anything or creates an account, and the data never leaves their phone.',
          ],
        },
        {
          title: 'The maths, to the cent',
          body: [
            'Each expense is split equally, by shares or by exact amounts. Money is stored as whole cents and the split always adds up to exactly the amount: if €110 does not divide evenly among 6, the leftover cent goes to whoever paid, so nobody owes too little and nobody pays more because of rounding.',
            'To settle up, the app works out payments from what each person owes or is owed in total: if A owes B and B owes C, you get “A pays C” straight away. With n people, at most n−1 payments. And tapping Pagado (paid) records the reimbursement so the balances add up again.',
          ],
        },
        {
          title: 'More than expenses',
          body: [
            'Ludok Count was made for a group of friends, not just for trips. It tracks sushi buffet sessions, with how many pieces each person eats and a ranking by average (not going does not lower your average); drink rounds, with a counter per person and per type of drink and a “round for everyone” button; and the scoreboard for mus, the Spanish card game played in pairs, which closes itself when a pair reaches the target.',
            'Someone who stops coming is archived, not deleted: their history still counts. And if a person already appears in a group’s expenses, they cannot be removed from it, so their debt is never left orphaned.',
          ],
        },
        {
          title: 'What Tricount has changed',
          body: [
            'Tricount has been owned by bunq since 2022. With its new app, Tricount Premium stopped existing, and with it went exporting a group to CSV and PDF, personal mode, sorting expenses and, for now, stats and saving custom splits; its help center says that to export you have to write to support. In exchange, everything else is free with no ads, and if you have a bunq card, shared expenses can be logged automatically.',
            'In Ludok Count, the backup is a file with everything, which you export whenever you want from Settings, and if you turn on the automatic backup to your Nextcloud, it uploads one a day.',
          ],
        },
        {
          title: 'What Ludok Count does not have',
          body: [
            'It does not sync between phones: the others do not see the balances on theirs, they see them on yours. It does not handle multiple currencies, receipt photos or payment requests. It only exists for Android, with a Spanish interface.',
          ],
        },
        {
          title: 'Which one suits you?',
          body: [
            'If everyone wants to log their own expenses and see the group on their phone, or you are travelling with costs in several currencies, Tricount is the better option, and it is free.',
            'If one person in your group keeps the accounts, if you do not want anyone to have to install anything or create accounts, or if besides the kitty you want to know who eats the most sushi and who is winning at mus, Ludok Count is for you.',
          ],
        },
      ],
      sources: [
        { label: 'Tricount: features', href: 'https://www.tricount.com/en/features' },
        {
          label: 'Tricount Help: what happened with Tricount Premium',
          href: 'https://help.tricount.com/articles/what-happened-with-tricount-premium',
        },
        {
          label: 'TechCrunch: bunq to acquire group expenses app Tricount (2022)',
          href: 'https://techcrunch.com/2022/05/03/bunq-to-acquire-group-expenses-app-tricount/',
        },
        { label: 'Ludok Count on GitHub', href: 'https://github.com/iamLudok/Ludok-count' },
      ],
    },
  },
};

export default post;
