/* Raksa website: shared language, theme and settings-panel behaviour for every page. */
(() => {
  'use strict';

  const STRINGS = {
    fi: {
      skip: 'Siirry sisältöön', subtitle: 'Rakennuslaskuri', settings: 'Asetukset', language: 'Kieli', theme: 'Teema',
      system: 'Järjestelmä', light: 'Vaalea', dark: 'Tumma', privacy: 'Tietosuoja', home: 'Etusivu', support: 'Tuki', footerNav: 'Alatunniste',
      version: 'Versio 1.3.386', aiNote: 'Kehitetty tekoälyn avustamana',
      pageTitle: 'Raksa – rakennuslaskuri Androidille',
      pageDescription: 'Raksa on Android-sovellus rakentamisen laskentaan: suorakulmainen kolmio, mitoitus, pinta-alat ja tilavuudet 3D-kuvineen, portaat ja materiaalien menekki sekä DWG-, DXF- ja PDF-piirustusten katselu ja mittaus. Projektit kokoaa työmaan tiedot. Toimii ilman verkkoyhteyttä ja käyttäjätiliä.',
      ogDescription: 'Kolmiolaskin, mitoitus, pinta-alat, tilavuudet, portaat, materiaalien menekki, piirustusten mittaus ja projektit rakennustyöhön. Toimii ilman verkkoyhteyttä.',
      ogImageAlt: 'Raksa-rakennuslaskurin logo ja pinta-alanäkymä',
      eyebrow: 'Android-sovellus rakentamiseen',
      title: 'Mitat ja jaot selkeästi työmaalla',
      lead: 'Raksa laskee suorakulmaisen kolmion, tolppajaon ja rimoituksen mittapisteet, pinta-alat, tilavuudet, portaat ja materiaalien menekin. Piirustuksissa avaat DWG- ja DXF-piirustukset ja mittaat niistä. Raksa Pro lisää muun muassa Projektit, PDF-piirustukset ja kuvat sekä Menekin muut materiaalit. Kaikki toimii ilman verkkoyhteyttä ja käyttäjätiliä.',
      explore: 'Katso työkalut',
      status: 'Android 8.0 tai uudempi · Raksa Pro on kertamaksu, muu toimii ilman ostoa',
      playGet: 'Lataa Google Playsta',
      toolsEyebrow: 'Työkalut', toolsTitle: 'Kahdeksan työkalua rakentamiseen',
      triangleTitle: 'Kolmiolaskin',
      triangleText: 'Anna kaksi arvoa, joista ainakin toinen on sivu. Raksa laskee muut sivut, kulmat, pinta-alan, piirin ja kaltevuuden jo kirjoittaessasi.',
      tri1: 'Esimerkiksi ristimitat, kattokaltevuus ja vinotuen pituus',
      tri2: 'Kulmasäädin pysähtyy yleisiin kaltevuuksiin, kuten 1:2 ja 30°',
      tri3: 'Kolmion kuvaa voi zoomata ja tarkastella koko näytössä',
      triangleAlt: 'Raksan kolmiolaskin: kateetit 3000 mm ja 4000 mm, tuloksena hypotenuusa 5000 mm, kulmat 53.13° ja 36.87° sekä kolmion kuva',
      dimTitle: 'Mitoitus',
      dimText: 'Laske mittapisteet ja materiaalien paikat aloituksen, jaon, mitan tai pisteiden määrän perusteella. Tulos päivittyy heti, kun muutat arvoja.',
      dim1: 'Kolme laskentatapaa: Jaotettu (tunnettu pisteiden määrä), Mitoitettu (kiinteä jako annettuun mittaan) ja Sovitettu (jako sovitetaan annettuun pituuteen). Tilaa vaihdetaan pyyhkäisemällä.',
      dim2: 'Materiaalin vahvuus, keskitys välin tai pisteen mukaan ja lukittava mitta',
      dim3: 'Mittajana, jota voi zoomata koko näytössä, ja mittapisteiden lista',
      dimensionsAlt: 'Raksan mitoitus: Jaotettu-tila, jako 600 mm, aloitus 50 mm ja viisi pistettä, tuloksena mitta 1850 mm ja mittajana',
      areasTitle: 'Pinta-alat',
      areasText: 'Laske pohjan, yläpinnan ja sivujen pinta-alat erikseen ja yhteensä. Valitse muoto ja anna mitat. Alkuun riittää kaksi mittaa.',
      area1: 'Nelikulmio, ympyrä ja piirustuksesta mitattu Oma muoto (Raksa Pro); yläpinta tasainen, vino, taitettu tai viistetty ja nurkkiin 0–4 sisennystä',
      area2: 'Aukot suorakaiteena tai ympyränä valitulle pinnalle. Aukon voi kopioida ja siirtää 3D-kuvassa vetämällä.',
      area3: '3D-kuva: käännä, zoomaa, muuta mittoja vetämällä ja tarkastele koko näytössä',
      areasAlt: 'Raksan pinta-alat: nelikulmio taitetulla yläpinnalla 6000 × 4000 × 2500 mm ja harja 4200 mm, 3D-kuva ja yhteensä 112.3 m²',
      volumesTitle: 'Tilavuudet',
      volumesText: 'Laske esimerkiksi betonivalun, perustuksen tai astian vesimäärän tilavuus, paino ja litrat.',
      vol1: 'Nelikulmio samoin yläpinnoin ja sisennyksin kuin pinta-aloissa, ympyrä, pallo ja Oma muoto (Raksa Pro) sekä perustus: pilariantura tai antura-sokkeli, myös suorakaiteen muotoisena renkaana',
      vol2: 'Kappalemäärä ja paino materiaalin tiheydestä, valmiina tavallisten rakennusmateriaalien tiheydet. Perustuksen osat eritellään.',
      vol3: 'Tulos myös litroina ja 3D-kuva kappaleesta',
      volumesAlt: 'Raksan tilavuudet: antura-sokkeli renkaana 8000 × 6000 mm, 3D-kuva, antura 2.74 m³, sokkeli 3.7 m³ ja tilavuus yhteensä 6.44 m³',
      usageTitle: 'Menekki',
      usageText: 'Laske, paljonko materiaalia tarvitaan. Anna määrä suoraan tai tuo se Pinta-aloista, Tilavuuksista, Kolmiolaskimesta, Mitoituksesta tai Piirustuksista.',
      use1: 'Ilman ostoa: laatat laasteineen, betoni, laasti ja tasoite sekä maa-aines painona ja kuormina',
      use2: 'Raksa Prolla: levyt, lattiat ja tapetit, maalit, lakat ja vedeneriste, seinän pakkelointi, puutavara ja kiinnitystarvikkeet',
      use3: 'Tulos kokonaisina paketteina, säkkeinä tai astioina. Lisää halutessasi hinnat ja jaa tarvelista PDF:nä, tekstinä tai kuvana.',
      usageAlt: 'Raksan Menekki: pinta-ala 3000 × 2500 mm eli 7.5 m², kuva pinnasta ja materiaalina lattialaatta',
      stairsTitle: 'Portaat',
      stairsText: 'Anna kokonaisnousu, ja Raksa jakaa sen tasan nousuille. Jos portaan pituus on rajattu, anna myös kokonaisetenemä.',
      stairs1: 'Tavoitteet nousulle ja etenemälle, tai oma nousujen määrä',
      stairs2: 'Viimeinen porras on askelma tai itse kerrostaso',
      stairs3: 'Kuva mittoineen, nousukulma, askelsääntö ja huomautus, jos nousu tai etenemä ei täytä asunnon sisäportaan rajaa',
      stairsAlt: 'Raksan Portaat: kokonaisnousu 2800 mm ja kokonaisetenemä 3900 mm, tuloksena 16 nousua, joista jokainen on 175 mm, ja kuva portaista sivulta',
      drawTitle: 'Piirustukset',
      drawText: 'Avaa DWG- ja DXF-piirustukset puhelimessa ja mittaa niistä työmaalla. Raksa Prolla avautuvat myös PDF-piirustukset sekä JPG- ja PNG-kuvat. Piirustus luetaan laitteessa, eikä sitä lähetetä minnekään.',
      draw1: 'DWG AutoCAD 2000–2018 -muodoissa ja DXF, Raksa Prolla PDF, JPG ja PNG, myös suoraan tiedostonhallinnasta. Zoomaa myös yhdellä kädellä, siirrä, näytä tai piilota tasoja ja valitse malli, asettelu tai PDF:n sivu.',
      draw2: 'Mittaa etäisyys tai pinta-ala. Piste kiinnittyy kulmiin ja viivoihin, myös kuvasta tunnistettuihin. Napauta huonetta, niin Raksa tunnistaa seinät ja valitsee lattia-alan. Valitse useita alueita ja vähennä kalusteet.',
      draw3: 'Yksiköt ja kalibrointi tunnetulla mitalla. Vie mitat Kolmiolaskimeen, Mitoitukseen, Pinta-aloihin, Tilavuuksiin tai Menekkiin. Raksa Prolla alueen voi viedä myös Omaksi muodoksi.',
      drawingsAlt: 'Raksan Piirustukset: pohjapiirustus, johon on mitattu olohuoneen ja keittiön L-muotoinen pinta-ala 39.52 m² kuudesta kulmasta',
      projTitle: 'Projektit (Raksa Pro)',
      projText: 'Kokoa työmaan huoneet, laskelmat, muistilistat, kuvat, piirustukset ja aikataulu yhteen paikkaan. Omakotitalon ja remontin pohjissa on huoneet, työvaiheet ja muistilistat valmiina.',
      proj1: 'Tallenna laskimen tulos projektiin ja huoneeseen. Se avautuu myöhemmin laskimeen samoilla arvoilla.',
      proj2: 'Aikataulu aikajanana. Työvaiheet voi tuoda Microsoft Projectin XML-tiedostosta, Excelistä, CSV:stä, GanttProjectista tai ProjectLibrestä.',
      proj3: 'Projekti on vain puhelimessasi. Voit jakaa sen yhtenä tiedostona varmuuskopioksi tai toiseen puhelimeen.',
      projAlt: 'Raksan Projektit: omakotitalon perustiedot, käynnissä oleva työvaihe Runko ja vesikatto sekä huoneiden, laskelmien, muistilistojen ja kuvien määrät',
      featuresEyebrow: 'Ominaisuudet', featuresTitle: 'Tehty käytännön työhön',
      f1Title: 'Toimii ilman verkkoyhteyttä',
      f1Text: 'Laskenta ja piirustusten luku tapahtuvat puhelimessa, eikä käyttäjätiliä tarvita. Verkkoyhteys tarvitaan vain, kun otat käyttöön automaattisesti käännetyn kielen.',
      f2Title: 'Kopioi, jaa ja vie',
      f2Text: 'Tulosarvon napautus kopioi luvun. Jakopainike lähettää laskelman tekstinä, kuvana tai Raksa-tiedostona, jonka toinen avaa omassa Raksassaan. Vientipainike siirtää mitat toiseen laskimeen, esimerkiksi pinta-alan Menekkiin.',
      f3Title: 'Tallentuu automaattisesti',
      f3Text: 'Arvot ovat tallessa, kun avaat sovelluksen uudelleen. Historiasta palautat laskimen 20 viimeisintä laskelmaa, ja varmuuskopion voi tallentaa tiedostoon.',
      f4Title: 'Omat asetukset',
      f4Text: 'Metriset tai imperial-yksiköt (ft-in, ft², lb), pituusyksikkö kentittäin (mm, cm tai m), 0–3 desimaalia, vaalea tai tumma teema, näytön pito päällä ja etusivun laskimet haluamaasi järjestykseen.',
      f5Title: 'Kielet',
      f5Text: 'Sovellus on suomeksi, englanniksi ja amerikanenglanniksi. Lisäksi yli 50 kieltä on saatavilla automaattisena käännöksenä, joka voi olla epätarkka.',
      f6Title: 'Laskut ilman toista laskinta',
      f6Text: 'Kirjoita kenttään lasku, kuten 2400 ÷ 4 + 15, ja näet tuloksen heti. Alapalkista avautuu myös tavallinen laskin, joka muuntaa yksiköitä ja vie tuloksen kenttään.',
      development: 'Kehitys', grow: 'Mitä on tulossa',
      growText: 'Raksaa kehitetään vähitellen, ja uudetkin työkalut toimivat ilman verkkoyhteyttä.',
      next1: 'Lisää rakentamisen laskureita ja käytännön työkaluja', next2: 'Nykyisten laskimien hiominen käyttäjien palautteen perusteella',
      notice: 'Raksa on laskennan ja mitoituksen apuväline. Tarkista syötetyt arvot, tulokset ja kriittiset mitat ennen työn toteuttamista.',
      trademark: 'AutoCAD ja DWG ovat Autodeskin (Autodesk, Inc.) tai sen tytäryhtiöiden tavaramerkkejä tai rekisteröityjä tavaramerkkejä Yhdysvalloissa ja muissa maissa. Raksa ei ole Autodeskin tuote, eikä Autodesk ole hyväksynyt tai tukenut sitä.',
      storyOpen: 'Raksan tausta', storyFooter: 'Taustaa', storyEyebrow: 'Taustaa', close: 'Sulje',
      storyTitle: 'Rakennusalan ammattilaisen kehittämä',
      story1: 'Itse olen ammatiltani talonrakentaja ja työskennellyt rakennusalalla vuodesta 2012. Tällä hetkellä opiskelen rakennusinsinööriksi.',
      story2: 'Raksa sai alkunsa omasta tarpeesta. Halusin puhelimeen näppärän työkalun erityisesti ristimittojen laskemiseen, mutta sopivaa ei löytynyt. Kehitin siksi itselleni yksinkertaisen sovelluksen, joka palveli minua hyvin.',
      story3: 'Räätälöin sovelluksen omiin työtehtäviin sopivaksi ja hioin ominaisuudet käytännöllisiksi. Ratkaisut perustuvat laajaan työkokemukseeni, ja laskimet on tehty niihin tilanteisiin, joita rakennustyössä tulee vastaan.',
      story4: 'Laajempi jatkokehitys ja ideointi on tehty tekoälyn avustamana. Se on mahdollistanut laajemman tuotekehityksen, mutta jokainen toiminto ja yksityiskohta on mietitty tarkasti rakennustyön kannalta.',
      story5: 'Tärkeintä on selkeys, yksinkertaisuus ja nopeus.',
      privacyPageTitle: 'Raksa | Tietosuojaseloste',
      privacyDescription: 'Raksa-Android-sovelluksen ja raksa-verkkosivun tietosuojaseloste.',
      privacyEyebrow: 'Raksa · Rakennuslaskuri', privacyTitle: 'Tietosuojaseloste',
      privacyLead: 'Raksa-Android-sovelluksen ja tämän verkkosivun tietojen käsittely',
      metaPackage: 'Pakettitunnus', metaVersion: 'Sovellusversio', metaUpdated: 'Päivitetty',
      supportPageTitle: 'Raksa | Tuki ja palaute',
      supportDescription: 'Raksa-sovelluksen tuki: ongelmaraportin sisältö, yhteystiedot, sovelluksen tietojen tyhjentäminen ja käyttöohjeita.',
      supportEyebrow: 'Raksa · Rakennuslaskuri', supportTitle: 'Tuki ja palaute',
      supportLead: 'Näin saat apua Raksan käyttöön ja ilmoitat ongelmasta tai palautteesta.',
      mainNav: 'Päävalikko', menu: 'Valikko'
    },
    en: {
      skip: 'Skip to content', subtitle: 'Construction calculator', settings: 'Settings', language: 'Language', theme: 'Theme',
      system: 'System', light: 'Light', dark: 'Dark', privacy: 'Privacy', home: 'Home', support: 'Support', footerNav: 'Footer',
      version: 'Version 1.3.386', aiNote: 'Developed with AI assistance',
      pageTitle: 'Raksa – construction calculator for Android',
      pageDescription: 'Raksa is an Android app for construction calculations: right triangles, dimensioning, areas and volumes with 3D views, stairs and material usage, and viewing and measuring DWG, DXF and PDF drawings. Projects keeps the details of a site together. Works offline and without a user account.',
      ogDescription: 'Triangle calculator, dimensioning, areas, volumes, stairs, material usage, drawing measurement and projects for construction work. Works offline.',
      ogImageAlt: 'Raksa construction calculator logo and areas screen',
      eyebrow: 'Android app for construction',
      title: 'Clear measurements and layouts on site',
      lead: 'Raksa calculates right triangles, layout points for studs and battens, areas, volumes, stairs and material usage. In Drawings you open DWG and DXF drawings and measure from them. Raksa Pro adds Projects, PDF drawings and images, and the rest of the Materials calculator, among other things. Everything works offline and without a user account.',
      explore: 'View the tools',
      status: 'Android 8.0 or later · Raksa Pro is a one-time purchase, the rest works without buying it',
      playGet: 'Get it on Google Play',
      toolsEyebrow: 'Tools', toolsTitle: 'Eight tools for construction',
      triangleTitle: 'Triangle calculator',
      triangleText: 'Enter two values, at least one of them a side. Raksa calculates the remaining sides, angles, area, perimeter and slope ratio as you type.',
      tri1: 'For example diagonal checks, roof pitch and brace length',
      tri2: 'The angle slider snaps to common slopes such as 1:2 and 30°',
      tri3: 'The triangle diagram can be zoomed and viewed in full screen',
      triangleAlt: 'Raksa triangle calculator: legs 3000 mm and 4000 mm, giving a hypotenuse of 5000 mm, angles of 53.13° and 36.87°, and the triangle diagram',
      dimTitle: 'Dimensioning',
      dimText: 'Calculate measurement points and material positions from a start, spacing, dimension or number of points. The result updates as soon as you change a value.',
      dim1: 'Three ways to calculate: Distributed (a known number of points), Dimensioned (a fixed spacing within a given length) and Fitted (spacing fitted to a given length). Swipe to switch mode.',
      dim2: 'Material thickness, centring on a gap or a point, and a lockable dimension',
      dim3: 'A measurement line you can zoom in full screen, and a list of points',
      dimensionsAlt: 'Raksa dimensioning: Distributed mode, spacing 600 mm, start 50 mm and five points, giving a dimension of 1850 mm and the measurement line',
      areasTitle: 'Areas',
      areasText: 'Calculate the base, top and side areas separately and in total. Choose a shape and enter the dimensions. Two dimensions are enough to start.',
      area1: 'Rectangle, circle and a custom shape measured from a drawing (Raksa Pro); a flat, sloped, folded or chamfered top and 0–4 corner insets',
      area2: 'Openings as rectangles or circles on a chosen surface. An opening can be copied and moved by dragging it in the 3D view.',
      area3: 'A 3D view: rotate, zoom, change dimensions by dragging and view in full screen',
      areasAlt: 'Raksa areas: a rectangle with a folded top, 6000 × 4000 × 2500 mm and ridge 4200 mm, with a 3D view and a total of 112.3 m²',
      volumesTitle: 'Volumes',
      volumesText: 'Calculate the volume, weight and litres of a concrete pour, a foundation or the water in a container, for example.',
      vol1: 'A rectangle with the same tops and insets as in areas, a circle, a sphere and a custom shape (Raksa Pro), and foundations: a pad footing or a strip footing with plinth, also as a rectangular ring',
      vol2: 'Number of pieces and weight from the material density, with preset densities for common building materials. Foundation parts are itemised.',
      vol3: 'The result also in litres, and a 3D view of the piece',
      volumesAlt: 'Raksa volumes: a strip footing with plinth as a ring of 8000 × 6000 mm, with a 3D view, footing 2.74 m³, plinth 3.7 m³ and a total volume of 6.44 m³',
      usageTitle: 'Materials',
      usageText: 'Work out how much material you need. Enter the amount directly or bring it from areas, volumes, the triangle calculator, dimensioning or Drawings.',
      use1: 'Without buying anything: tiles with adhesive and grout, concrete, mortar and levelling compound, and soil by weight and in loads',
      use2: 'With Raksa Pro: boards, flooring and wallpaper, paint, lacquer and waterproofing, wall filling, timber and fasteners',
      use3: 'The result in whole packages, bags or cans. Add prices if you want and share the materials list as a PDF, text or an image.',
      usageAlt: 'Raksa Materials: an area of 3000 × 2500 mm, i.e. 7.5 m², a picture of the surface and floor tile as the material',
      stairsTitle: 'Stairs',
      stairsText: 'Enter the total rise and Raksa divides it evenly between the risers. If the length of the stairs is limited, enter the total going too.',
      stairs1: 'Targets for the riser and the going, or your own number of risers',
      stairs2: 'The last step is a tread or the floor above',
      stairs3: 'A drawing with dimensions, the angle, a step rule check, and a note if the riser or going is outside the limit for stairs inside a dwelling',
      stairsAlt: 'Raksa Stairs: total rise 2800 mm and total going 3900 mm, giving 16 risers of 175 mm each, and a side view of the stairs',
      drawTitle: 'Drawings',
      drawText: 'Open DWG and DXF drawings on your phone and measure from them on site. With Raksa Pro, PDF drawings and JPG and PNG images open too. The drawing is read on the device and is not sent anywhere.',
      draw1: 'DWG in the AutoCAD 2000–2018 formats and DXF, and with Raksa Pro PDF, JPG and PNG, also straight from your file manager. Zoom, also one-handed, pan, show or hide layers, and choose the model, a layout or a PDF page.',
      draw2: 'Measure a distance or an area. Points snap to corners and lines, also lines recognized in an image. Tap a room and Raksa finds its walls and selects the floor area. Select several areas and subtract furniture.',
      draw3: 'Units and calibration with a known dimension. Send measurements to the triangle calculator, dimensioning, areas, volumes or Materials. With Raksa Pro you can also send an area as a custom shape.',
      drawingsAlt: 'Raksa Drawings: a floor plan with the L-shaped living room and kitchen area of 39.52 m² measured from six corners',
      projTitle: 'Projects (Raksa Pro)',
      projText: 'Keep the rooms, calculations, checklists, photos, drawings and schedule of a site in one place. The detached house and renovation templates come with rooms, work stages and checklists.',
      proj1: 'Save a calculator result to a project and a room. It opens later in the calculator with the same values.',
      proj2: 'The schedule as a timeline. Work stages can be imported from Microsoft Project XML, Excel, CSV, GanttProject or ProjectLibre.',
      proj3: 'A project is only on your phone. You can share it as one file for a backup or for another phone.',
      projAlt: 'Raksa Projects: the details of a detached house, the current work stage Frame and roof, and the number of rooms, calculations, checklists and photos',
      featuresEyebrow: 'Features', featuresTitle: 'Built for practical work',
      f1Title: 'Works offline',
      f1Text: 'Calculations and drawing reading happen on your phone, and no user account is needed. A network connection is needed only when you set up an automatically translated language.',
      f2Title: 'Copy, share and send',
      f2Text: 'Tap a result value to copy the number. The share button sends the calculation as text, an image or a Raksa file that someone else opens in their own Raksa. The export button sends dimensions to another calculator, for example an area to Materials.',
      f3Title: 'Saved automatically',
      f3Text: 'Values are kept when you reopen the app. History brings back the 20 latest calculations of each calculator, and you can save a backup to a file.',
      f4Title: 'Your settings',
      f4Text: 'Metric or imperial units (ft-in, ft², lb), a length unit for each field (mm, cm or m), 0–3 decimal places, a light or dark theme, keeping the screen on, and the home screen calculators in your preferred order.',
      f5Title: 'Languages',
      f5Text: 'The app is in Finnish, English and American English. More than 50 other languages are available as automatic translations, which may be inaccurate.',
      f6Title: 'No second calculator needed',
      f6Text: 'Type a calculation such as 2400 ÷ 4 + 15 into a field and see the result right away. The bottom bar also opens a plain calculator that converts units and puts the result into a field.',
      development: 'Development', grow: 'What\'s coming',
      growText: 'Raksa is developed step by step, and new tools will also work offline.',
      next1: 'More construction calculators and practical tools', next2: 'Refining the current calculators based on user feedback',
      notice: 'Raksa is a calculation and dimensioning aid. Check entered values, results and critical dimensions before carrying out the work.',
      trademark: 'AutoCAD and DWG are trademarks or registered trademarks of Autodesk, Inc. or its subsidiaries in the USA and other countries. Raksa is not an Autodesk product and is not endorsed or sponsored by Autodesk.',
      storyOpen: 'About Raksa', storyFooter: 'Background', storyEyebrow: 'Background', close: 'Close',
      storyTitle: 'Developed by a construction professional',
      story1: 'As for me, I am a builder by trade and have worked in construction since 2012. I am currently studying to become a construction engineer.',
      story2: 'Raksa grew out of my own needs. I wanted a handy phone tool, especially for calculating diagonal measurements, but could not find a suitable one. So I built a simple app for myself, and it served me well.',
      story3: 'I tailored the app to suit my own work tasks and refined its features to be practical. The solutions are based on my broad work experience, and the calculators are made for the situations that come up in construction work.',
      story4: 'Further development and new ideas have been AI-assisted. That has made wider product development possible, but every function and detail has been carefully thought through from the point of view of construction work.',
      story5: 'What matters most is clarity, simplicity and speed.',
      privacyPageTitle: 'Raksa | Privacy Policy',
      privacyDescription: 'Privacy Policy for the Raksa Android app and this website.',
      privacyEyebrow: 'Raksa · Construction calculator', privacyTitle: 'Privacy Policy',
      privacyLead: 'Data handling in the Raksa Android app and on this website',
      metaPackage: 'Package name', metaVersion: 'App version', metaUpdated: 'Last updated',
      supportPageTitle: 'Raksa | Support and feedback',
      supportDescription: 'Support for the Raksa app: what to include in a problem report, contact details, clearing the app data and usage guidance.',
      supportEyebrow: 'Raksa · Construction calculator', supportTitle: 'Support and feedback',
      supportLead: 'How to get help with Raksa and report a problem or send feedback.',
      mainNav: 'Main menu', menu: 'Menu'
    }
  };

  const root = document.documentElement;
  const darkQuery = matchMedia('(prefers-color-scheme: dark)');
  /* Each page declares itself with <body data-page="…">; the title key follows from it. */
  const PAGE_TITLE_KEYS = { home: 'pageTitle', privacy: 'privacyPageTitle', support: 'supportPageTitle' };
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
     The developer's name is shown in the privacy policy (controller) and, by the owner's choice, signs the home page background story. */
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

  /* Background story dialog (home page): opened from the hero and the footer; Esc and a click outside close it. */
  const story = document.getElementById('storyDialog');
  if (story && typeof story.showModal === 'function') {
    let opener = null;
    document.querySelectorAll('[data-story-open]').forEach((btn) => btn.addEventListener('click', () => {
      opener = btn;
      popups.forEach((popup) => { if (popup.isOpen()) setPopup(popup, false, false); });
      story.showModal();
    }));
    story.querySelector('[data-story-close]')?.addEventListener('click', () => story.close());
    story.addEventListener('click', (e) => { if (e.target === story) story.close(); });
    story.addEventListener('close', () => opener?.focus());
  } else {
    document.querySelectorAll('[data-story-open]').forEach((btn) => { btn.hidden = true; });
  }
})();
