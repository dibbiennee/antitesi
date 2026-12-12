import { authed, leggiJson, scriviJson, readBody } from './_lib.js';

// Unisce quello che arriva con quello gia' salvato.
//
// Serve perche' un pannello che non conosce un campo non deve distruggerlo:
// e' successo con la bio, salvata da una versione del pannello che non
// aveva ancora quei campi e azzerata di conseguenza. Chi manda un campo
// vince, anche per svuotarlo; chi non lo manda lascia le cose come stanno.
function unisci(precedente, arrivato) {
  const out = { ...(precedente || {}) };
  for (const [chiave, valore] of Object.entries(arrivato || {})) {
    if (valore && typeof valore === 'object' && !Array.isArray(valore)) {
      // testi ha un livello in piu' (lingua), ma ogni lingua arriva intera
      out[chiave] = { ...(out[chiave] || {}), ...valore };
    } else {
      out[chiave] = valore;
    }
  }
  return out;
}

// I testi del sito che si possono cambiare dal pannello, per lingua.
const CHIAVI_TESTI = ['listen', 'dates', 'releases', 'latestRelease', 'upcomingRelease', 'liveSets', 'pastDates', 'booking', 'bookingCta',
  'emptyDatesTitle', 'emptyDatesBody', 'title', 'description'];

// Whitelisted shape so the panel can only set known fields.
function cleanContent(b) {
  b = b || {};
  const s = v => (v == null ? '' : String(v).trim());
  const photos = b.photos || {};
  const links = b.links || {};
  const booking = b.booking || {};
  const zaya = b.zaya || {};
  const bio = b.bio || {};
  const radio = b.radio || {};
  const testi = b.testi || {};
  // I live set non si cambiano ancora dal pannello: qui si tiene solo la
  // forma, cosi' un salvataggio dal pannello non li cancella.
  const liveSets = (Array.isArray(b.liveSets) ? b.liveSets : [])
    .map(x => ({ title: s((x || {}).title), place: s((x || {}).place), url: s((x || {}).url), cover: s((x || {}).cover) }))
    .filter(x => x.title && x.url);
  const testiLingua = (l) => {
    const src = testi[l] || {};
    const out = {};
    for (const k of CHIAVI_TESTI) out[k] = s(src[k]);
    return out;
  };
  return {
    tagline: s(b.tagline),
    bio: { it: s(bio.it), en: s(bio.en) },
    photos: {
      profile: s(photos.profile),
      hero: s(photos.hero),
      backdrop: s(photos.backdrop),
      zayaCover: s(photos.zayaCover),
    },
    links: {
      youtube: s(links.youtube),
      spotify: s(links.spotify),
      soundcloud: s(links.soundcloud),
      tiktok: s(links.tiktok),
      instagram: s(links.instagram),
      instagramHandle: s(links.instagramHandle),
    },
    booking: { email: s(booking.email) },
    radio: {
      title: s(radio.title),
      url: s(radio.url),
      cover: s(radio.cover),
      visibile: radio.visibile !== false,
    },
    testi: { it: testiLingua('it'), en: testiLingua('en') },
    liveSets,
    zaya: {
      title: s(zaya.title),
      albumUrl: s(zaya.albumUrl),
      clipUrl: s(zaya.clipUrl),
    },
  };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    const data = await leggiJson('content.json', req);
    return res.status(200).json(data && typeof data === 'object' ? data : {});
  }

  if (req.method === 'POST') {
    if (!authed(req)) return res.status(401).json({ error: 'unauthorized' });
    const body = readBody(req);
    if (!body || typeof body !== 'object') return res.status(400).json({ error: 'expected object' });
    const precedente = await leggiJson('content.json', req);
    const clean = cleanContent(unisci(precedente, body));
    await scriviJson('content.json', clean,
      'Aggiorna contenuti dal pannello');
    return res.status(200).json({ ok: true });
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'method not allowed' });
}
