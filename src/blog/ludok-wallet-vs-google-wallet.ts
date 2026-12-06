// Ludok Wallet frente a Google Wallet: entradas y tarjetas en móviles sin Google.
import type { Post } from './types';

const post: Post = {
  slug: 'ludok-wallet-vs-google-wallet',
  app: 'wallet',
  rival: 'Google Wallet',
  date: '2026-11-28',
  text: {
    es: {
      title: 'Ludok Wallet vs Google Wallet: entradas y tarjetas sin Google',
      description:
        'Google Wallet paga con el móvil, pero pide cuenta y servicios de Google. Ludok Wallet guarda entradas, tarjetas de fidelidad, tarjetas de visita y vinilos sin nada de Google. Qué hace cada una y qué no.',
      lead: 'Google Wallet es la cartera que viene con Android: paga con el móvil y guarda entradas y tarjetas de fidelidad. Ludok Wallet nació en GrapheneOS, donde Google Wallet no es una opción, para guardar esas entradas y tarjetas, y de paso las tarjetas de visita y la colección de vinilos, sin cuenta y sin servicios de Google.',
      table: [
        { feature: 'Pagar con el móvil', ludok: 'No', rival: 'Sí: es su función principal' },
        { feature: 'Cuenta y servicios de Google', ludok: 'No hacen falta', rival: 'Obligatorios' },
        { feature: 'Entradas', ludok: 'Desde una foto, una captura o un PDF', rival: 'Sí, sobre todo las que el organizador emite para Google Wallet' },
        { feature: 'Tarjetas de fidelidad', ludok: 'Sí, con su código, sin conexión', rival: 'Sí, y algunas con el saldo al día' },
        { feature: 'Tarjetas de visita', ludok: 'Sí, se rellenan solas con una foto', rival: 'No' },
        { feature: 'Colección de vinilos', ludok: 'Sí, con su valor', rival: 'No' },
        { feature: 'Precio', ludok: 'Gratis, paga lo que quieras', rival: 'Gratis' },
      ],
      sections: [
        {
          title: 'Lo primero: Ludok Wallet no paga',
          body: [
            'Si lo que buscas es pagar acercando el móvil al datáfono, Ludok Wallet no lo hace: eso lo hacen Google Wallet o la app de tu banco. Ludok Wallet es una cartera de lo demás: lo que en la cartera de verdad acaba entre el DNI y los tiques.',
          ],
        },
        {
          title: 'Hecha para móviles sin Google',
          body: [
            'Google Wallet necesita una cuenta de Google y los servicios de Google Play. En GrapheneOS y en otros Android sin Google no es una opción, y ahí entradas y tarjetas acaban perdidas entre correos, PDF y capturas.',
            'Ludok Wallet no pide nada de eso. Los modelos que leen el texto y los códigos van dentro de la app, así que las fotos de tus tarjetas y entradas se leen en el móvil y no se suben a ningún sitio. Todo se guarda en una base de datos dentro de la app, sin cuenta ni nube.',
          ],
        },
        {
          title: 'Entradas y tarjetas de fidelidad',
          body: [
            'Para añadir una entrada, eliges la cámara, una imagen de la galería o un PDF. La app lee el código y, con el texto, el título, el sitio, la fecha y el precio, y te deja el formulario relleno para que lo confirmes. Entiende 13 formatos de código, de QR y Aztec a PDF417 o EAN-13, y al abrirla sube el brillo al máximo para que se escanee en la puerta.',
            'Las tarjetas de fidelidad y de socio van junto a las entradas. Si la tienes en la versión web de Google Wallet, basta con una captura: la app saca el código de la imagen. El saldo no se sincroniza, porque vive en el servidor de cada tienda; en su lugar guardas los enlaces de la tarjeta y los abres con un toque.',
          ],
        },
        {
          title: 'Lo que Google Wallet no guarda',
          body: [
            'Las tarjetas de visita: haz una foto por delante y por detrás y la app rellena los teléfonos, el correo, la dirección y la web. Y tu colección de vinilos: portada, sello, número de catálogo, estado con la escala Goldmine, lo que pagaste y lo que vale, con un enlace a su búsqueda en Discogs.',
          ],
        },
        {
          title: 'Lo que no tiene',
          body: [
            'Además de no pagar, no recibe entradas ni tarjetas directamente de las empresas, no actualiza saldos ni puntos y no tiene tarjetas de embarque con avisos de la aerolínea. No hay sincronización entre dispositivos: haces copia a un fichero, fotos incluidas, o a tu Nextcloud. Es solo para Android y está en castellano.',
          ],
        },
        {
          title: '¿Cuál te conviene?',
          body: [
            'Si tienes un Android con Google y quieres pagar con el móvil, Google Wallet. Nada que pensar.',
            'Si usas GrapheneOS u otro Android sin Google, o simplemente no quieres que tus entradas y tarjetas pasen por una cuenta de Google, Ludok Wallet las guarda en tu móvil, junto a tus tarjetas de visita y tus vinilos.',
          ],
        },
      ],
      sources: [
        { label: 'Ayuda de Google Wallet', href: 'https://support.google.com/wallet/' },
        { label: 'GrapheneOS: Google Play en sandbox (en inglés)', href: 'https://grapheneos.org/usage#sandboxed-google-play' },
        { label: 'Ludok Wallet en GitHub', href: 'https://github.com/iamLudok/Ludok-wallet' },
      ],
    },
    en: {
      title: 'Ludok Wallet vs Google Wallet: tickets and cards without Google',
      description:
        'Google Wallet pays with your phone, but needs a Google account and Google services. Ludok Wallet keeps tickets, loyalty cards, business cards and vinyl records with nothing from Google. What each one does and what it does not.',
      lead: 'Google Wallet is the wallet that comes with Android: it pays with your phone and keeps tickets and loyalty cards. Ludok Wallet was born on GrapheneOS, where Google Wallet is not an option, to keep those tickets and cards, and also business cards and your vinyl collection, with no account and no Google services.',
      table: [
        { feature: 'Pay with your phone', ludok: 'No', rival: 'Yes: it is its main feature' },
        { feature: 'Google account and services', ludok: 'Not needed', rival: 'Required' },
        { feature: 'Tickets', ludok: 'From a photo, a screenshot or a PDF', rival: 'Yes, mainly those the organizer issues for Google Wallet' },
        { feature: 'Loyalty cards', ludok: 'Yes, with their code, offline', rival: 'Yes, some with an up-to-date balance' },
        { feature: 'Business cards', ludok: 'Yes, filled in from a photo', rival: 'No' },
        { feature: 'Vinyl collection', ludok: 'Yes, with its value', rival: 'No' },
        { feature: 'Price', ludok: 'Free, pay what you want', rival: 'Free' },
      ],
      sections: [
        {
          title: 'First things first: Ludok Wallet does not pay',
          body: [
            'If what you want is to pay by holding your phone to the card reader, Ludok Wallet does not do that: Google Wallet or your bank’s app do. Ludok Wallet is a wallet for everything else: the things that, in a real wallet, end up between your ID and the receipts.',
          ],
        },
        {
          title: 'Made for phones without Google',
          body: [
            'Google Wallet needs a Google account and Google Play services. On GrapheneOS and other Android phones without Google it is not an option, and there tickets and cards end up lost between emails, PDFs and screenshots.',
            'Ludok Wallet asks for none of that. The models that read text and codes are bundled in the app, so the photos of your cards and tickets are read on the phone and never uploaded anywhere. Everything is stored in a database inside the app, with no account and no cloud.',
          ],
        },
        {
          title: 'Tickets and loyalty cards',
          body: [
            'To add a ticket, you pick the camera, an image from your gallery or a PDF. The app reads the code and, from the text, the title, venue, date and price, and leaves the form filled in for you to confirm. It understands 13 code formats, from QR and Aztec to PDF417 or EAN-13, and when you open a ticket it turns the brightness all the way up so it scans at the door.',
            'Loyalty and membership cards live next to the tickets. If you have one in Google Wallet’s web version, a screenshot is enough: the app reads the code from the image. The balance does not sync, because it lives on each shop’s server; instead you save the card’s links and open them with one tap.',
          ],
        },
        {
          title: 'What Google Wallet does not keep',
          body: [
            'Business cards: take a photo of the front and back and the app fills in the phones, email, address and website. And your vinyl collection: cover, label, catalog number, condition on the Goldmine scale, what you paid and what it is worth, with a link to its Discogs search.',
          ],
        },
        {
          title: 'What it does not have',
          body: [
            'Besides not paying, it does not receive tickets or cards directly from companies, does not update balances or points, and has no boarding passes with airline alerts. There is no sync between devices: you back up to a file, photos included, or to your Nextcloud. It is Android only, with a Spanish interface.',
          ],
        },
        {
          title: 'Which one suits you?',
          body: [
            'If you have an Android phone with Google and want to pay with it, Google Wallet. Nothing to think about.',
            'If you use GrapheneOS or another Android without Google, or simply do not want your tickets and cards going through a Google account, Ludok Wallet keeps them on your phone, next to your business cards and your vinyl records.',
          ],
        },
      ],
      sources: [
        { label: 'Google Wallet Help', href: 'https://support.google.com/wallet/' },
        { label: 'GrapheneOS: sandboxed Google Play', href: 'https://grapheneos.org/usage#sandboxed-google-play' },
        { label: 'Ludok Wallet on GitHub', href: 'https://github.com/iamLudok/Ludok-wallet' },
      ],
    },
  },
};

export default post;
