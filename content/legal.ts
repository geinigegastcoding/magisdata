import type { Faq } from "@/content/offer";

type LegalPage = {
  title: string;
  intro: string;
  updatedAt: string;
  sections: { title: string; text: string; items: { title: string; text: string }[] }[];
  faqs: Faq[];
};

// \u200B voorkomt dat Cloudflare het adres in de tekst omzet naar een beschermde link.
const email = "contact@\u200Bmagisdata.nl";

export const privacyPolicy: LegalPage = {
  title: "Privacybeleid",
  intro: "Zo gaat MagisData om met je contactgegevens en met gegevens over je bezoek aan deze website.",
  updatedAt: "2026-12-24",
  sections: [
    {
      title: "Contact opnemen",
      text: "Neem je contact op, dan gebruiken we je naam, e-mailadres, bedrijf, telefoonnummer en bericht om je vraag te beantwoorden.",
      items: [
        { title: "Formspree", text: "Het contactformulier wordt verwerkt via Formspree, zodat we je aanvraag kunnen ontvangen en opvolgen." },
        { title: "Bewaren", text: "Contactaanvragen die geen klantrelatie worden bewaren we maximaal 12 maanden. Administratieve gegevens bewaren we volgens wettelijke verplichtingen." },
        { title: "Geen verkoop", text: "We verkopen persoonsgegevens niet." }
      ]
    },
    {
      title: "Gratis tools op deze website",
      text: "De tools op /gratis-tools/ rekenen in je eigen browser.",
      items: [
        { title: "Geen verzending", text: "Wat je in een tool invult, wordt niet naar MagisData of een AI-dienst gestuurd. Sluit je de pagina, dan is je invoer weg." },
        { title: "Naar het formulier", text: "Klik je zelf op de knop om een resultaat mee te nemen, dan staat het klaar in het contactformulier. Pas als je dat verstuurt, ontvangen wij het." }
      ]
    },
    {
      title: "Cookies en jouw keuze",
      text: "Noodzakelijke opslag onthoudt je cookievoorkeur. Analytics is optioneel.",
      items: [
        { title: "Accepteren", text: "Google Analytics (GA4) laadt alleen nadat je toestemming geeft. Het meet bezoeken en contactinteracties om de website te verbeteren. We gebruiken geen advertentietags." },
        { title: "Weigeren", text: "Bij weigeren laden we geen Google Analytics-tag en sturen we geen analyticsgebeurtenissen." },
        { title: "Wijzigen", text: "Je kunt je keuze opnieuw openen via Cookie-instellingen onderaan elke pagina." }
      ]
    }
  ],
  faqs: [
    { question: "Kan ik mijn gegevens inzien of laten verwijderen?", answer: `Ja. Mail naar ${email}.` },
    { question: "Gebruiken jullie analytics?", answer: "Alleen na je toestemming. Zonder akkoord wordt Google Analytics niet geladen." }
  ]
};

export const terms: LegalPage = {
  title: "Algemene voorwaarden",
  intro: "Zo werkt MagisData met je samen rond AI-systemen, koppelingen, beheer en training.",
  updatedAt: "2026-12-24",
  sections: [
    {
      title: "Samenwerking",
      text: "Concrete afspraken over scope, planning, prijs en oplevering leggen we vast in een voorstel of opdrachtbevestiging.",
      items: [
        { title: "Scope", text: "Werk buiten de afgesproken scope stemmen we eerst af." },
        { title: "Oplevering", text: "We testen de koppelingen en workflows samen met je voordat ze in gebruik gaan." },
        { title: "Betaling", text: "Betaalafspraken staan in het voorstel of de factuur." }
      ]
    },
    {
      title: "Van voorstel tot afronding",
      text: "Je weet vooraf wat we doen en wat het kost.",
      items: [
        { title: "Voorstel", text: "Je krijgt helder wat we doen en wat het kost." },
        { title: "Akkoord", text: "Na akkoord plannen we het werk in." },
        { title: "Uitvoering", text: "We koppelen, bouwen en testen volgens de afgesproken scope." },
        { title: "Afronding", text: "We leveren op en bespreken vervolgstappen." }
      ]
    }
  ],
  faqs: [
    { question: "Waar staan projectafspraken?", answer: "In het voorstel, de opdrachtbevestiging of factuur." },
    { question: "Kan de scope wijzigen?", answer: "Ja, maar alleen na afstemming." },
    { question: "Zijn deze voorwaarden juridisch advies?", answer: "Nee. Dit is praktische website-informatie, geen juridisch advies." }
  ]
};
