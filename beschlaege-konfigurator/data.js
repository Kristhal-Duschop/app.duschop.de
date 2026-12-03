/* ============================================================
   BESCHLAEGE-KONFIGURATOR, Daten v2 (Phase 4)
   Hybrid: Live-Shopify-Fetch fuer Bestand/Preis/Bild,
           statische Annotations fuer Klassifizierung
   Wird vom Wizard in index.html geladen.
   ============================================================ */

(function (global) {
    'use strict';
    // products[]: Annotationen pro Shopify-handle.
    //   Live aus duschop.de (Collection beschlagsteile-...) bringt Title,
    //   Image, Preis und Tags mit. Was hier steht: Kategorie + Untertyp +
    //   manuell gepflegte Felder, die nicht aus Shopify-Daten ableitbar sind.
    const products = [

    // ===================== SCHARNIERE =====================

    // --- Pendeltuerband Glas-Wand ---
    {
        id: 'bellagio-gw-90',
        title: 'Bellagio Pendelt\u00fcrband 90\u00b0 Glas-Wand BEL344',
        handle: 'bellagio-pendelturband-90-glas-wand-anschraubplatte-einseitig-inkl-abdeckplatten-bel344',
        kategorie: 'scharnier',
        montage: 'glas-wand',
        typ: 'pendel',
        winkel: 90,
        hebeSenk: false,
        glasdicken: '8/10 mm',
        tragkraft: '50 kg',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt'],
        price: '78,15',
        priceMax: '139,90',
        desc: 'Eckiges Pendelt\u00fcrband, 50 kg Tragkraft, 8 oder 10 mm ESG. 11 Oberfl\u00e4chen.',
        serie: 'Bellagio'
    },
    {
        id: 'lugano-gw-90',
        title: 'Lugano Scharnier 90\u00b0 Glas-Wand Hebe-Senk LUG044',
        handle: 'lugano-duschband-90-glas-wand-mit-hebe-senk-funktion',
        kategorie: 'scharnier',
        montage: 'glas-wand',
        typ: 'pendel',
        winkel: 90,
        hebeSenk: true,
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','messing-matt','bronze-matt'],
        price: '59,90',
        priceMax: '98,90',
        desc: 'Fl\u00e4chenb\u00fcndiges Pendelt\u00fcrband mit Hebe-Senk-Funktion. Rundes Design.',
        serie: 'Lugano'
    },
    {
        id: 'nobiallo-gw-90',
        title: 'Nobiallo Pendelt\u00fcrband 90\u00b0 Glas-Wand Hebe-Senk',
        handle: 'pendelturband-mit-hebe-senk-wandscharnier',
        kategorie: 'scharnier',
        montage: 'glas-wand',
        typ: 'pendel',
        winkel: 90,
        hebeSenk: true,
        glasdicken: '8/10 mm',
        tragkraft: '50 kg',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '109,90',
        priceMax: '119,90',
        desc: 'Premium Pendelt\u00fcrband mit Hebe-Senk, 50 kg Tragkraft. Rundes Design.',
        serie: 'Nobiallo'
    },
    {
        id: 'como-gw-90',
        title: 'COMO Anschlagband 90\u00b0 Glas-Wand',
        handle: 'como-anschlagband-180-glas-glas-messing-massiv-8-10-mm-esg-verdeckte-verschraubung-eckiges-design-kopie',
        kategorie: 'scharnier',
        montage: 'glas-wand',
        typ: 'anschlag',
        winkel: 90,
        hebeSenk: false,
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','messing-matt','bronze-matt'],
        price: '75,90',
        priceMax: '79,90',
        desc: 'Anschlagband (nur in eine Richtung \u00f6ffnend). Eckiges Messing-Design, verdeckte Verschraubung.',
        serie: 'COMO'
    },
    {
        id: 'emily-gw-180',
        title: 'Drehbares Wandprofil Emily Hebe-Senk 180\u00b0',
        handle: 'drehbares-duschtur-wandprofil-typ-emily',
        kategorie: 'scharnier',
        montage: 'glas-wand',
        typ: 'drehprofil',
        winkel: 180,
        hebeSenk: true,
        glasdicken: '6 mm',
        colors: ['chrom-poliert','schwarz-matt','messing-matt','silber-matt'],
        price: '179,90',
        priceMax: '199,90',
        desc: 'Drehbares Wandprofil f\u00fcr 6 mm ESG. 180\u00b0 Pendelt\u00fcr, Hebe-Senk. L\u00e4nge 1900 mm.',
        serie: 'Emily'
    },
    {
        id: 'nlo60-gw',
        title: 'Drehbares Wandprofil NLO60 eckig 8 mm',
        handle: 'drehbares-duschtuerwandprofil-nlo60-eckig-8mm',
        kategorie: 'scharnier',
        montage: 'glas-wand',
        typ: 'drehprofil',
        winkel: 180,
        hebeSenk: false,
        glasdicken: '8 mm',
        colors: ['chrom-poliert'],
        price: '179,00',
        desc: 'Eckiges Drehprofil f\u00fcr 8 mm Glas, L\u00e4nge 1900 mm. Pendelt\u00fcr-Funktion.',
        serie: 'NLO60'
    },
    {
        id: 'murello-gw-90',
        title: 'MURELLO Duscht\u00fcrband 90\u00b0 Glas-Wand Hebe-Senk MUR344',
        handle: 'murello-duschturband-90-glas-wand-pendelnd-mit-hebe-senk-flachenbundig-in-3-oberflachen',
        kategorie: 'scharnier',
        montage: 'glas-wand',
        typ: 'pendel',
        winkel: 90,
        hebeSenk: true,
        glasdicken: '8/10 mm',
        tragkraft: '45 kg',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '119,90',
        priceMax: '122,90',
        desc: 'Fl\u00e4chenb\u00fcndiges Pendelt\u00fcrband mit unsichtbarem Hebe-Senk-Mechanismus. 45 kg Tragkraft, max. 900 mm T\u00fcrbreite. DIN EN 14428 mit \u2265 100.000 Zyklen bestanden. DIN-Links und DIN-Rechts.',
        serie: 'MURELLO'
    },
    {
        id: 'altea-gw-90',
        title: 'ALTEA Anschlagband 90\u00b0 Glas-Wand ALT037',
        handle: 'altea-anschlag-duschtuerband-90-glas-wand-alt037',
        kategorie: 'scharnier',
        montage: 'glas-wand',
        typ: 'anschlag',
        winkel: 90,
        hebeSenk: false,
        glasdicken: '6-10 mm',
        tragkraft: '36 kg',
        colors: ['chrom-poliert','schwarz-matt'],
        price: '59,90',
        priceMax: '84,90',
        desc: 'Anschlagband 90\u00b0 Glas-Wand aus Messing mit verdeckter Verschraubung. F\u00fcr 6 bis 10 mm Glas, max. 711 mm T\u00fcrbreite, 36 kg.',
        serie: 'ALTEA'
    },

    // --- Pendeltuerband Glas-Glas ---
    {
        id: 'bellagio-gg-180',
        title: 'Bellagio Pendelt\u00fcrband 180\u00b0 Glas-Glas BEL380',
        handle: 'bellagio-pendelturband-180-glas-glas-farbe-bronze-geburstet-anschraubplatte-einseitig-inkl-abdeckplatten-bel380',
        kategorie: 'scharnier',
        montage: 'glas-glas',
        typ: 'pendel',
        winkel: 180,
        hebeSenk: false,
        glasdicken: '8/10 mm',
        tragkraft: '50 kg',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt'],
        price: '84,50',
        priceMax: '159,90',
        desc: 'Eckiges Pendelt\u00fcrband 180\u00b0, 50 kg Tragkraft. 11 Oberfl\u00e4chen.',
        serie: 'Bellagio'
    },
    {
        id: 'bellagio-gg-90',
        title: 'Bellagio Pendelt\u00fcrband 90\u00b0 Glas-Glas BEL392',
        handle: 'bellagio-pendelturband-90-glas-glas-anschraubplatte-einseitig-inkl-abdeckplatten-einstellbar-art-nr-bel392',
        kategorie: 'scharnier',
        montage: 'glas-glas',
        typ: 'pendel',
        winkel: 90,
        hebeSenk: false,
        glasdicken: '8/10 mm',
        tragkraft: '50 kg',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt'],
        price: '84,50',
        priceMax: '129,90',
        desc: 'Eckiges Pendelt\u00fcrband 90\u00b0, 50 kg. F\u00fcr Eck-Duschkabinen mit Glas-Glas-Verbindung.',
        serie: 'Bellagio'
    },
    {
        id: 'lugano-gg-180',
        title: 'Lugano Scharnier 180\u00b0 Glas-Glas Hebe-Senk LUG180',
        handle: 'lugano-duschband-180-glas-glas-mit-hebe-senk-funktion',
        kategorie: 'scharnier',
        montage: 'glas-glas',
        typ: 'pendel',
        winkel: 180,
        hebeSenk: true,
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','messing-matt','schwarz-matt','edelstahl-gebuerstet','bronze-matt'],
        price: '56,90',
        priceMax: '89,90',
        desc: 'Fl\u00e4chenb\u00fcndiges Pendelt\u00fcrband 180\u00b0 mit Hebe-Senk. Rundes Design.',
        serie: 'Lugano'
    },
    {
        id: 'nobiallo-gg-180',
        title: 'Nobiallo Pendelt\u00fcrband 180\u00b0 Glas-Glas Hebe-Senk',
        handle: 'pendelturband-mit-hebe-senk-funktion-glas-glas',
        kategorie: 'scharnier',
        montage: 'glas-glas',
        typ: 'pendel',
        winkel: 180,
        hebeSenk: true,
        glasdicken: '8/10 mm',
        tragkraft: '50 kg',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '119,90',
        priceMax: '129,90',
        desc: 'Premium Pendelt\u00fcrband mit Hebe-Senk, 50 kg. Glas-Glas 180\u00b0.',
        serie: 'Nobiallo'
    },
    {
        id: 'como-gg-180',
        title: 'COMO Anschlagband 180\u00b0 Glas-Glas',
        handle: 'como-anschlagband-180-glas-glas-com180',
        kategorie: 'scharnier',
        montage: 'glas-glas',
        typ: 'anschlag',
        winkel: 180,
        hebeSenk: false,
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','messing-matt','bronze-matt'],
        price: '79,90',
        priceMax: '159,90',
        desc: 'Anschlagband 180\u00b0 Glas-Glas. Eckiges Messing-Design, verdeckte Verschraubung.',
        serie: 'COMO'
    },
    {
        id: 'murello-gg-180',
        title: 'MURELLO Duscht\u00fcrband 180\u00b0 Glas-Glas Hebe-Senk MUR380',
        handle: 'murello-duschturband-180-glas-glas-pendelnd-mit-hebe-senk-flachenbundig-in-3-oberflachen',
        kategorie: 'scharnier',
        montage: 'glas-glas',
        typ: 'pendel',
        winkel: 180,
        hebeSenk: true,
        glasdicken: '8/10 mm',
        tragkraft: '45 kg',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '131,90',
        priceMax: '143,90',
        desc: 'Fl\u00e4chenb\u00fcndiges Pendelt\u00fcrband Glas-Glas mit unsichtbarem Hebe-Senk-Mechanismus. 45 kg Tragkraft, max. 900 mm T\u00fcrbreite. DIN EN 14428 mit \u2265 100.000 Zyklen bestanden. DIN-Links und DIN-Rechts.',
        serie: 'MURELLO'
    },
    {
        id: 'altea-gg-135',
        title: 'ALTEA Anschlagband 135\u00b0 Glas-Glas ALT135',
        handle: 'altea-anschlag-duschtuerband-135-glas-glas-alt135',
        kategorie: 'scharnier',
        montage: 'glas-glas',
        typ: 'anschlag',
        winkel: 135,
        hebeSenk: false,
        glasdicken: '6-10 mm',
        tragkraft: '36 kg',
        colors: ['chrom-poliert','schwarz-matt'],
        price: '89,90',
        priceMax: '94,90',
        desc: 'Anschlagband 135\u00b0 Glas-Glas aus Messing mit verdeckter Verschraubung. F\u00fcr 6 bis 10 mm Glas, max. 711 mm T\u00fcrbreite, 36 kg.',
        serie: 'ALTEA'
    },
    {
        id: 'altea-gg-180',
        title: 'ALTEA Anschlagband 180\u00b0 Glas-Glas ALT180',
        handle: 'altea-anschlag-duschtuerband-180-glas-glas-alt180',
        kategorie: 'scharnier',
        montage: 'glas-glas',
        typ: 'anschlag',
        winkel: 180,
        hebeSenk: false,
        glasdicken: '6-10 mm',
        tragkraft: '36 kg',
        colors: ['chrom-poliert','schwarz-matt'],
        price: '64,90',
        priceMax: '94,90',
        desc: 'Anschlagband 180\u00b0 Glas-Glas aus Messing mit verdeckter Verschraubung. F\u00fcr 6 bis 10 mm Glas, max. 711 mm T\u00fcrbreite, 36 kg.',
        serie: 'ALTEA'
    },

    // ===================== HALTEWINKEL =====================
    {
        id: 'bellagio-winkel-gw',
        title: 'Bellagio Winkelverbinder 90\u00b0 Glas-Wand BEL90S',
        handle: 'bellagio-winkelverbinder-glas-wand-90-bel90s',
        kategorie: 'haltewinkel',
        montage: 'glas-wand',
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt'],
        price: '47,20',
        priceMax: '71,90',
        desc: 'Massiver Messing-Winkelverbinder. 11 Oberfl\u00e4chen. Glasbohrung 16 mm erforderlich.',
        serie: 'Bellagio'
    },
    {
        id: 'lugano-winkel-gw',
        title: 'Lugano Winkelhalter 90\u00b0 Glas-Wand innen fl\u00e4chenb\u00fcndig LU90S',
        handle: 'lugano_wandwinkel',
        kategorie: 'haltewinkel',
        montage: 'glas-wand',
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','bronze-matt','messing-matt'],
        price: '79,90',
        priceMax: '79,90',
        desc: 'Fl\u00e4chenb\u00fcndiger Winkelhalter, rundes Design. Wandschenkel innenseitig (LU90S). F\u00fcnf Oberfl\u00e4chen.',
        serie: 'Lugano'
    },
    {
        id: 'lugano-winkel-gw-aussen',
        title: 'Lugano Winkelhalter 90\u00b0 Glas-Wand au\u00dfen fl\u00e4chenb\u00fcndig LU90SA',
        handle: 'lugano-winkelhalter-glas-wand-90-aussen-lu90sa',
        kategorie: 'haltewinkel',
        montage: 'glas-wand',
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '49,90',
        priceMax: '59,90',
        desc: 'Fl\u00e4chenb\u00fcndiger Winkelhalter, rundes Design. Wandschenkel au\u00dfenseitig (LU90SA), Innenseite der Dusche bleibt frei von Beschl\u00e4gen.',
        serie: 'Lugano'
    },
    {
        id: 'lugano-winkel-gg',
        title: 'Lugano Winkelhalter 90\u00b0 Glas-Glas fl\u00e4chenb\u00fcndig LU090',
        handle: 'lugano-winkelhalter-glas-glas-90-lu090',
        kategorie: 'haltewinkel',
        montage: 'glas-glas',
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','bronze-matt','messing-matt'],
        price: '59,90',
        priceMax: '89,90',
        desc: 'Fl\u00e4chenb\u00fcndiger Winkelverbinder, rundes Design, verbindet zwei Glasscheiben im 90\u00b0-Winkel ohne Wandbefestigung.',
        serie: 'Lugano'
    },
    {
        id: 'bellagio-winkel-gg',
        title: 'Bellagio Winkelverbinder 90\u00b0 Glas-Glas BEL090',
        handle: 'bellagio-winkelverbinder-90-glas-glas',
        kategorie: 'haltewinkel',
        montage: 'glas-glas',
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','weiss-matt','schwarz-matt','bronze-matt'],
        price: '59,90',
        priceMax: '79,90',
        desc: 'Massiver Glas-Glas-Winkelverbinder 90\u00b0. 70\u00d770\u00d774 mm, Glasbohrung 16 mm.',
        serie: 'Bellagio'
    },
    {
        id: 'murello-winkel-gw',
        title: 'MURELLO Wandverbinder 90\u00b0 Glas-Wand MUR90S',
        handle: 'murello-wandverbinder-90-glas-wand-flachenbundig-in-3-oberflachen',
        kategorie: 'haltewinkel',
        montage: 'glas-wand',
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '45,90',
        priceMax: '49,90',
        desc: 'Fl\u00e4chenb\u00fcndiger Wandverbinder aus Messing, verdeckte Schrauben mit Aufsteck-Abdeckung. F\u00fcr 8 oder 10 mm ESG.',
        serie: 'MURELLO'
    },
    {
        id: 'murello-winkel-gg',
        title: 'MURELLO Glasverbinder 90\u00b0 Glas-Glas MUR090',
        handle: 'murello-glasverbinder-90-glas-glas-flachenbundig-in-3-oberflachen',
        kategorie: 'haltewinkel',
        montage: 'glas-glas',
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '54,90',
        priceMax: '58,90',
        desc: 'Fl\u00e4chenb\u00fcndiger 90\u00b0-Eck-Verbinder aus Messing f\u00fcr Glas-Glas-Verbindung in Eckduschen. Verdeckte Schrauben mit Aufsteck-Abdeckung.',
        serie: 'MURELLO'
    },
    {
        id: 'haltewinkel-2798-gw',
        title: 'Haltewinkel Wandhalter feststehende Scheibe ohne Glasbohrung 2798',
        handle: 'haltewinkel-als-wandhalter-fur-feststehende-scheiben-zur-stabilisierung-ohne-glasbohrung-chrom-glanz-art-nr-2798',
        kategorie: 'haltewinkel',
        montage: 'glas-wand',
        glasdicken: '8-12 mm',
        colors: ['chrom-poliert'],
        price: '20,90',
        priceMax: '20,90',
        desc: 'Klemm-Wandhalter f\u00fcr frei- und feststehende Scheiben, stabilisiert an der Wand ohne Bohrung im Glas. Messing, Chrom glanz. Ausf\u00fchrung Links oder Rechts.',
        serie: ''
    },

    // ===================== ZUBEHOER =====================
    {
        id: 'lugano-wandmontageplatte-lug044wmp',
        title: 'Lugano Wandmontageplatte f\u00fcr LUG044, lang LUG044WMP',
        handle: 'lugano-wandmontageplatte-lug044wmp',
        kategorie: 'zubehoer',
        typ: 'wandmontageplatte',
        glasdicken: '8/10 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '24,90',
        priceMax: '24,90',
        desc: 'Lange Anschraubplatte als Ersatz f\u00fcr die Standard-Wandplatte des LUG044, bei kritischen Untergr\u00fcnden.',
        serie: 'Lugano'
    },

    // ===================== TUERGRIFFE =====================

    // Rundgriffe
    {
        id: 'griff-rund-30',
        title: 'Duscht\u00fcrgriff rund \u00d8 30 mm \u2013 Messing, 11 Farben',
        handle: 'duschtuergriff-rund',
        kategorie: 'griff',
        grifftyp: 'rundgriff',
        glasdicken: '6\u201312 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt'],
        price: '22,50',
        priceMax: '39,90',
        desc: 'Runder Zylindergriff \u00d8 30 mm, Messing massiv. Alle 11 Bellagio-Oberfl\u00e4chen.',
        serie: 'Bellagio'
    },
    {
        id: 'griff-rund-35',
        title: 'Duscht\u00fcrgriff zylindrisch \u00d8 35 mm mit Rille',
        handle: 'dusch-tuergriff',
        kategorie: 'griff',
        grifftyp: 'rundgriff',
        glasdicken: '6\u201310 mm',
        colors: ['chrom-poliert'],
        price: '26,50',
        priceMax: '36,50',
        desc: 'Messing verchromt, zylindrisch mit dekorativer Rille. Klassisches Design.',
        serie: ''
    },
    {
        id: 'griff-fluegel',
        title: 'Duscht\u00fcrgriff Fl\u00fcgelform',
        handle: 'dusch-turgriff-flugelform-art-nr-8297',
        kategorie: 'griff',
        grifftyp: 'rundgriff',
        glasdicken: '6\u201310 mm',
        colors: ['chrom-poliert'],
        price: '58,90',
        desc: 'Eleganter Griff in Fl\u00fcgelform. Chrom poliert, Messing.',
        serie: ''
    },
    {
        id: 'griff-kegel',
        title: 'Duscht\u00fcrgriff Kegelform',
        handle: 'dusch-tuergriff-kegelform',
        kategorie: 'griff',
        grifftyp: 'rundgriff',
        glasdicken: '6\u20138 mm',
        colors: ['chrom-poliert'],
        price: '36,50',
        desc: 'Konischer Griff in Kegelform. Messing verchromt.',
        serie: ''
    },

    // Eckige Griffe
    {
        id: 'griff-eckig-sdk300',
        title: 'Duscht\u00fcrgriff eckig SDK300 Style Premium 32\u00d732 mm',
        handle: 'duschturgriff-eckig-art-nr-sdk300',
        kategorie: 'griff',
        grifftyp: 'eckig',
        glasdicken: '6\u201310 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt'],
        price: '30,90',
        priceMax: '49,90',
        desc: 'Moderner eckiger Griff 32\u00d732 mm, Messing massiv. Alle 11 Bellagio-Oberfl\u00e4chen.',
        serie: 'Bellagio'
    },
    {
        id: 'griff-quader',
        title: 'Duscht\u00fcrgriff Quader',
        handle: 'dusch-turgriff-quader-art-nr-0517',
        kategorie: 'griff',
        grifftyp: 'eckig',
        glasdicken: '6\u201310 mm',
        colors: ['chrom-poliert'],
        price: '42,50',
        desc: 'Quaderf\u00f6rmiger Griff mit markanter Optik. Messing verchromt.',
        serie: ''
    },
    {
        id: 'griff-eckig-40-beidseitig',
        title: 'Duschgriff eckig 40\u00d740 mm beidseitig',
        handle: 'duschgriff-eckig-40x40mm-beidseitig-glasdusche',
        kategorie: 'griff',
        grifftyp: 'eckig',
        glasdicken: '6\u201313,52 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','bronze-matt','messing-matt','graphit-matt','kupfer-matt','schwarz-matt','weiss-matt'],
        price: '49,90',
        priceMax: '79,90',
        desc: 'Beidseitiger eckiger Griff 40\u00d740 mm. Durchgehend durch das Glas montiert.',
        serie: ''
    },

    // Knopfgriffe
    {
        id: 'knopf-alu-30',
        title: 'Duscht\u00fcrknopf Aluminium \u00d8 30 mm',
        handle: 'duschturknopf-aluminium-30mm',
        kategorie: 'griff',
        grifftyp: 'knopf',
        glasdicken: '6\u201312 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '14,90',
        priceMax: '19,90',
        desc: 'Kompakter Aluminium-Knopf \u00d8 30 mm. G\u00fcnstiger Einstieg.',
        serie: ''
    },
    {
        id: 'knopf-v2a-102',
        title: 'Duscht\u00fcrknopf V2A Edelstahl \u00d8 26 mm',
        handle: 'dusch-turknopf-v2a-in-schwarz-fur-8-12-mm-glasstarke',
        kategorie: 'griff',
        grifftyp: 'knopf',
        glasdicken: '8\u201312 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '19,50',
        priceMax: '29,50',
        desc: 'V2A Edelstahl-Knopf. In Schwarz, Chrom oder Edelstahl.',
        serie: ''
    },
    {
        id: 'knopf-4106',
        title: 'Duscht\u00fcrknopf eckig 20\u00d720 mm Art. 4106',
        handle: 'dusch-tuerknopf-4106',
        kategorie: 'griff',
        grifftyp: 'knopf',
        glasdicken: '8\u201312 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '23,50',
        priceMax: '35,90',
        desc: 'Kompakter eckiger Knopf aus V2A-Edelstahl, 20\u00d720 mm.',
        serie: ''
    },
    {
        id: 'knopf-107',
        title: 'Duscht\u00fcrknopf \u00d8 35 mm Art. 107',
        handle: 'dusch-tuerknopf-107',
        kategorie: 'griff',
        grifftyp: 'knopf',
        glasdicken: '6\u201312 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'],
        price: '23,50',
        priceMax: '35,90',
        desc: 'Runder Knopf aus V2A-Edelstahl \u00d8 35 mm mit Griffmulde.',
        serie: ''
    },
    {
        id: 'knopf-v2a-101',
        title: 'Duscht\u00fcrknopf V2A \u00d8 40 mm Art. 101',
        handle: 'dusch-tuerknopf-v2a-101',
        kategorie: 'griff',
        grifftyp: 'knopf',
        glasdicken: '8\u201312 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet'],
        price: '19,50',
        desc: 'Gro\u00dfer V2A Edelstahl-Knopf \u00d8 40 mm. Chrom oder Edelstahl geb\u00fcrstet.',
        serie: ''
    },
    {
        id: 'knopf-rund-40-beidseitig',
        title: 'Knopfgriff rund \u00d8 40 mm beidseitig',
        handle: 'knopfgriff-rund-40mm-beidseitig-glasdusche',
        kategorie: 'griff',
        grifftyp: 'knopf',
        glasdicken: '6\u201313,52 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','bronze-matt','messing-matt','graphit-matt','kupfer-matt','schwarz-matt','weiss-matt'],
        price: '32,90',
        priceMax: '59,90',
        desc: 'Beidseitiger Knopfgriff \u00d8 40 mm. Durchgehend durch das Glas.',
        serie: ''
    },

    // Stangengriffe
    {
        id: 'stangengriff-19',
        title: 'Duschgriff Stangengriff 19\u00d719 mm',
        handle: 'duschgriff-stangengriff',
        kategorie: 'griff',
        grifftyp: 'stangengriff',
        glasdicken: '6\u201310 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt'],
        price: '69,90',
        priceMax: '84,90',
        desc: 'Eckiger Stangengriff 19\u00d719 mm, Lochabstand 203 mm. 11 Oberfl\u00e4chen.',
        serie: 'Bellagio'
    },
    {
        id: 'stangengriff-rund-19-belbm8x8',
        title: 'Stangengriff rund \u00d8 19 mm beidseitig',
        handle: 'stangengriff-rund-19-mm-203-mm-lochabstand-belbm8x8',
        kategorie: 'griff',
        grifftyp: 'stangengriff',
        glasdicken: '6\u201312 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','edelstahl-poliert','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt'],
        price: '69,90',
        priceMax: '85,90',
        desc: 'Runder Stangengriff \u00d8 19 mm, Lochabstand 203 mm. 12 Oberfl\u00e4chen.',
        serie: 'Bellagio'
    },
    {
        id: 'handtuchhalter-eckig-belsq18x18',
        title: 'Handtuchhalter eckig 19\u00d719 mm beidseitig, 457 mm',
        handle: 'handtuchhalter-glastur-eckig-19x19-mm-457-mm-beidseitig-belsq18x18',
        kategorie: 'griff',
        grifftyp: 'stangengriff',
        glasdicken: '6\u201312 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','edelstahl-poliert','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt'],
        price: '119,90',
        priceMax: '139,90',
        desc: 'Handtuchhalter innen, langer Griff au\u00dfen. Lochabstand 457 mm. 12 Oberfl\u00e4chen.',
        serie: 'Bellagio'
    },
    {
        id: 'handtuchhalter-rund-belbm18x18',
        title: 'Handtuchhalter rund Ø 19 mm beidseitig, 457 mm',
        handle: 'handtuchhalter-glastur-rund-19-mm-457-mm-beidseitig-belbm18x18',
        kategorie: 'griff',
        grifftyp: 'stangengriff',
        glasdicken: '6–12 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','edelstahl-poliert','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt'],
        price: '94,90',
        priceMax: '114,90',
        desc: 'Runder Handtuchhalter innen, langer Griff außen. Lochabstand 457 mm. 12 Oberflächen.',
        serie: 'Bellagio'
    },
    {
        id: 'handtuchhalter-eckig-einseitig-belsq18',
        title: 'Handtuchhalter eckig 19×19 mm einseitig, 457 mm',
        handle: 'handtuchhalter-glastur-eckig-19x19-mm-457-mm-einseitig-belsq18',
        kategorie: 'griff',
        grifftyp: 'stangengriff',
        glasdicken: '6–12 mm',
        colors: ['chrom-poliert','edelstahl-gebuerstet','edelstahl-poliert','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt'],
        price: '79,90',
        priceMax: '94,90',
        desc: 'Handtuchhalter nur auf einer Glasseite, gegehrte Ecken. Lochabstand 457 mm. 12 Oberflächen.',
        serie: 'Bellagio'
    },
    {
        id: 'griffstange-19-v2a',
        title: 'Edelstahl Griffstange \u00d8 19 mm beidseitig',
        handle: 'edelstahl-griffstange_19mm',
        kategorie: 'griff',
        grifftyp: 'stangengriff',
        glasdicken: '8\u201340 mm',
        colors: ['schwarz-matt','edelstahl-gebuerstet','chrom-poliert'],
        price: '39,90',
        priceMax: '149,90',
        desc: 'Beidseitige V2A Edelstahl-Griffstange \u00d8 19 mm. L\u00e4nge 300 mm, Lochabstand 200 mm.',
        serie: ''
    },

    // ===================== GRIFFMUSCHELN =====================
    {
        id: 'muschel-rund-verschraubt',
        title: 'Griffmuschel rund \u00d8 60 mm verschraubt',
        handle: 'griffmuschel-aus-edelstahl-fur-glasturen-o-60-mm-38-mm-mit-bohrung-verschraubt',
        kategorie: 'griffmuschel',
        befestigung: 'verschraubt',
        form: 'rund',
        glasdicken: '8\u201312 mm',
        colors: ['chrom-poliert','schwarz-matt','edelstahl-gebuerstet'],
        price: '25,90',
        priceMax: '39,90',
        desc: 'Runde Edelstahl-Griffmuschel zum Verschrauben. Glasbohrung erforderlich.',
        serie: ''
    },
    {
        id: 'muschel-rund-offen',
        title: 'Griffmuschel offen rund Edelstahl verschraubt',
        handle: 'griffmuschel-offen-rund-aus-edelstahl-zum-verschrauben',
        kategorie: 'griffmuschel',
        befestigung: 'verschraubt',
        form: 'rund',
        glasdicken: '8\u201312 mm',
        colors: ['schwarz-matt','chrom-poliert','edelstahl-gebuerstet'],
        price: '27,90',
        priceMax: '42,90',
        desc: 'Offene runde Griffmuschel aus V2A. \u00d6ffnung \u00d8 38 mm geht ganz durch.',
        serie: ''
    },
    {
        id: 'muschel-rund-klebend',
        title: 'Griffmuschel rund \u00d8 65 mm selbstklebend',
        handle: 'griffmuschel-aus-edelstahl-fur-glasturen-selbstklebend-o-65-mm-55-mm',
        kategorie: 'griffmuschel',
        befestigung: 'selbstklebend',
        form: 'rund',
        glasdicken: '',
        colors: ['schwarz-matt','chrom-poliert','edelstahl-gebuerstet'],
        price: '23,90',
        priceMax: '35,50',
        desc: 'Selbstklebende runde Griffmuschel. Keine Glasbohrung n\u00f6tig!',
        serie: ''
    },
    {
        id: 'muschel-eckig-verschraubt',
        title: 'Griffmuschel quadratisch 65 mm verschraubt',
        handle: 'griffmuschel-quadratisch-edelstahl-zum-verschrauben-o-65-45-mm',
        kategorie: 'griffmuschel',
        befestigung: 'verschraubt',
        form: 'eckig',
        glasdicken: '8\u201312 mm',
        colors: ['schwarz-matt','edelstahl-gebuerstet'],
        price: '36,90',
        priceMax: '68,90',
        desc: 'Quadratische Edelstahl-Griffmuschel zum Verschrauben. Beidseitig.',
        serie: ''
    },
    {
        id: 'muschel-eckig-klebend',
        title: 'Griffmuschel quadratisch selbstklebend V2A',
        handle: 'griffmuschel-quadratisch-selbstklebend-aus-v2a-edelstahl-fur-glasturen',
        kategorie: 'griffmuschel',
        befestigung: 'selbstklebend',
        form: 'eckig',
        glasdicken: '',
        colors: ['schwarz-matt','chrom-poliert','edelstahl-gebuerstet'],
        price: '29,90',
        priceMax: '36,90',
        desc: 'Selbstklebende quadratische Griffmuschel. Keine Glasbohrung n\u00f6tig!',
        serie: ''
    },
    {
        id: 'muschel-schiebetuer-mittelplatte',
        title: 'Griffmuschel mit Mittelplatte f\u00fcr Glas-Schiebet\u00fcr',
        handle: 'griffmuschel-mit-mittelplatte-fur-glas-schiebetur-art-nr-sernhp2',
        kategorie: 'griffmuschel',
        befestigung: 'verschraubt',
        form: '',
        glasdicken: '',
        colors: ['edelstahl-poliert','edelstahl-gebuerstet','graphit-matt','messing-matt','bronze-matt'],
        price: '28,90',
        priceMax: '69,50',
        desc: 'Griffmuschel mit Mittelplatte f\u00fcr Glas-Schiebet\u00fcren, fl\u00e4chenb\u00fcndiger Griffpunkt zum beidseitigen \u00d6ffnen.',
        serie: ''
    },

    // Nachgetragen 11.08.2026: Diese Produkte liegen in den Shop-Collections,
    // hatten aber keine Annotation und waren damit im Tool nicht erreichbar.
    { id: 'bels344', title: 'Pendeltürband Sauna 90° Glas-Wand BELS344', handle: 'pendelturband-sauna-90-glas-wand-einstellbar-fur-8-mm-glas-12-oberflachen-art-nr-bels344', kategorie: 'scharnier', montage: 'glas-wand', typ: 'pendel', glasdicken: '8 mm', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','weiss-matt','messing-poliert','messing-matt','graphit-poliert','graphit-matt','bronze-matt','kupfer-matt','kupfer-poliert'], price: '104,10', priceMax: '194,00', desc: 'Pendeltürband für die Sauna-Glastür, hitzefest und einstellbar. Für 8 mm Glas.', isMain: false },
    { id: 'bels380', title: 'Pendeltürband Sauna 180° Glas-Glas BELS380', handle: 'pendelturband-sauna-180-glas-glas-einstellbar-fur-8-mm-glas-12-oberflachen-art-nr-bels380', kategorie: 'scharnier', montage: 'glas-glas', typ: 'pendel', glasdicken: '8 mm', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','weiss-matt','messing-poliert','messing-matt','graphit-poliert','graphit-matt','bronze-matt','kupfer-matt','kupfer-poliert'], price: '132,70', priceMax: '226,70', desc: 'Pendeltürband für die Sauna, wenn die Glastür an eine feste Glasfläche anschlägt. Für 8 mm Glas.', isMain: false },
    { id: 'nob092', title: 'Nobiallo Pendeltürband 90° Glas-Glas Hebe-Senk NOB092', handle: 'nobiallo-pendelturband-90-glas-glas-hebe-senk-50-kg-8-10-mm-esg', kategorie: 'scharnier', montage: 'glas-glas', typ: 'pendel', hebeSenk: true, glasdicken: '8/10 mm', tragkraft: '50 kg', serie: 'Nobiallo', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'], price: '159,90', priceMax: '169,90', desc: 'Pendeltürband Glas-Glas mit Hebe-Senk-Mechanik, hebt die Tür beim Öffnen an. 50 kg.', isMain: false },
    { id: 'emily-glas-glas', title: 'Drehbares Duschtürprofil Emily Hebe-Senk Glas-Glas', handle: 'drehbares-duschturprofil-typ-emily-glas-glas', kategorie: 'scharnier', montage: 'glas-glas', typ: 'pendel', hebeSenk: true, glasdicken: '6 mm', serie: 'Emily', colors: ['chrom-poliert','schwarz-matt','messing-matt','silber-matt'], price: '208,90', priceMax: '251,90', desc: 'Drehbares Türprofil für 180° Pendeltür mit Festteil, für 6 mm ESG. Mit Hebe-Senk-Mechanik.', isMain: false },
    { id: 'como-anschlag-90-gg-aussen', title: 'COMO Anschlagband 90° Glas-Glas nach außen öffnend', handle: 'como-anschlagband-90-glas-glas-nach-aussen-offnend-messing-massiv-8-10-mm-esg-verdeckte-verschraubung', kategorie: 'scharnier', montage: 'glas-glas', typ: 'anschlag', winkel: 90, glasdicken: '8/10 mm', serie: 'COMO', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'], price: '99,90', priceMax: '109,90', desc: 'Eck-Anschlagband, das nach außen öffnet. Eckiges Messing-Design, verdeckte Verschraubung.', isMain: false },
    { id: 'como-anschlag-135-gg', title: 'COMO Anschlagband 135° Glas-Glas', handle: 'como-anschlagband-135-glas-glas-messing-massiv-8-10-mm-esg-verdeckte-verschraubung-eckiges-design', kategorie: 'scharnier', montage: 'glas-glas', typ: 'anschlag', winkel: 135, glasdicken: '8/10 mm', serie: 'COMO', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'], price: '99,90', priceMax: '109,90', desc: 'Anschlagband für die fünfeckige Dusche mit abgeschrägter Ecke. Verdeckte Verschraubung.', isMain: false },
    { id: 'como-anschlag-180-gw', title: 'COMO Anschlagband 180° Glas-Wand', handle: 'como-anschlagband-180-glas-wand-messing-massiv-8-10-mm-esg-verdeckte-verschraubung-eckiges-design', kategorie: 'scharnier', montage: 'glas-wand', typ: 'anschlag', winkel: 180, glasdicken: '8/10 mm', serie: 'COMO', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'], price: '94,90', priceMax: '99,90', desc: 'Anschlagband, das Glastür und Wand in einer geraden Flucht verbindet. Verdeckte Verschraubung.', isMain: false },
    { id: 'como-wandwinkel-90s', title: 'COMO Wandwinkel 90° Glas-Wand COM90S', handle: 'como-wandwinkel-90-glas-wand-festteil-verbinder-messing-massiv-8-10-mm-esg', kategorie: 'haltewinkel', montage: 'glas-wand', glasdicken: '8/10 mm', serie: 'COMO', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','messing-matt','bronze-matt'], price: '39,90', priceMax: '99,90', desc: 'Verbindet ein feststehendes Glasfestteil rechtwinklig mit der Wand. Passend zur COMO-Serie.', isMain: false },
    { id: 'como-verbinder-180-gw', title: 'COMO Verbinder 180° Glas-Wand COM180S', handle: 'como-verbinder-180-glas-wand-festteil-verbinder-messing-massiv-8-10-mm-esg', kategorie: 'haltewinkel', montage: 'glas-wand', glasdicken: '8/10 mm', serie: 'COMO', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'], price: '64,90', priceMax: '69,90', desc: 'Verbindet ein Glasfestteil fluchtend mit der Wand, ohne Winkel.', isMain: false },
    { id: 'como-winkelverbinder-090', title: 'COMO Winkelverbinder 90° Glas-Glas COM090', handle: 'como-winkelverbinder-90-glas-glas-eckverbindung-messing-massiv-8-10-mm-esg', kategorie: 'haltewinkel', montage: 'glas-glas', glasdicken: '8/10 mm', serie: 'COMO', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','messing-matt','bronze-matt'], price: '49,90', priceMax: '99,90', desc: 'Verbindet zwei feststehende Glasscheiben rechtwinklig in der Ecke.', isMain: false },
    { id: 'haltewinkel-eckverbinder-2960', title: 'Haltewinkel Eckverbinder Glas-Glas 90° ohne Glasbohrung 2960', handle: 'haltewinkel-als-eckverbinder-glas-glas-90-fur-feststehende-scheiben-ohne-glasbohrung-2-oberflachen-art-nr-2960', kategorie: 'haltewinkel', montage: 'glas-glas', glasdicken: '6 bis 10 mm', colors: ['chrom-poliert','silber-matt'], price: '23,90', desc: 'Eckverbinder für zwei feststehende Scheiben, klemmt ohne Bohrung im Glas.', isMain: false },
    { id: 'sauna-griffstange-holz', title: 'Sauna-Griffstange Holz beidseitig SA6X6', handle: 'sauna-griffstange-holz-beidseitig-lochabstand-152-mm-fur-6-bis-12-mm-glas-art-nr-sa6x6', kategorie: 'griff', grifftyp: 'stangengriff', glasdicken: '6 bis 12 mm', colors: ['edelstahl-poliert','edelstahl-gebuerstet'], price: '113,90', priceMax: '125,30', desc: 'Griffstange aus Holz für die Saunatür, wird auch bei Hitze nicht heiß. Lochabstand 152 mm.', isMain: false },
    { id: 'griffgarnitur-solid-h-sqh500', title: 'Griffgarnitur Solid H eckig, 500 mm Lochabstand SQH500', handle: 'griffgarnitur-solid-h-eckig-500-mm-lochabstand-8-mm-glas-sqh500', kategorie: 'griff', grifftyp: 'stangengriff', glasdicken: '8 mm', serie: '', colors: ['schwarz-matt','edelstahl-gebuerstet','messing-matt','graphit-matt','kupfer-matt'], price: '89,90', priceMax: '94,90', desc: 'Langer eckiger Stoßgriff in H-Form, 580 mm lang, Lochabstand 500 mm. Nur für 8 mm Glas.', isMain: false },
    { id: 'euro-tuerknopf-30', title: 'Euro Duschtürknopf einseitig Ø 30 mm EUSDK1S', handle: 'euro-duschtuerknopf-messing-einseitig-30-mm-eusdk1s', kategorie: 'griff', grifftyp: 'knopf', glasdicken: '6 bis 12 mm', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'], price: '16,90', desc: 'Einzelner Knopf für eine Türseite, massives Messing, Ø 30 mm.', isMain: false },
    { id: 'bellagio-tuerknopf-25-belsdk140', title: 'Duschtürknopf rund Ø 25 mm mit Griffmulde, Paar BELSDK140', handle: 'duschtuerknopf-rund-25-mm-griffmulde-messing-beidseitig-belsdk140', kategorie: 'griff', grifftyp: 'knopf', glasdicken: '6 bis 12 mm', serie: 'Bellagio', colors: ['edelstahl-poliert','weiss-matt','messing-poliert','messing-matt','bronze-matt','graphit-poliert','graphit-matt','kupfer-poliert','kupfer-matt'], price: '29,90', priceMax: '32,90', desc: 'Kompakter Knopf aus massivem Messing mit Griffmulde, als Paar durch das Glas verschraubt. 9 Oberflächen.', isMain: false },
    { id: 'bellagio-knopf-eckig-belsdk270', title: 'Duschtürknopf eckig 19×19 mm zum Handtuchhalter BELSDK270', handle: 'duschtuerknopf-eckig-19x19-mm-fuer-einseitigen-handtuchhalter-belsdk270', kategorie: 'griff', grifftyp: 'knopf', glasdicken: '6 bis 12 mm', serie: 'Bellagio', colors: ['chrom-poliert','edelstahl-gebuerstet','edelstahl-poliert','schwarz-matt','weiss-matt','messing-poliert','graphit-poliert','graphit-matt','kupfer-poliert','kupfer-matt'], price: '24,90', priceMax: '27,90', desc: 'Eckiger Knopf außen als Gegenstück zum einseitigen Handtuchhalter BELSQ18. 10 Oberflächen.', isMain: false },
    { id: 'schiebetuer-colette', title: 'Schiebetür-Beschlagset Colette für Nische und Ecke', handle: 'schiebetur-beschlagset-colette-fur-nischen-und-eckduschen-edelstahl-matt-ohne-glas-art-nr-52-07-4000', kategorie: 'schiebetuer', schiebeteil: 'system', colors: ['edelstahl-gebuerstet'], price: '479,90', priceMax: '789,90', desc: 'Komplettes Beschlagset für die rahmenlose Schiebetür in Nische oder Ecke, ohne Glas.', isMain: false },
    { id: 'schiebetuer-ser78', title: 'Schiebetürsystem 2 m Laufschiene Ganzglas-Optik SER78', handle: 'schiebetursystem-fur-glasduschen-2-m-laufschiene-ganzglas-optik-art-nr-ser78', kategorie: 'schiebetuer', schiebeteil: 'system', colors: ['edelstahl-poliert','edelstahl-gebuerstet','schwarz-matt','graphit-matt','messing-matt','bronze-matt'], price: '379,90', priceMax: '555,90', desc: 'Laufschienensystem 2 m für die flächenbündige Ganzglas-Schiebetür.', isMain: false },
    { id: 'schiebetuer-stopper', title: 'Ersatz-Stopper für Schiebetürsystem SERNDS1', handle: 'ersatz-stopper-fur-duschschiebetursystem-art-nr-sernds1', kategorie: 'schiebetuer', schiebeteil: 'ersatzteil', colors: ['edelstahl-poliert','edelstahl-gebuerstet','schwarz-matt','graphit-matt','messing-matt','bronze-matt'], price: '26,30', priceMax: '53,80', desc: 'Begrenzt den Lauf der Schiebetür und definiert die Endposition.', isMain: false },
    { id: 'schiebetuer-bodenfuehrung', title: 'Bodenführung für Schiebetürsystem SERUG2', handle: 'bodenfuhrung-fur-duschschiebetursystem-art-nr-serug2', kategorie: 'schiebetuer', schiebeteil: 'ersatzteil', colors: ['edelstahl-poliert','edelstahl-gebuerstet','graphit-matt','messing-matt','bronze-matt'], price: '30,90', priceMax: '44,70', desc: 'Hält die untere Kante der Schiebetür in der Spur, verhindert seitliches Ausschwenken.', isMain: false },
    { id: 'schiebetuer-laufrolle', title: 'Ersatz-Laufrolle für Schiebetürsystem SERNR1', handle: 'ersatz-laufrolle-fur-duschschiebetursystem-beschichtet-art-nr-sernr1', kategorie: 'schiebetuer', schiebeteil: 'ersatzteil', colors: ['edelstahl-poliert','edelstahl-gebuerstet','schwarz-matt','graphit-matt','messing-matt','bronze-matt'], price: '39,30', priceMax: '49,20', desc: 'Beschichtete Laufrolle als Ersatz für eine verschlissene Rolle.', isMain: false },
    { id: 'schiebetuer-kit-90', title: '90-Grad-Zubehör-Kit für Schiebetürsystem SER90', handle: '90-grad-zubehor-kit-fur-schiebetursystem-glashalter-fur-eckdusche-art-nr-ser90', kategorie: 'schiebetuer', schiebeteil: 'ersatzteil', colors: ['edelstahl-poliert','edelstahl-gebuerstet','schwarz-matt','graphit-matt','messing-matt','bronze-matt'], price: '15,80', priceMax: '30,30', desc: 'Erweitert das Schiebetürsystem um ein rechtwinkliges Fixteil für die Eckdusche.', isMain: false },
    { id: 'schiebetuer-verbinder-90', title: '90-Grad-Verbinder für Schiebetürsystem SERC2', handle: '90-grad-verbinder-fur-schiebetursystem-eckeinstieg-mit-zwei-schiebeturen-art-nr-serc2', kategorie: 'schiebetuer', schiebeteil: 'ersatzteil', colors: ['edelstahl-poliert','edelstahl-gebuerstet','graphit-matt'], price: '42,70', priceMax: '51,60', desc: 'Verbindet zwei Schiebetürsysteme zum 90-Grad-Eckeinstieg mit zwei Schiebetüren.', isMain: false },
    { id: 'lugano-schraubenabdeckung', title: 'Lugano Schraubenabdeckung Glasseite rund LUGRC', handle: 'lugano-schraubenabdeckung-glasseite-rund-lugrc', kategorie: 'zubehoer', typ: 'abdeckung', serie: 'Lugano', colors: ['chrom-poliert','schwarz-matt'], price: '4,90', desc: 'Runde Abdeckung für die glasseitige Verschraubung der Lugano-Serie.', isMain: false },
    { id: 'duschtuer-stopper-90-tss300', title: 'Duschtür-Stopper 90° zum Aufklemmen auf das Festteil, ohne Bohren, TSS300', handle: 'duschtuer-stopper-90-festteil-aufklemmen-tss300', kategorie: 'zubehoer', typ: 'stopper', glasdicken: '8/10 mm', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'], price: '39,90', desc: 'Wird auf die Kante des Festteils geklemmt und fängt die Tür im 90°-Winkel ab. Ohne Bohren, links oder rechts.', isMain: false },
    { id: 'duschtuer-stopper-180-tfs300', title: 'Duschtür-Stopper 180° zum Aufklemmen auf das Festteil, ohne Bohren, TFS300', handle: 'duschtuer-stopper-180-festteil-aufklemmen-tfs300', kategorie: 'zubehoer', typ: 'stopper', glasdicken: '8/10 mm', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'], price: '44,90', desc: 'Wird auf die Kante des Festteils geklemmt und fängt die Tür in einer Flucht (180°) ab. Ohne Bohren, links oder rechts.', isMain: false },
    { id: 'slim-elegance-sqh15', title: 'Griffgarnitur Slim Elegance eckig 15×15 mm SQH15', handle: 'griffgarnitur-slim-elegance-15x15-sqh15', kategorie: 'griff', grifftyp: 'stangengriff', glasdicken: '6 bis 10 mm', serie: 'Slim Elegance', colors: ['chrom-poliert','schwarz-matt','edelstahl-gebuerstet','graphit-matt','messing-matt','kupfer-matt'], price: '49,90', priceMax: '102,90', desc: 'Schlanker eckiger Stangengriff 15×15 mm, Lochabstand 300, 400 oder 500 mm. Bohrung Ø 8 mm bei 315 mm Länge, sonst Ø 10 mm.', isMain: false },
    // Eido S40 (seit 02.09.2026 im Shop, am 25.09.2026 nachgetragen). Nur Chrom poliert, nur 8 mm ESG.
    { id: 'eido-s40-401001', title: 'Eido S40 Scharnier Glas-Wand 90°, Wandbefestigung außen, 401001', handle: 'eido-s40-scharnier-glas-wand-90-wandbefestigung-aussen-8-mm-esg-art-nr-401001', kategorie: 'scharnier', montage: 'glas-wand', winkel: 90, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '131,20', desc: 'Flächenbündiges Scharnier für 8 mm ESG, Befestigung an der Wand außen.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-401002', title: 'Eido S40 Scharnier Glas-Wand 90°, Wandbefestigung innen, 401002', handle: 'eido-s40-scharnier-glas-wand-90-wandbefestigung-innen-8-mm-esg-art-nr-401002', kategorie: 'scharnier', montage: 'glas-wand', winkel: 90, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '171,30', desc: 'Flächenbündiges Scharnier für 8 mm ESG, Befestigung an der Wand innen.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-401004', title: 'Eido S40 Scharnier Glas-Glas 90°, bis 270° öffnend, 401004', handle: 'eido-s40-scharnier-glas-glas-90-bis-270-offnend-8-mm-esg-art-nr-401004', kategorie: 'scharnier', montage: 'glas-glas', winkel: 90, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '144,10', desc: 'Scharnier für Tür an Festteil im 90-Grad-Winkel, öffnet bis 270°. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-401005', title: 'Eido S40 Scharnier Glas-Glas 180°, flächenbündig, 401005', handle: 'eido-s40-scharnier-glas-glas-180-flachenbundig-mit-senklochbohrung-8-mm-esg-art-nr-401005', kategorie: 'scharnier', montage: 'glas-glas', winkel: 180, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '131,20', desc: 'Flächenbündiges Scharnier Tür an Festteil in einer Flucht, mit Senklochbohrung. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-401006', title: 'Eido S40 Scharnier Glas-Glas 180° überlappend, 401006', handle: 'eido-s40-scharnier-glas-glas-180-uberlappend-8-mm-esg-art-nr-401006', kategorie: 'scharnier', montage: 'glas-glas', winkel: 180, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '156,00', desc: 'Scharnier für Tür und Festteil in einer Flucht, Tür überlappend. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-402001', title: 'Eido S40 Hebe-Senk-Scharnier Glas-Wand 90°, DIN links, 402001', handle: 'eido-s40-hebe-senk-scharnier-glas-wand-90-din-links-8-mm-esg-art-nr-402001', kategorie: 'scharnier', montage: 'glas-wand', winkel: 90, hebeSenk: true, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '112,40', desc: 'Hebe-Senk-Scharnier an der Wand, DIN links. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-402004', title: 'Eido S40 Hebe-Senk-Scharnier Glas-Wand 90°, DIN rechts, 402004', handle: 'eido-s40-hebe-senk-scharnier-glas-wand-90-din-rechts-8-mm-esg-art-nr-402004', kategorie: 'scharnier', montage: 'glas-wand', winkel: 90, hebeSenk: true, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '112,40', desc: 'Hebe-Senk-Scharnier an der Wand, DIN rechts. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-402003', title: 'Eido S40 Hebe-Senk-Scharnier Glas-Glas 180°, DIN links, 402003', handle: 'eido-s40-hebe-senk-scharnier-glas-glas-180-din-links-8-mm-esg-art-nr-402003', kategorie: 'scharnier', montage: 'glas-glas', winkel: 180, hebeSenk: true, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '157,00', desc: 'Hebe-Senk-Scharnier Tür an Festteil in einer Flucht, DIN links. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-402006', title: 'Eido S40 Hebe-Senk-Scharnier Glas-Glas 180°, DIN rechts, 402006', handle: 'eido-s40-hebe-senk-scharnier-glas-glas-180-din-rechts-8-mm-esg-art-nr-402006', kategorie: 'scharnier', montage: 'glas-glas', winkel: 180, hebeSenk: true, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '157,00', desc: 'Hebe-Senk-Scharnier Tür an Festteil in einer Flucht, DIN rechts. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-403001', title: 'Eido S40 Pendelscharnier Glas-Wand 90°, drehbare Anschraubplatte, 403001', handle: 'eido-s40-pendelscharnier-glas-wand-90-drehbare-anschraubplatte-8-mm-esg-art-nr-403001', kategorie: 'scharnier', montage: 'glas-wand', typ: 'pendel', winkel: 90, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '193,50', desc: 'Pendelscharnier an der Wand mit drehbarer Anschraubplatte. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-403002', title: 'Eido S40 Pendelscharnier Glas-Glas 180°, 403002', handle: 'eido-s40-pendelscharnier-glas-glas-180-8-mm-esg-art-nr-403002', kategorie: 'scharnier', montage: 'glas-glas', typ: 'pendel', winkel: 180, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '204,30', desc: 'Pendelscharnier Tür an Festteil in einer Flucht. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-400001', title: 'Eido S40 Wandwinkel Glas-Wand 90° außen, flächenbündig, 400001', handle: 'eido-s40-wandwinkel-glas-wand-90-aussen-flachenbundig-mit-senklochbohrung-8-mm-esg-art-nr-400001', kategorie: 'haltewinkel', montage: 'glas-wand', winkel: 90, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '88,20', desc: 'Flächenbündiger Wandwinkel mit Senklochbohrung, Wandschenkel außen. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-400002', title: 'Eido S40 Wandwinkel Glas-Wand 90° innen, flächenbündig, 400002', handle: 'eido-s40-wandwinkel-glas-wand-90-innen-flachenbundig-mit-senklochbohrung-8-mm-esg-art-nr-400002', kategorie: 'haltewinkel', montage: 'glas-wand', winkel: 90, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '88,20', desc: 'Flächenbündiger Wandwinkel mit Senklochbohrung, Wandschenkel innen. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-400005', title: 'Eido S40 Winkelverbinder Glas-Glas 90°, flächenbündig, 400005', handle: 'eido-s40-winkelverbinder-glas-glas-90-flachenbundig-mit-senklochbohrung-8-mm-esg-art-nr-400005', kategorie: 'haltewinkel', montage: 'glas-glas', winkel: 90, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '120,40', desc: 'Flächenbündiger Eckverbinder für zwei feste Scheiben im 90-Grad-Winkel, mit Senklochbohrung. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-400007', title: 'Eido S40 Winkelverbinder Glas-Glas 270°, flächenbündig, 400007', handle: 'eido-s40-winkelverbinder-glas-glas-270-flachenbundig-mit-senklochbohrung-8-mm-esg-art-nr-400007', kategorie: 'haltewinkel', montage: 'glas-glas', winkel: 270, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '129,00', desc: 'Flächenbündiger Eckverbinder für zwei feste Scheiben an der Außenecke (270°), mit Senklochbohrung. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-400008', title: 'Eido S40 Winkelverbinder Glas-Glas 135°, einstellbar, flächenbündig, 400008', handle: 'eido-s40-winkelverbinder-glas-glas-einstellbar-135-flachenbundig-mit-senklochbohrung-8-mm-esg-art-nr-400008', kategorie: 'haltewinkel', montage: 'glas-glas', winkel: 135, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '182,80', desc: 'Einstellbarer Eckverbinder für zwei feste Scheiben, typisch 135° bei der Fünfeckdusche, mit Senklochbohrung. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    { id: 'eido-s40-400009', title: 'Eido S40 Längsverbinder Glas-Glas 180°, flächenbündig, 400009', handle: 'eido-s40-langsverbinder-glas-glas-180-flachenbundig-mit-senklochbohrung-8-mm-esg-art-nr-400009', kategorie: 'haltewinkel', montage: 'glas-glas', winkel: 180, hebeSenk: false, glasdicken: '8 mm', colors: ['chrom-poliert'], price: '120,40', desc: 'Flächenbündiger Verbinder für zwei feste Scheiben in einer Flucht, mit Senklochbohrung. Für 8 mm ESG.', serie: 'Eido S40', isMain: false },
    // Aus der Collection griff_duschtur nachgetragen (25.09.2026).
    { id: 'griffstange-eulp-300', title: 'Griffstange Ø 19 mm V2A, 300 mm, EULP', handle: 'edelstahl-griffstange-dusche', kategorie: 'griff', grifftyp: 'stangengriff', glasdicken: '8–10 mm', colors: ['edelstahl-gebuerstet','edelstahl-poliert'], price: '48,90', desc: 'Beidseitige Griffstange aus V2A-Vollmaterial, 300 mm lang, Ø 19 mm.', serie: '', isMain: false },
    { id: 'knopf-v2a-106', title: 'Dusch-Türknopf V2A massiv Ø 38 mm, Art.Nr. 106', handle: 'dusch-tuerknopf-v2a-106', kategorie: 'griff', grifftyp: 'knopf', glasdicken: '8–12 mm', colors: ['chrom-poliert','edelstahl-gebuerstet'], price: '31,60', desc: 'Massiver Edelstahl-Türknopf, Ø 38 mm und 35 mm tief. Chrom oder Edelstahl gebürstet.', serie: '', isMain: false },
    { id: 'knopf-alu-5207-1170', title: 'Duschtürknopf Aluminium glanzverchromt Ø 32 mm, 1 Paar, 52.07.1170', handle: 'duschtuerknopf-52-07-1170-aluminium-glanzverchromt-32-mm-glasstaerke-8-12-mm', kategorie: 'griff', grifftyp: 'knopf', glasdicken: '8–12 mm', colors: ['chrom-poliert'], price: '14,90', desc: 'Kompakter Türknopf aus Aluminium, glanzverchromt, als Paar durch das Glas verschraubt.', serie: '', isMain: false },
    // BEL354 (angelegt 12.10.2026)
    { id: 'bellagio-gw-180', title: 'Bellagio Pendeltürband 180° Glas-Wand BEL354', handle: 'bellagio-pendelturband-180-glas-wand-bel354', kategorie: 'scharnier', montage: 'glas-wand', typ: 'pendel', winkel: 180, hebeSenk: false, glasdicken: '8/10 mm', tragkraft: '50 kg', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt'], price: '130,90', priceMax: '138,90', desc: 'Eckiges Pendeltürband, Tür in einer Flucht mit der Wand. 50 kg, 8 oder 10 mm ESG. 3 Oberflächen.', serie: 'Bellagio', isMain: false },
    // BEL180S (angelegt 22.10.2026)
    { id: 'bellagio-verbinder-180-gw', title: 'Bellagio Verbinder 180° Glas-Wand BEL180S', handle: 'bellagio-verbinder-glas-wand-180-bel180s', kategorie: 'haltewinkel', montage: 'glas-wand', glasdicken: '8/10 mm', serie: 'Bellagio', colors: ['chrom-poliert','edelstahl-gebuerstet','schwarz-matt','weiss-matt','graphit-poliert','graphit-matt','messing-poliert','messing-matt','bronze-matt','kupfer-poliert','kupfer-matt','bronze-hell'], price: '63,30', priceMax: '87,20', desc: 'Verbindet ein Glasfestteil fluchtend mit der Wand, eckiges Bellagio-Design. Glasbohrung 16 mm, 12 Oberflächen.', isMain: false },
    // 18.11.2026: Luecken aus dem Konfigurator-Audit 01.11. (Freigabe Thomas), Restposten bewusst aufgenommen,
    // Zuordnung siehe Duschop/_Funnels/rest-luecken-2026-11-18.csv. Verkaufte Einzelstuecke wieder austragen.
    { id: 'juna-gw-90-rp', title: 'Pendeltürband Juna Glas-Wand 90°, Restposten BO5410310', handle: 'pendeltuerband-juna-glas-wand-90-verchromt-restposten', kategorie: 'scharnier', montage: 'glas-wand', typ: 'pendel', winkel: 90, hebeSenk: false, glasdicken: '6 bis 10 mm', tragkraft: '50 kg', serie: 'Juna', colors: ['chrom-poliert'], price: '252,00', desc: 'Restposten, nur solange Vorrat reicht. Pendeltür an der Wand, öffnet nach innen und außen, Nulllage einstellbar.', isMain: false },
    { id: 'santos-gg-180-rp', title: 'Santos Pendeltürband 180° Glas-Glas, Restposten BO5218', handle: 'duschbeschlag-serie-santos-pendeltuerband-winkelverbinder-restposten', kategorie: 'scharnier', montage: 'glas-glas', typ: 'pendel', winkel: 180, hebeSenk: false, glasdicken: '8/10 mm', serie: 'Santos', colors: ['chrom-poliert'], price: '247,60', desc: 'Restposten, nur solange Vorrat reicht. Pendeltür an ein Festteil in einer Flucht, Schrauben verdeckt.', isMain: false },
    { id: 'santos-gw-90-rp', title: 'Santos Pendeltürband 90° Glas-Wand, Restposten BO5218', handle: 'duschbeschlag-serie-santos-pendeltuerband-winkelverbinder-restposten', kategorie: 'scharnier', montage: 'glas-wand', typ: 'pendel', winkel: 90, hebeSenk: false, glasdicken: '8/10 mm', serie: 'Santos', colors: ['chrom-poliert'], price: '156,50', desc: 'Restposten, nur solange Vorrat reicht. Pendeltür an der Wand, Schrauben verdeckt.', isMain: false },
    { id: 'santos-winkel-gg-rp', title: 'Santos Winkelverbinder 90° Glas-Glas, Restposten BO5218', handle: 'duschbeschlag-serie-santos-pendeltuerband-winkelverbinder-restposten', kategorie: 'haltewinkel', montage: 'glas-glas', glasdicken: '8/10 mm', serie: 'Santos', colors: ['chrom-poliert'], price: '128,30', desc: 'Restposten, nur solange Vorrat reicht. Verbindet zwei feste Scheiben über Eck, Messing verchromt.', isMain: false },
    { id: 'glasklemme-gw-0102-rp', title: 'Glasklemme Glas-Wand 90° halbrund V2A, Restposten 0102', handle: 'glasklemme-glas-wand-90-halbrund-v2a-restposten-0102', kategorie: 'haltewinkel', montage: 'glas-wand', glasdicken: '8/10 mm', serie: '', colors: ['chrom-poliert', 'edelstahl-gebuerstet'], price: '21,90', priceMax: '22,10', desc: 'Restposten, nur solange Vorrat reicht. Halbrunde Glasklemme ohne scharfe Ecken für ein Festteil an der Wand.', isMain: false },
    { id: 'glasklemme-gg-0101-rp', title: 'Glasklemme Glas-Glas 90° halbrund V2A, Restposten 0101.090', handle: 'glasklemme-glas-glas-90-halbrund-v2a-restposten-0101-090', kategorie: 'haltewinkel', montage: 'glas-glas', glasdicken: '8/10 mm', serie: '', colors: ['chrom-poliert', 'edelstahl-gebuerstet'], price: '24,80', desc: 'Restposten, nur solange Vorrat reicht. Halbrunde Glasklemme für zwei feste Scheiben im 90°-Winkel.', isMain: false },
    { id: 'winkel-gw-4115-rp', title: 'Winkelverbinder Glas-Wand 90° seitlich V2A, Restposten 4115', handle: 'winkelverbinder-glas-wand-90-seitlich-v2a-restposten-4115', kategorie: 'haltewinkel', montage: 'glas-wand', glasdicken: '8 bis 12 mm', serie: '', colors: ['chrom-poliert', 'edelstahl-gebuerstet'], price: '19,70', priceMax: '20,30', desc: 'Restposten, nur solange Vorrat reicht. Seitliche Wandbefestigung, Glaskante steht nur ca. 5 mm vor der Wand.', isMain: false },
    { id: 'winkel-gw-4112-rp', title: 'Winkelverbinder Glas-Wand 90° eckig V2A, Restposten 4112', handle: 'winkelverbinder-glas-wand-90-eckig-v2a-restposten-4112', kategorie: 'haltewinkel', montage: 'glas-wand', glasdicken: '8 bis 12 mm', serie: '', colors: ['chrom-poliert', 'edelstahl-gebuerstet'], price: '19,70', priceMax: '20,30', desc: 'Restposten, nur solange Vorrat reicht. Eckiger Winkelverbinder für ein Festteil an der Wand.', isMain: false },
    { id: 'winkel-gg-4012-rp', title: 'Winkelverbinder Glas-Glas eckig 90°/180° V2A, Restposten 4012', handle: 'winkelverbinder-glas-glas-eckig-90-180-v2a-restposten-4012', kategorie: 'haltewinkel', montage: 'glas-glas', glasdicken: '8 bis 12 mm', serie: '', colors: ['chrom-poliert', 'edelstahl-gebuerstet'], price: '20,90', priceMax: '24,20', desc: 'Restposten, nur solange Vorrat reicht. Verbindet zwei feste Scheiben über Eck (90°) oder in einer Flucht (180°).', isMain: false },
    { id: 'altea-winkel-gg-altc380', title: 'ALTEA Winkelverbinder 90° Glas-Glas ALTC380', handle: 'altea-winkelverbinder-90-glas-glas-altc380', kategorie: 'haltewinkel', montage: 'glas-glas', glasdicken: '6 bis 10 mm', serie: 'ALTEA', colors: ['chrom-poliert'], price: '39,90', desc: 'Messing verchromt, Optik der ALTEA-Bänder, Winkel über Gelenk nachjustierbar.', isMain: false },
    { id: 'griff-lp6x6-rp', title: 'Griffgarnitur Leiterform beidseitig 152 mm, Restposten LP6X6', handle: 'griffgarnitur-leiterform-beidseitig-messing-152-mm-lochabstand-chrom-restposten-art-nr-lp6x6', kategorie: 'griff', grifftyp: 'stangengriff', glasdicken: '6 bis 12 mm', serie: '', colors: ['chrom-poliert'], price: '99,50', desc: 'Restposten, nur solange Vorrat reicht. Stoßgriff in Leiterform aus Messing, Lochabstand 152 mm.', isMain: false },
    { id: 'griff-sdpr6-rp', title: 'Griffgarnitur rund beidseitig Ø 19 mm, 152 mm, Restposten SDPR6', handle: 'griffgarnitur-rund-beidseitig-messingrohr-o-19-mm-152-mm-lochabstand-chrom-restposten-art-nr-sdpr6', kategorie: 'griff', grifftyp: 'rundgriff', glasdicken: '6 bis 12 mm', serie: '', colors: ['chrom-poliert'], price: '27,20', desc: 'Restposten, nur solange Vorrat reicht. Runde Griffgarnitur aus Messingrohr, Lochabstand 152 mm.', isMain: false },
    { id: 'griff-bo5212511-rp', title: 'Bügelgriff Rundrohr Ø 19 mm mit 90°-Ecken, 152 mm, Restposten', handle: 'buegelgriff-rundrohr-19-mm-90-grad-ecken-beidseitig-152-mm-poliert-restposten', kategorie: 'griff', grifftyp: 'eckig', glasdicken: '6 bis 12 mm', serie: '', colors: ['edelstahl-poliert'], price: '50,40', desc: 'Restposten, nur solange Vorrat reicht. Bügelgriff aus Edelstahl, Enden auf 90° gearbeitet, Lochabstand 152 mm.', isMain: false },
    { id: 'griff-bm8x8-rp', title: 'Rohr-Bügelgriff beidseitig gebogen Ø 19 mm, 203 mm, Restposten BM8X8', handle: 'rohr-bugelgriff-beidseitig-gebogen-o-19-mm-203-mm-bohrabstand-6-bis-12-mm-glas-chrom-restposten-art-nr-bm8x8', kategorie: 'griff', grifftyp: 'rundgriff', glasdicken: '6 bis 12 mm', serie: '', colors: ['chrom-poliert'], price: '56,30', desc: 'Restposten, nur solange Vorrat reicht. Bügelgriff aus 19-mm-Rohr mit gebogenen Enden, Bohrabstand 203 mm.', isMain: false },
    { id: 'knopf-sdk100-rp', title: 'Dusch-Türknopf Ø 38 mm, 20 mm Überstand, Restposten SDK100', handle: 'dusch-turknopf-o-38-mm-messing-verchromt-6-bis-12-mm-glas-20-mm-uberstand-restposten-art-nr-sdk100', kategorie: 'griff', grifftyp: 'knopf', glasdicken: '6 bis 12 mm', serie: '', colors: ['chrom-poliert'], price: '13,20', desc: 'Restposten, nur solange Vorrat reicht. Flacher Türknopf, auch für Falttüren.', isMain: false },
    { id: 'knopf-sdk112-rp', title: 'Dusch-Türknopf Zylinderform 19 mm, Restposten SDK112', handle: 'dusch-turknopf-zylinderform-19-mm-messing-6-bis-12-mm-glas-chrom-restposten-art-nr-sdk112', kategorie: 'griff', grifftyp: 'knopf', glasdicken: '6 bis 12 mm', serie: '', colors: ['chrom-poliert'], price: '11,90', desc: 'Restposten, nur solange Vorrat reicht. Schlichter Türknopf in Zylinderform aus Messing.', isMain: false },
    { id: 'knopf-sdk106-rp', title: 'Dusch-Türknopf rund Ø 30 mm mit Rippung, Restposten SDK106', handle: 'dusch-turknopf-rund-o-30-mm-mit-rippung-messing-6-bis-12-mm-glas-restposten-art-nr-sdk106', kategorie: 'griff', grifftyp: 'knopf', glasdicken: '6 bis 12 mm', serie: '', colors: ['messing-matt', 'graphit-poliert', 'chrom-poliert'], price: '27,90', priceMax: '44,50', desc: 'Restposten, nur solange Vorrat reicht. Türknopf mit Rippung, griffig auch mit nassen Händen.', isMain: false },
    { id: 'knopf-falttuer-05-0561', title: 'Falttür-Knopfgarnitur rund Ø 35 mm, Art.Nr. 05.0561', handle: 'falttuer-knopfgarnitur-rund-35-mm-6-8-mm-glas-05-0561', kategorie: 'griff', grifftyp: 'knopf', glasdicken: '6 und 8 mm', serie: '', colors: ['chrom-poliert','edelstahl-gebuerstet'], price: '79,90', priceMax: '104,90', desc: 'Flache Knopfgarnitur für Glas-Falttüren, innen 16 mm, außen 21 mm.', isMain: false },
    { id: 'knopf-falttuer-05-0566', title: 'Falttür-Knopfgarnitur eckig 35 × 35 mm, Art.Nr. 05.0566', handle: 'falttuer-knopfgarnitur-eckig-35-mm-6-8-mm-glas-05-0566', kategorie: 'griff', grifftyp: 'knopf', glasdicken: '6 und 8 mm', serie: '', colors: ['chrom-poliert','edelstahl-gebuerstet'], price: '79,90', priceMax: '104,90', desc: 'Flache eckige Knopfgarnitur für Glas-Falttüren, 35 × 35 mm, innen 16 mm, außen 21 mm.', isMain: false }
];

    // Handles, die vom Annotation-Sync uebersprungen werden sollen.
    // Diese 8 Produkte sind Duplikat-Eintraege des Stangengriffs (handle
    // 'duschgriff-stangengriff'), der schon als Hauptprodukt mit 11 Farben
    // annotiert ist. Statt 8 nutzlose Annotation-Eintraege anzulegen,
    // ueberspringt der Sync sie hier.
    const _syncSkip = [
        'duschgriff-stangengriff-19-x-19-mm-lochabstand-203-mm-schwarz-matt',
        'duschgriff-stangengriff-19-x-19-mm-lochabstand-203-mm-bronze-geburstet',
        'duschgriff-stangengriff-19-x-19-mm-lochabstand-203-mm-graphit',
        'duschgriff-stangengriff-19-x-19-mm-lochabstand-203-mm-chrom-glanz',
        'duschgriff-stangengriff-19-x-19-mm-lochabstand-203-mm-weiss',
        'duschgriff-stangengriff-19-x-19-mm-lochabstand-203-mm-kupfer',
        'duschgriff-stangengriff-19-x-19-mm-lochabstand-203-mm-goldfarbig',
        'duschgriff-stangengriff-19-x-19-mm-lochabstand-203-mm-edelstahl-geburstet',
        // Punkthalter sind eine neue Warengruppe (weder Scharnier/Haltewinkel/
        // Griff/Griffmuschel). Das Wizard-Schema (step1Defs, kategorie) kennt
        // keinen Punkthalter-Pfad, daher KEINE Annotation mit erfundener
        // Kategorie. Bewusst uebersprungen, bis ggf. eine eigene Kategorie
        // bzw. ein eigener Punkthalter-Finder existiert.
        'mini-punkthalter-glas-flaechenbuendig-6-8-mm',
        // 09.10.2026: zweiter Punkthalter (flaechenbuendig, 6-8/10-12 mm),
        // gleiche Begruendung wie oben, kein Punkthalter-Pfad im Wizard.
        'punkthalter-gm-pico-glas-spiegel-flaechenbuendig',
        // 21.11.2026: BO-2020 ist ein Wandprofil, annotiert im Metallprofile-Finder.
        'drehbares-duschtuer-wandprofil-classic-t-wandprofil-8-mm-bo-2020'
        // Serenity Duschschiebetuer-System: Die Sperre vom 01.07.2026 ist am
        // 11.08.2026 aufgehoben. Sie war ausdruecklich daran gebunden, dass es
        // keinen passenden Pfad gibt ("bis ggf. eine eigene Kategorie
        // existiert"). Genau die gibt es jetzt: die Kategorie schiebetuer mit
        // der eigenen Achse schiebeteil (system / ersatzteil). Damit passen die
        // Laufwerk-Teile, ohne sie in Winkel/Montage/Tragkraft zu pressen.
        // Der Punkthalter bleibt gesperrt, fuer ihn gibt es weiterhin keinen
        // ehrlichen Pfad; Haltewinkel waere eine erfundene Kategorie.
    ];

    const productImages = {
    // Scharniere
    'bellagio-pendelturband-90-glas-wand-anschraubplatte-einseitig-inkl-abdeckplatten-bel344': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/bel344-ch-1.jpg?v=1773413917',
    'lugano-duschband-90-glas-wand-mit-hebe-senk-funktion': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/lug044l_-_ch_-12_d4e82fdb-3fb3-4411-9024-430843eba5c9.jpg?v=1773418375',
    'pendelturband-mit-hebe-senk-wandscharnier': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/N0B044RCH.png?v=1773417835',
    'como-anschlagband-180-glas-glas-messing-massiv-8-10-mm-esg-verdeckte-verschraubung-eckiges-design-kopie': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/Como_Wand_1.png?v=1774027644',
    'drehbares-duschtur-wandprofil-typ-emily': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/emily_2.png?v=1773932672',
    'drehbares-duschtuerwandprofil-nlo60-eckig-8mm': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/Gemini_Generated_Image_8dwtdp8dwtdp8dwt_5da10c55-43fe-4d10-86d4-c8e6e8aa9b7a.png?v=1776165503',
    'bellagio-pendelturband-180-glas-glas-farbe-bronze-geburstet-anschraubplatte-einseitig-inkl-abdeckplatten-bel380': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/BEL_Glas-Glas_6.png?v=1774028817',
    'bellagio-pendelturband-90-glas-glas-anschraubplatte-einseitig-inkl-abdeckplatten-einstellbar-art-nr-bel392': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/BEL392CH_f112a662-5c46-4907-894c-c2f89d2110e1.png?v=1773418312',
    'lugano-duschband-180-glas-glas-mit-hebe-senk-funktion': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/lug180l_-_ch_-12_66d6c33b-e3ad-4f4e-9f46-766ee510fb70.jpg?v=1773417291',
    'pendelturband-mit-hebe-senk-funktion-glas-glas': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/N0B044RCH.png?v=1773417835',
    'como-anschlagband-180-glas-glas-com180': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/Como_3.png?v=1774025988',

    // Haltewinkel
    'bellagio-winkelverbinder-glas-wand-90-bel90s': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/bel90s-ch-1_69a2c54a-6e0c-4352-bb05-d48d2612174d.jpg?v=1773414789',
    'lugano_wandwinkel': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/lu90sch.jpg?v=1773416819',
    'bellagio-winkelverbinder-90-glas-glas': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/bel090-ch-2.jpg?v=1773415342',
    'haltewinkel-als-wandhalter-fur-feststehende-scheiben-zur-stabilisierung-ohne-glasbohrung-chrom-glanz-art-nr-2798': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/haltewinkel-2798-featured-1800x1200.jpg?v=1782997790',

    // Tuergriffe
    'duschtuergriff-rund': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/EUSDK1.png?v=1773309314',
    'dusch-tuergriff': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/6702_Tuergriff_zylindrisch_weiss.png?v=1784546217',
    'dusch-turgriff-flugelform-art-nr-8297': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/Griff_8297.png?v=1767357797',
    'dusch-tuergriff-kegelform': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/0510.jpg?v=1768301576',
    'duschturgriff-eckig-art-nr-sdk300': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/SDK300_2_b168f951-3c20-429d-951e-e27f155cdd26.png?v=1773311324',
    'dusch-turgriff-quader-art-nr-0517': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/0517.jpg?v=1768301825',
    'duschgriff-eckig-40x40mm-beidseitig-glasdusche': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/8237ZNPVD22.jpg?v=1775901702',
    'duschturknopf-aluminium-30mm': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/EUSDK2_2.png?v=1768326668',
    'dusch-turknopf-v2a-in-schwarz-fur-8-12-mm-glasstarke': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/Griff_102_poliert.png?v=1773321911',
    'dusch-tuerknopf-4106': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/4106.3.jpg?v=1776149300',
    'dusch-tuerknopf-107': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/107.13.jpg?v=1776148965',
    'dusch-tuerknopf-v2a-101': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/101.1.jpg?v=1776148443',
    'knopfgriff-rund-40mm-beidseitig-glasdusche': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/8236ZNPVD22.jpg?v=1775900566',
    'duschgriff-stangengriff': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/Griffstange_Crl_1.png?v=1767360153',
    'stangengriff-rund-19-mm-203-mm-lochabstand-belbm8x8': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/belbm8x8-ch.jpg?v=1796246375',
    'handtuchhalter-glastur-eckig-19x19-mm-457-mm-beidseitig-belsq18x18': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/belsq18x18-ch.jpg?v=1796246375',
    'handtuchhalter-glastur-rund-19-mm-457-mm-beidseitig-belbm18x18': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/belbm18x18-ch.jpg?v=1796287168',
    'handtuchhalter-glastur-eckig-19x19-mm-457-mm-einseitig-belsq18': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/belsq18-ch.jpg?v=1796287169',
    'duschtuerknopf-rund-25-mm-griffmulde-messing-beidseitig-belsdk140': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/belsdk140-pn.jpg?v=1796289698',
    'duschtuerknopf-eckig-19x19-mm-fuer-einseitigen-handtuchhalter-belsdk270': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/belsdk270-ch.jpg?v=1796289699',
    'griffgarnitur-solid-h-eckig-500-mm-lochabstand-8-mm-glas-sqh500': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/sqh500-mbl.jpg?v=1796290992',
    'edelstahl-griffstange_19mm': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/53-schwarz_2.jpg?v=1772698908',

    // Griffmuscheln
    'griffmuschel-aus-edelstahl-fur-glasturen-o-60-mm-38-mm-mit-bohrung-verschraubt': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/Griffmuschel_rund-2_3.jpg',
    'griffmuschel-offen-rund-aus-edelstahl-zum-verschrauben': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/Griffmuschel_ofen_1.jpg',
    'griffmuschel-aus-edelstahl-fur-glasturen-selbstklebend-o-65-mm-55-mm': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/Griffmuschel_einseitig_3.jpg',
    'griffmuschel-quadratisch-edelstahl-zum-verschrauben-o-65-45-mm': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/Griffmuschel_beidseitig_eckig_6.jpg',
    'griffmuschel-quadratisch-selbstklebend-aus-v2a-edelstahl-fur-glasturen': 'https://cdn.shopify.com/s/files/1/0936/3439/6483/files/Griffmuschel_einseitig_eckig_7.jpg'
};

    const colorDefs = {
    'chrom-poliert': { name: 'Chrom poliert gl\u00e4nzend', gradient: 'linear-gradient(135deg, #e8e8e8 0%, #c0c0c0 25%, #f5f5f5 50%, #a8a8a8 75%, #d4d4d4 100%)', finish: 'Gl\u00e4nzend' },
    'edelstahl-gebuerstet': { name: 'Edelstahl geb\u00fcrstet matt', gradient: 'linear-gradient(135deg, #c8c4be 0%, #b5b0a8 25%, #d0ccc5 50%, #a8a39a 75%, #bfbab2 100%)', finish: 'Matt' },
    'edelstahl-poliert': { name: 'Edelstahl poliert', gradient: 'linear-gradient(135deg, #d6d2cc 0%, #bfbab3 25%, #e0dcd6 50%, #b0aaa2 75%, #ccc7c0 100%)', finish: 'Gl\u00e4nzend' },
    'silber-matt': { name: 'Silber matt', gradient: 'linear-gradient(135deg, #c5c5c5 0%, #b0b0b0 25%, #cbcbcb 50%, #a0a0a0 75%, #bdbdbd 100%)', finish: 'Matt' },
    'schwarz-matt': { name: 'Schwarz matt', gradient: 'linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 25%, #333333 50%, #111111 75%, #262626 100%)', finish: 'Matt' },
    'messing-poliert': { name: 'Messing poliert (goldfarbig)', gradient: 'linear-gradient(135deg, #dcc260 0%, #c4a840 25%, #e8d070 50%, #b89a30 75%, #d0b850 100%)', finish: 'Gl\u00e4nzend' },
    'messing-matt': { name: 'Messing matt (goldfarbig)', gradient: 'linear-gradient(135deg, #c8a84e 0%, #b08f30 25%, #d4b55a 50%, #a08228 75%, #bfa042 100%)', finish: 'Matt' },
    'bronze-hell': { name: 'Bronze hell geb\u00fcrstet', gradient: 'linear-gradient(135deg, #c4a06a 0%, #a8844e 25%, #d2b07a 50%, #94723f 75%, #b8955f 100%)', finish: 'Matt' },
    'bronze-matt': { name: 'Bronze matt geb\u00fcrstet', gradient: 'linear-gradient(135deg, #8B6914 0%, #6d5010 25%, #9a7520 50%, #5c430d 75%, #7d5e12 100%)', finish: 'Matt' },
    'graphit-poliert': { name: 'Graphit poliert gl\u00e4nzend', gradient: 'linear-gradient(135deg, #5a5a5a 0%, #454545 25%, #666666 50%, #3a3a3a 75%, #525252 100%)', finish: 'Gl\u00e4nzend' },
    'graphit-matt': { name: 'Graphit matt geb\u00fcrstet', gradient: 'linear-gradient(135deg, #686868 0%, #555555 25%, #737373 50%, #484848 75%, #606060 100%)', finish: 'Matt' },
    'kupfer-poliert': { name: 'Kupfer poliert (Rose-Gold)', gradient: 'linear-gradient(135deg, #d4956a 0%, #c07d50 25%, #e0a57a 50%, #b07040 75%, #cc8d60 100%)', finish: 'Gl\u00e4nzend' },
    'kupfer-matt': { name: 'Kupfer matt geb\u00fcrstet', gradient: 'linear-gradient(135deg, #b8805a 0%, #a06840 25%, #c49068 50%, #905a32 75%, #af7850 100%)', finish: 'Matt' },
    'weiss-matt': { name: 'Wei\u00df matt', gradient: 'linear-gradient(135deg, #f5f2ef 0%, #e8e4e0 25%, #faf8f6 50%, #e0dcd8 75%, #f0ece8 100%)', finish: 'Matt' }
};

    const step1Defs = {
    schiebetuer: {
        title: 'Komplettes System oder ein einzelnes Teil?',
        subtitle: 'Bauen Sie eine Schiebetür neu auf, oder ersetzen Sie ein Teil an einer vorhandenen?',
        options: [
            {
                value: 'system',
                name: 'Komplettes Schiebetür-System',
                desc: 'Laufschiene, Rollen und Beschläge als Set. Das Glas kommt separat dazu.',
                meta: 'Neuaufbau',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c8956c" stroke-width="2.5"><rect x="2" y="6" width="36" height="4" rx="1" fill="#c8956c" stroke="none"/><circle cx="12" cy="12" r="3"/><circle cx="28" cy="12" r="3"/><rect x="6" y="15" width="28" height="21" rx="1" fill="#d4eeff" stroke="#7ab8e0" stroke-width="2"/></svg>'
            },
            {
                value: 'ersatzteil',
                name: 'Einzelteil oder Ersatzteil',
                desc: 'Laufrolle, Stopper, Bodenführung oder das Eck-Kit einzeln nachkaufen.',
                meta: 'Reparatur und Erweiterung',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c8956c" stroke-width="2.5"><rect x="2" y="8" width="36" height="4" rx="1" fill="#c8956c" stroke="none"/><circle cx="20" cy="20" r="7"/><circle cx="20" cy="20" r="2.5" fill="#c8956c" stroke="none"/><path d="M20 27 L20 34"/></svg>'
            }
        ]
    },
    scharnier: {
        title: 'Wie wird das Scharnier montiert?',
        subtitle: 'W\u00e4hlen Sie, ob die T\u00fcr an einer Wand oder an einer Glasscheibe befestigt wird.',
        options: [
            {
                value: 'glas-wand',
                name: 'Glas \u2013 Wand',
                desc: 'Das Scharnier verbindet die Glast\u00fcr mit einer festen Wand oder Nische. Die h\u00e4ufigste Variante.',
                meta: 'H\u00e4ufigste Montage',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c8956c" stroke-width="2.5"><rect x="2" y="4" width="8" height="32" rx="1" fill="#e8e4df" stroke="#999"/><rect x="24" y="4" width="8" height="32" rx="1" fill="#d4eeff" stroke="#7ab8e0" stroke-dasharray="4 2"/><circle cx="18" cy="14" r="3" fill="#c8956c"/><circle cx="18" cy="26" r="3" fill="#c8956c"/></svg>'
            },
            {
                value: 'glas-glas',
                name: 'Glas \u2013 Glas',
                desc: 'Das Scharnier verbindet die Glast\u00fcr mit einer festen Glasscheibe. F\u00fcr freistehende Duschen.',
                meta: 'F\u00fcr freistehende Duschen',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none"><rect x="2" y="4" width="8" height="32" rx="1" fill="#d4eeff" stroke="#7ab8e0" stroke-width="2" stroke-dasharray="4 2"/><rect x="24" y="4" width="8" height="32" rx="1" fill="#d4eeff" stroke="#7ab8e0" stroke-width="2" stroke-dasharray="4 2"/><circle cx="18" cy="14" r="3" fill="#c8956c"/><circle cx="18" cy="26" r="3" fill="#c8956c"/></svg>'
            }
        ]
    },
    haltewinkel: {
        title: 'Wie wird der Winkel montiert?',
        subtitle: 'W\u00e4hlen Sie, ob der Winkel Glas mit Wand oder Glas mit Glas verbindet.',
        options: [
            {
                value: 'glas-wand',
                name: 'Glas \u2013 Wand',
                desc: 'Festglas wird \u00fcber den Winkel an einer Wand oder Nische gehalten.',
                meta: 'Nischenmontage',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c8956c" stroke-width="2.5"><rect x="2" y="4" width="8" height="32" rx="1" fill="#e8e4df" stroke="#999"/><rect x="24" y="24" width="8" height="12" rx="1" fill="#d4eeff" stroke="#7ab8e0" stroke-dasharray="4 2"/><path d="M10 28 L24 28" stroke="#c8956c" stroke-width="3"/><path d="M10 28 L10 12" stroke="#c8956c" stroke-width="3"/></svg>'
            },
            {
                value: 'glas-glas',
                name: 'Glas \u2013 Glas',
                desc: 'Zwei Glasscheiben werden \u00fcber den Winkel im 90\u00b0-Winkel verbunden.',
                meta: 'Eckmontage',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none"><rect x="2" y="24" width="8" height="12" rx="1" fill="#d4eeff" stroke="#7ab8e0" stroke-width="2" stroke-dasharray="4 2"/><rect x="24" y="24" width="8" height="12" rx="1" fill="#d4eeff" stroke="#7ab8e0" stroke-width="2" stroke-dasharray="4 2"/><path d="M10 28 L24 28" stroke="#c8956c" stroke-width="3"/><path d="M10 28 L10 12" stroke="#c8956c" stroke-width="3"/></svg>'
            }
        ]
    },
    griff: {
        title: 'Welcher Grifftyp passt zu Ihnen?',
        subtitle: 'W\u00e4hlen Sie zwischen verschiedenen Griffformen f\u00fcr Ihre Duschglast\u00fcr.',
        options: [
            {
                value: 'rundgriff',
                name: 'Rundgriff',
                desc: 'Zylindrischer Griff in runder Form. Klassisch und zeitlos.',
                meta: 'Klassiker',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c8956c" stroke-width="2.5"><rect x="14" y="6" width="12" height="28" rx="6"/></svg>'
            },
            {
                value: 'eckig',
                name: 'Eckiger Griff',
                desc: 'Griff mit eckigem/quadratischem Querschnitt. Modern und markant.',
                meta: 'Modern',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c8956c" stroke-width="2.5"><rect x="12" y="6" width="16" height="28" rx="2"/></svg>'
            },
            {
                value: 'knopf',
                name: 'T\u00fcrknopf',
                desc: 'Kompakter Drehknopf. Platzsparend und dezent.',
                meta: 'Dezent & kompakt',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c8956c" stroke-width="2.5"><circle cx="20" cy="20" r="10"/><circle cx="20" cy="20" r="4" fill="rgba(200,149,108,0.3)"/></svg>'
            },
            {
                value: 'stangengriff',
                name: 'Stangengriff',
                desc: 'L\u00e4ngerer Griff mit zwei Befestigungspunkten. Komfortabel und stabil.',
                meta: 'Premium',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c8956c" stroke-width="2.5"><rect x="16" y="4" width="8" height="32" rx="4"/><line x1="12" y1="10" x2="28" y2="10" stroke-width="2"/><line x1="12" y1="30" x2="28" y2="30" stroke-width="2"/></svg>'
            }
        ]
    },
    griffmuschel: {
        title: 'Wie soll die Griffmuschel befestigt werden?',
        subtitle: 'Selbstklebend ist einfacher zu montieren, verschraubt ist stabiler.',
        options: [
            {
                value: 'verschraubt',
                name: 'Verschraubt',
                desc: 'Feste Montage mit Glasbohrung. Stabil und dauerhaft.',
                meta: 'Stabiler Halt',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c8956c" stroke-width="2.5"><ellipse cx="20" cy="20" rx="12" ry="8"/><circle cx="14" cy="20" r="2" fill="#c8956c"/><circle cx="26" cy="20" r="2" fill="#c8956c"/></svg>'
            },
            {
                value: 'selbstklebend',
                name: 'Selbstklebend',
                desc: 'Ohne Bohren! Einfach aufkleben. Ideal f\u00fcr nachtr\u00e4gliche Montage.',
                meta: 'Ohne Bohren',
                icon: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c8956c" stroke-width="2.5"><ellipse cx="20" cy="20" rx="12" ry="8"/><path d="M14 16 L26 16" stroke-width="1.5" stroke-dasharray="3 2"/></svg>'
            }
        ]
    }
};
    global.BeschlaegeData = {
        products: products,
        productImages: productImages,
        colorDefs: colorDefs,
        step1Defs: step1Defs
    };

})(window);