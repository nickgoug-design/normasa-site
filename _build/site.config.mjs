// Ρυθμίσεις του site (normasa.gr — NORMA Α.Ε., Ελλάδα). Το κοινό πρότυπο είναι στα υπόλοιπα αρχεία του _build/.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const J = (f) => JSON.parse(fs.readFileSync(path.join(here, "data", f), "utf8"));
const mapQuery = "NORMA S.A. 7th km Didymoteicho Alexandroupoli Evros Greece";

export default {
  id: "norma",
  brand: "NORMA S.A.",
  legal: { el: "ΣΤΟΪΛΟΥΔΗΣ ΙΩΑΝΝΗΣ Α.Β.Ε.Ε.", en: "STOILOUDIS IOANNIS S.A." },
  founded: 1976,
  langs: ["el", "en"], defaultLang: "el",
  ogLocale: { el: "el_GR", en: "en_US" },
  finalUrl: "https://www.normasa.gr",
  demoUrl: "https://norma.workers.dev",
  contact: { phone: "+30 25530 31398", phoneTel: "+302553031398", phoneIntl: "+302553031398", phoneDigits: "", email: "normasa@otenet.gr" },
  address: {
    street: { el: "7ο χλμ. Διδυμοτείχου – Αλεξανδρούπολης", en: "7th km Didymoteicho – Alexandroupoli" },
    region: { el: "Έβρος", en: "Evros" },
    country: { el: "Ελλάδα", en: "Greece", code: "GR" },
  },
  mapQuery, mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery),
  areaServed: ["GR", "BG"],
  // geo / openingHours / address.postalCode: ΛΕΙΠΟΥΝ (δεν επινοούνται) — προστίθενται εδώ όταν δοθούν.
  social: [
    { type: "facebook", href: "https://www.facebook.com/share/17xY3fURaH/" },
    { type: "instagram", href: "https://www.instagram.com/normasagr/" },
    { type: "youtube", href: "https://www.youtube.com/@NORMASAEVROSWIRES" },
    { type: "linkedin", href: "https://www.linkedin.com/in/normawire" },
  ],
  slugs: { products: { el: "proionta", en: "products" }, privacy: { el: "aporrito", en: "privacy" } },
  privacyUpdated: "01.12.2026",
  fallbackSubject: { el: "Ερώτημα από το site", en: "Enquiry from the website" },
  fallbackIntro: { el: "Καλησπέρα, σας γράφω από το site:", en: "Hello, I am writing from your website:" },
  slides: [{ video: true }, { img: "hero-building" }, { img: "fencing-real-1" }, { img: "norma-panel-3" }, { img: "product-01" }],
  gallery: ["fencing-real-1", "norma-panel-3", "gates-painted-1", "fencing-real-4", "product-01", "norma-panel-5", "fencing-real-2", "diktyota-1", "gates-painted-3", "pontarista-2", "fencing-real-5", "panel-galvanized-3"],
  homeCards: [{ code: "02" }, { code: "04" }, { code: "06" }, { code: "01" }, { code: "14" }, { code: "12" }],
  productsData: { el: J("products.el.json"), en: J("products.en.json") },
  anchors: J("anchors.json"),
  timeline: {
    el: [
      { when: "1976", title: "Ίδρυση", text: "Η NORMA ιδρύεται ως εργοστάσιο με κύριο αντικείμενο την παραγωγή συρματοπλεγμάτων περίφραξης." },
      { when: "Επενδύσεις", title: "Ανάπτυξη μέσω επενδύσεων", text: "Μια σειρά επενδύσεων φέρνει την εταιρεία στην πρώτη θέση στον κλάδο της συρματουργίας στην Ελλάδα." },
      { when: "Τελευταία 5 χρόνια", title: "Εξαγωγές και συνεργασίες", text: "Μπαίνουμε στη διεθνή αγορά — τα προϊόντα μας φτάνουν σε πελάτες σε όλα τα Βαλκάνια." },
      { when: "Στόχος", goal: true, title: "Σημείο αναφοράς στον κλάδο", text: "Συνεχίζουμε να επενδύουμε σε σύγχρονο εξοπλισμό και στην ποιότητα, ώστε να παραμείνουμε σημείο αναφοράς στην ελληνική και τη διεθνή αγορά." },
    ],
    en: [
      { when: "1976", title: "Founded", text: "NORMA starts as a factory specialising in the production of fencing wire mesh." },
      { when: "Investments", title: "Growth through investment", text: "A series of investments brings the company to the leading position in the wire industry in Greece." },
      { when: "Last 5 years", title: "Exports and partnerships", text: "We enter the international market — our products reach customers across Bulgaria and the Balkans." },
      { when: "Ahead", goal: true, title: "A reference point in the industry", text: "We keep investing in modern equipment and in quality, to remain a reference point in the Greek and international markets." },
    ],
  },
  meta: {
    home: {
      el: { title: "NORMA Α.Ε. – Συρματουργία Έβρου | Συρματοπλέγματα", desc: "Παραγωγή συρματοπλεγμάτων, πάνελ περίφραξης, αγκαθωτού σύρματος και συρματοκιβωτίων στον Έβρο από το 1976. Πανελλαδικά και εξαγωγές. Ζητήστε προσφορά." },
      en: { title: "NORMA S.A. – wire mesh & fencing from Evros, Greece", desc: "Manufacturer of wire mesh, fence panels, barbed wire and gabions from Evros, Greece, since 1976. Supplying Greece and the Balkans. Request a quote today." },
    },
    products: {
      el: { title: "Προϊόντα – πλέγματα, πάνελ, στύλοι | NORMA Α.Ε.", h1: "Προϊόντα και διαστάσεις", lead: "16 κατηγορίες: πονταριστά και δικτυωτά πλέγματα, NORMA Panel, αγκαθωτό σύρμα, στύλοι και κατασκευές περίφραξης. Δείτε τις διαστάσεις και ζητήστε προσφορά.", desc: "16 κατηγορίες: πονταριστά και δικτυωτά πλέγματα, NORMA Panel, αγκαθωτό, κονσερτίνα, στύλοι και συρματοκιβώτια. Δείτε διαστάσεις, ζητήστε προσφορά." },
      en: { title: "Products – wire mesh, panels, posts | NORMA S.A.", h1: "Products and sizes", lead: "16 categories: welded and chain-link mesh, NORMA Panel, barbed wire, posts and fencing construction. See the sizes and request a quote.", desc: "16 categories: welded and chain-link mesh, NORMA Panel, barbed wire, posts and gabions. See sizes and thicknesses, then request a quote from NORMA S.A." },
    },
    privacy: {
      el: { title: "Πολιτική απορρήτου και cookies – NORMA Α.Ε.", desc: "Πώς η NORMA Α.Ε. επεξεργάζεται τα προσωπικά δεδομένα από τη φόρμα επικοινωνίας, ποια cookies χρησιμοποιεί το site και ποια είναι τα δικαιώματά σας βάσει GDPR." },
      en: { title: "Privacy policy – NORMA S.A.", desc: "How NORMA S.A. handles personal data from the contact form, which cookies this website uses and what rights you have under the GDPR. Read more." },
    },
  },
};
