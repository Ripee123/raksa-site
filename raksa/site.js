/* Raksa website: shared language, theme and settings-panel behaviour for every page. */
(() => {
  'use strict';

  /* Google Play store listing. Set the final URL here once the app is published;
     until then the home page shows a neutral "Coming to Google Play" state. */
  const PLAY_STORE_URL = '';

  const STRINGS = {
    fi: {
      skip: 'Siirry sisältöön', subtitle: 'Rakennuslaskuri', settings: 'Asetukset', language: 'Kieli', theme: 'Teema',
      system: 'Järjestelmä', light: 'Vaalea', dark: 'Tumma', privacy: 'Tietosuoja', home: 'Etusivu', support: 'Tuki', footerNav: 'Alatunniste',
      version: 'Versio 1.3.173',
      pageTitle: 'Raksa | Rakennuslaskuri',
      pageDescription: 'Raksa on Android-sovellus rakentamisen laskentaan: suorakulmainen kolmio, mitoitus, pinta-alat ja tilavuudet 3D-kuvineen. Laskimet toimivat ilman verkkoyhteyttä ja käyttäjätiliä.',
      ogDescription: 'Kolmiolaskin, mitoitus, pinta-alat ja tilavuudet rakennustyön käytännön tilanteisiin. Laskimet toimivat ilman verkkoyhteyttä.',
      ogImageAlt: 'Raksa-rakennuslaskurin logo ja pinta-alanäkymä',
      eyebrow: 'Android-sovellus rakentamiseen',
      title: 'Mitat ja jaot selkeästi työmaalla',
      lead: 'Raksa ratkaisee suorakulmaisen kolmion, laskee mittapisteet toistuville rakenteille, kuten tolppajaolle ja rimoitukselle, sekä laskee eri muotojen pinta-alat ja tilavuudet. Laskimet toimivat ilman verkkoyhteyttä ja käyttäjätiliä.',
      explore: 'Katso työkalut', joinTest: 'Liity testaajaksi',
      status: 'Android 8.0 tai uudempi',
      playComing: 'Tulossa Google Playhin', playGet: 'Lataa Google Playsta',
      toolsEyebrow: 'Työkalut', toolsTitle: 'Neljä laskinta rakentamiseen',
      triangleTitle: 'Kolmiolaskin',
      triangleText: 'Anna kaksi arvoa, joista ainakin toinen on sivu. Raksa laskee muut sivut, kulmat, pinta-alan, piirin ja kaltevuuden jo kirjoittaessasi.',
      tri1: 'Esimerkiksi ristimitat, kattokaltevuus ja vinotuen pituus',
      tri2: 'Kulmasäädin pysähtyy yleisiin kaltevuuksiin, kuten 1:2 ja 30°',
      tri3: 'Kolmion kuvaa voi zoomata ja tarkastella koko näytössä',
      triangleAlt: 'Raksan kolmiolaskin: kateetit 3600 mm ja 1200 mm, tuloksena hypotenuusa 3794.73 mm, kulmat 18.43° ja 71.57°, kolmion kuva, pinta-ala, piiri ja kaltevuus 1:3',
      dimTitle: 'Mitoitus',
      dimText: 'Laske mittapisteet ja materiaalien paikat aloituksen, jaon, mitan tai pisteiden määrän perusteella. Tulos päivittyy heti, kun muutat arvoja.',
      dim1: 'Kolme laskentatapaa: Jaotettu (tunnettu pisteiden määrä), Mitoitettu (kiinteä jako annettuun mittaan) ja Sovitettu (jako sovitetaan annettuun pituuteen)',
      dim2: 'Materiaalin vahvuus, keskitys välin tai pisteen mukaan sekä lukittava mitta tai jako',
      dim3: 'Mittajana, jota voi zoomata koko näytössä, ja mittapisteiden lista',
      dimensionsAlt: 'Raksan mitoitus: Mitoitettu-tila, mitta 3000 mm, jako 600 mm ja materiaali 48 mm, tuloksena kuusi pistettä, mittajana ja listaus',
      areasTitle: 'Pinta-alat',
      areasText: 'Laske pohjan, yläpinnan ja sivujen pinta-alat erikseen ja yhteensä. Valitse muoto ja anna mitat – kaksi mittaa riittää alkuun.',
      area1: 'Nelikulmio ja ympyrä; yläpinta tasainen, vino, taitettu tai viistetty ja nurkkiin 0–4 sisennystä',
      area2: 'Aukot suorakaiteena tai ympyränä valitulta pinnalta – sijainnin voi siirtää vetämällä – ja kappalemäärä',
      area3: '3D-kuva: käännä, zoomaa, muuta mittoja vetämällä ja tarkastele koko näytössä',
      areasAlt: 'Raksan pinta-alat: nelikulmio taitetulla yläpinnalla 6000 × 4000 × 2500 mm ja harja 4200 mm, 3D-kuva ja pohja 24 m²',
      volumesTitle: 'Tilavuudet',
      volumesText: 'Laske kappaleen tilavuus, paino ja litrat – esimerkiksi betonivalu, perustus tai astian vesimäärä.',
      vol1: 'Nelikulmio samoin yläpinnoin ja sisennyksin kuin pinta-aloissa, ympyrä ja pallo sekä perustus: pilariantura tai antura-sokkeli, myös suorakaiteen muotoisena renkaana',
      vol2: 'Määrä, hävikki ja paino materiaalin tiheydestä valmiilla materiaaleilla; perustuksen osat eriteltyinä',
      vol3: 'Tulos myös litroina ja 3D-kuva kappaleesta',
      volumesAlt: 'Raksan tilavuudet: antura-sokkeli renkaana 8000 × 6000 mm, 3D-kuva, antura 2.74 m³, sokkeli 3.7 m³ ja tilavuus yhteensä 6.44 m³',
      featuresEyebrow: 'Ominaisuudet', featuresTitle: 'Tehty käytännön työhön',
      f1Title: 'Laskimet ilman verkkoyhteyttä',
      f1Text: 'Laskenta tapahtuu puhelimessa, eikä käyttäjätiliä tarvita. Verkkoyhteys tarvitaan vain, kun otat käyttöön automaattisesti käännetyn kielen.',
      f2Title: 'Kopioi, jaa ja vie',
      f2Text: 'Tulosarvon napautus kopioi luvun, jakopainike lähettää tulokset kuvana ja vientipainike siirtää mitat toiseen laskimeen, esimerkiksi kolmiosta tilavuuteen.',
      f3Title: 'Tallentuu automaattisesti',
      f3Text: 'Arvot ja asetukset ovat tallessa, kun avaat sovelluksen uudelleen. Tyhjennyksen voi perua.',
      f4Title: 'Omat asetukset',
      f4Text: 'Mitat millimetreinä, 0–3 desimaalia, järjestelmän, vaalea tai tumma teema sekä etusivun laskimet haluamaasi järjestykseen.',
      f5Title: 'Kielet',
      f5Text: 'Sovellus on suomeksi ja englanniksi. Lisäksi yli 50 kieltä on saatavilla automaattisena käännöksenä, joka voi olla epätarkka.',
      f6Title: 'Laskut suoraan kenttään',
      f6Text: 'Raksan oma laskinnäppäimistö: kirjoita kenttään lasku, kuten 2400 ÷ 4 + 15, ja näet tuloksen heti.',
      development: 'Kehitys', grow: 'Raksa kasvaa harkitusti',
      growText: 'Sovellusta laajennetaan vaiheittain pitäen työkalut selkeinä, käytännöllisinä ja ilman verkkoyhteyttä toimivina.',
      next1: 'Lisää rakentamisen laskureita ja käytännön työkaluja', next2: 'Nykyisten laskimien hiominen käyttäjien palautteen perusteella',
      notice: 'Raksa on laskennan ja mitoituksen apuväline. Tarkista syötetyt arvot, tulokset ja kriittiset mitat ennen työn toteuttamista.',
      privacyPageTitle: 'Raksa | Tietosuojaseloste',
      privacyDescription: 'Raksa-Android-sovelluksen ja raksa-verkkosivun tietosuojaseloste.',
      privacyEyebrow: 'Raksa · Rakennuslaskuri', privacyTitle: 'Tietosuojaseloste',
      privacyLead: 'Raksa-Android-sovelluksen ja tämän verkkosivun tietojen käsittely',
      metaPackage: 'Pakettitunnus', metaVersion: 'Sovellusversio', metaUpdated: 'Päivitetty',
      supportPageTitle: 'Raksa | Tuki ja palaute',
      supportDescription: 'Raksa-sovelluksen tuki: ongelmaraportin sisältö, yhteystiedot, sovelluksen tietojen tyhjentäminen ja käyttöohjeita.',
      supportEyebrow: 'Raksa · Rakennuslaskuri', supportTitle: 'Tuki ja palaute',
      supportLead: 'Näin saat apua Raksan käyttöön ja ilmoitat ongelmasta tai palautteesta.',
      mainNav: 'Päävalikko', menu: 'Valikko', navBeta: 'Testaus',
      betaPageTitle: 'Raksa | Beta-testaus',
      betaDescription: 'Liity Raksan testaajaksi: ohjeet Raksan Google-ryhmään ja Google Playn suljettuun Android-testiin liittymiseen.'
    },
    en: {
      skip: 'Skip to content', subtitle: 'Construction calculator', settings: 'Settings', language: 'Language', theme: 'Theme',
      system: 'System', light: 'Light', dark: 'Dark', privacy: 'Privacy', home: 'Home', support: 'Support', footerNav: 'Footer',
      version: 'Version 1.3.173',
      pageTitle: 'Raksa | Construction calculator',
      pageDescription: 'Raksa is an Android app for construction calculations: right triangles, dimensioning, areas and volumes with 3D views. The calculators work offline and without a user account.',
      ogDescription: 'Triangle calculator, dimensioning, areas and volumes for practical construction work. The calculators work offline.',
      ogImageAlt: 'Raksa construction calculator logo and areas screen',
      eyebrow: 'Android app for construction',
      title: 'Clear measurements and layouts on site',
      lead: 'Raksa solves right triangles, calculates measurement points for repeating structures such as stud and batten spacing, and works out areas and volumes of different shapes. The calculators work offline and without a user account.',
      explore: 'View the tools', joinTest: 'Become a tester',
      status: 'Android 8.0 or later',
      playComing: 'Coming to Google Play', playGet: 'Get it on Google Play',
      toolsEyebrow: 'Tools', toolsTitle: 'Four calculators for construction',
      triangleTitle: 'Triangle calculator',
      triangleText: 'Enter two values, at least one of them a side. Raksa calculates the remaining sides, angles, area, perimeter and slope ratio as you type.',
      tri1: 'For example diagonal checks, roof pitch and brace length',
      tri2: 'The angle slider snaps to common slopes such as 1:2 and 30°',
      tri3: 'The triangle diagram can be zoomed and viewed in full screen',
      triangleAlt: 'Raksa triangle calculator: legs 3600 mm and 1200 mm, giving a hypotenuse of 3794.73 mm, angles of 18.43° and 71.57°, the triangle diagram, area, perimeter and a slope ratio of 1:3',
      dimTitle: 'Dimensioning',
      dimText: 'Calculate measurement points and material positions from a start, spacing, dimension or number of points. The result updates as soon as you change a value.',
      dim1: 'Three ways to calculate: Distributed (a known number of points), Dimensioned (a fixed spacing within a given length) and Fitted (spacing fitted to a given length)',
      dim2: 'Material thickness, centring on a gap or a point, and a lockable length or spacing',
      dim3: 'A measurement line you can zoom in full screen, and a list of points',
      dimensionsAlt: 'Raksa dimensioning: Dimensioned mode, dimension 3000 mm, spacing 600 mm and material 48 mm, giving six points, the measurement line and the listing',
      areasTitle: 'Areas',
      areasText: 'Calculate the base, top and side areas separately and in total. Choose a shape and enter the dimensions – two dimensions are enough to start.',
      area1: 'Rectangle and circle; a flat, sloped, folded or chamfered top and 0–4 corner notches',
      area2: 'Openings as rectangles or circles on a chosen surface – drag to move them – and quantity',
      area3: 'A 3D view: rotate, zoom, change dimensions by dragging and view in full screen',
      areasAlt: 'Raksa areas: a rectangle with a folded top, 6000 × 4000 × 2500 mm and ridge 4200 mm, with a 3D view and a base of 24 m²',
      volumesTitle: 'Volumes',
      volumesText: 'Calculate the volume, weight and litres of a piece – for example a concrete pour, a foundation or the water in a container.',
      vol1: 'A rectangle with the same tops and notches as in areas, a circle and a sphere, and foundations: a pad footing or a strip footing with plinth, also as a rectangular ring',
      vol2: 'Quantity, waste and weight from the material density, with preset materials; foundation parts itemised',
      vol3: 'The result also in litres, and a 3D view of the piece',
      volumesAlt: 'Raksa volumes: a strip footing with plinth as a ring of 8000 × 6000 mm, with a 3D view, footing 2.74 m³, plinth 3.7 m³ and a total volume of 6.44 m³',
      featuresEyebrow: 'Features', featuresTitle: 'Built for practical work',
      f1Title: 'Calculators work offline',
      f1Text: 'Calculations run on your phone, and no user account is needed. A network connection is needed only when you set up an automatically translated language.',
      f2Title: 'Copy, share and send',
      f2Text: 'Tap a result value to copy the number, share the results as an image, or send the dimensions to another calculator, for example from a triangle to a volume.',
      f3Title: 'Saved automatically',
      f3Text: 'Values and settings are kept when you reopen the app. Clearing can be undone.',
      f4Title: 'Your settings',
      f4Text: 'Dimensions in millimetres, 0–3 decimal places, a system, light or dark theme, and the home screen calculators in your preferred order.',
      f5Title: 'Languages',
      f5Text: 'The app is in Finnish and English. More than 50 other languages are available as automatic translations, which may be inaccurate.',
      f6Title: 'Calculations in the field',
      f6Text: 'Raksa\'s own calculator keypad: type a calculation such as 2400 ÷ 4 + 15 into a field and see the result right away.',
      development: 'Development', grow: 'Raksa grows with purpose',
      growText: 'The app is expanded step by step, keeping the tools clear, practical and usable offline.',
      next1: 'More construction calculators and practical tools', next2: 'Refining the current calculators based on user feedback',
      notice: 'Raksa is a calculation and dimensioning aid. Check entered values, results and critical dimensions before carrying out the work.',
      privacyPageTitle: 'Raksa | Privacy Policy',
      privacyDescription: 'Privacy Policy for the Raksa Android app and this website.',
      privacyEyebrow: 'Raksa · Construction calculator', privacyTitle: 'Privacy Policy',
      privacyLead: 'Data handling in the Raksa Android app and on this website',
      metaPackage: 'Package name', metaVersion: 'App version', metaUpdated: 'Last updated',
      supportPageTitle: 'Raksa | Support and feedback',
      supportDescription: 'Support for the Raksa app: what to include in a problem report, contact details, clearing the app data and usage guidance.',
      supportEyebrow: 'Raksa · Construction calculator', supportTitle: 'Support and feedback',
      supportLead: 'How to get help with Raksa and report a problem or send feedback.',
      mainNav: 'Main menu', menu: 'Menu', navBeta: 'Testing',
      betaPageTitle: 'Raksa | Beta testing',
      betaDescription: 'Become a Raksa tester: how to join the Raksa Google Group and the closed Android test on Google Play.'
    }
  };

  const root = document.documentElement;
  const darkQuery = matchMedia('(prefers-color-scheme: dark)');
  /* Each page declares itself with <body data-page="…">; the title key follows from it. */
  const PAGE_TITLE_KEYS = { home: 'pageTitle', privacy: 'privacyPageTitle', support: 'supportPageTitle', beta: 'betaPageTitle' };
  const titleKey = PAGE_TITLE_KEYS[document.body.dataset.page] || PAGE_TITLE_KEYS.home;
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* storage unavailable */ } }
  };

  const resolveTheme = (mode) => (mode === 'system' ? (darkQuery.matches ? 'dark' : 'light') : mode);

  function refreshImages() {
    const theme = root.dataset.resolvedTheme === 'dark' ? 'dark' : 'light';
    const lang = root.lang === 'en' ? 'en' : 'fi';
    document.querySelectorAll('img[data-shot]').forEach((img) => {
      img.src = `assets/screens/${img.dataset.shot}-${theme}-${lang}.webp`;
    });
    document.querySelectorAll('.brand-logo').forEach((img) => {
      img.src = `assets/logo-${theme === 'dark' ? 'graphite' : 'silver'}.png`;
    });
  }

  function applyTheme(mode, save) {
    root.dataset.theme = mode;
    root.dataset.resolvedTheme = resolveTheme(mode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = root.dataset.resolvedTheme === 'dark' ? '#0E1014' : '#F5F2EC';
    if (save) store.set('raksa-theme', mode);
    refreshImages();
  }

  function applyLanguage(lang, save) {
    const copy = STRINGS[lang] ? STRINGS[lang] : STRINGS.fi;
    root.lang = STRINGS[lang] ? lang : 'fi';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const text = copy[el.dataset.i18n];
      if (text) el.textContent = text;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const text = copy[el.dataset.i18nAria];
      if (text) el.setAttribute('aria-label', text);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const text = copy[el.dataset.i18nAlt];
      if (text) el.alt = text;
    });
    document.querySelectorAll('[data-i18n-content]').forEach((el) => {
      const text = copy[el.dataset.i18nContent];
      if (text) el.content = text;
    });
    document.querySelectorAll('time[datetime]').forEach((el) => {
      el.textContent = new Intl.DateTimeFormat(root.lang === 'en' ? 'en-GB' : 'fi-FI', { dateStyle: 'long' })
        .format(new Date(`${el.dateTime}T12:00:00`));
    });
    if (copy[titleKey]) document.title = copy[titleKey];
    if (save) store.set('raksa-language', root.lang);
    refreshImages();
  }

  /* Contact details are kept out of the HTML source to reduce scraping; they are decoded only in the browser.
     The developer's name is shown only where it is required: as the controller in the privacy policy. */
  const decode = (value) => [...atob(value)].reverse().join('');
  const CONTACT = { name: 'aWhvTCBvdHNpUg==', email: 'bW9jLmxpYW1nQG9sYWtpci5pa3V0' };
  document.querySelectorAll('[data-contact] .reveal').forEach((btn) => {
    btn.addEventListener('click', () => {
      const address = decode(CONTACT.email);
      const holder = btn.parentElement;
      if (!holder) return;
      const link = document.createElement('a');
      link.href = `mailto:${address}`;
      link.textContent = address;
      if (holder.dataset.contact === 'controller') holder.replaceChildren(document.createTextNode(`${decode(CONTACT.name)} · `), link);
      else holder.replaceChildren(link);
      link.focus();
    });
  });

  if (PLAY_STORE_URL) {
    document.querySelectorAll('[data-play-store]').forEach((pending) => {
      const link = document.createElement('a');
      link.className = 'button primary play-link';
      link.href = PLAY_STORE_URL;
      link.rel = 'noopener';
      const label = pending.querySelector('[data-i18n]');
      if (label) label.dataset.i18n = 'playGet';
      link.append(...pending.childNodes);
      pending.replaceWith(link);
    });
  }

  const themeSelect = document.getElementById('theme');
  const languageSelect = document.getElementById('language');
  const button = document.getElementById('settingsButton');
  const panel = document.getElementById('settingsPanel');

  applyTheme(['light', 'dark'].includes(root.dataset.theme) ? root.dataset.theme : 'system', false);
  applyLanguage(root.lang, false);
  if (themeSelect) {
    themeSelect.value = root.dataset.theme;
    themeSelect.addEventListener('change', (e) => applyTheme(e.target.value, true));
  }
  if (languageSelect) {
    languageSelect.value = root.lang;
    languageSelect.addEventListener('change', (e) => applyLanguage(e.target.value, true));
  }
  darkQuery.addEventListener?.('change', () => { if (root.dataset.theme === 'system') applyTheme('system', false); });

  /* Header popups: the settings panel and, on narrow screens, the navigation menu. Only one is open at a time. */
  const menuButton = document.getElementById('menuButton');
  const nav = document.getElementById('siteNav');
  const popups = [];
  if (button && panel) {
    popups.push({ button, isOpen: () => !panel.hidden, set: (open) => { panel.hidden = !open; }, scope: '.settings' });
  }
  if (menuButton && nav) {
    popups.push({ button: menuButton, isOpen: () => nav.classList.contains('open'), set: (open) => nav.classList.toggle('open', open), scope: '#siteNav, #menuButton' });
  }
  const setPopup = (popup, open, returnFocus) => {
    popup.set(open);
    popup.button.setAttribute('aria-expanded', String(open));
    if (!open && returnFocus) popup.button.focus();
  };
  popups.forEach((popup) => {
    popup.button.addEventListener('click', () => {
      const open = !popup.isOpen();
      popups.forEach((other) => { if (other !== popup && other.isOpen()) setPopup(other, false, false); });
      setPopup(popup, open, false);
    });
  });
  document.addEventListener('click', (e) => {
    popups.forEach((popup) => { if (popup.isOpen() && !e.target.closest(popup.scope)) setPopup(popup, false, false); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') popups.forEach((popup) => { if (popup.isOpen()) setPopup(popup, false, true); });
  });
  addEventListener('pagehide', () => popups.forEach((popup) => setPopup(popup, false, false)));
})();
