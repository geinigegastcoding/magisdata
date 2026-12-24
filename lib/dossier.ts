// De klantdossier-demo: verzonnen klanten van een verzonnen installatiebedrijf, met vaste regels in plaats van AI.

export type SourceId = "mail" | "offertes" | "facturen" | "agenda" | "crm";
export type Fact = {
  id: string;
  /** Eén bron is een los feit. Meer bronnen samen geven een verband dat je per programma niet ziet. */
  needs: SourceId[];
  /** Hoger = eerder over beginnen. */
  weight: number;
  text: string;
  /** Openingszin als dit het belangrijkste punt is. */
  opening?: string;
  original?: { title: string; body: string };
};
export type Customer = { id: string; name: string; contact: string; initials: string; facts: Fact[] };
export type Dossier = { lead: Fact | null; links: Fact[]; facts: Fact[]; missing: SourceId[] };

export const sources: Record<SourceId, { label: string; missing: string }> = {
  mail: { label: "E-mail", missing: "of er nog een vraag openstaat" },
  offertes: { label: "Offertes", missing: "wat je hebt aangeboden" },
  facturen: { label: "Facturen", missing: "of er nog iets betaald moet worden" },
  agenda: { label: "Agenda", missing: "welke afspraken er staan" },
  crm: { label: "CRM", missing: "wie je aan de lijn krijgt" }
};
export const sourceIds = Object.keys(sources) as SourceId[];

export const customers: Customer[] = [
  {
    id: "noordzij",
    name: "Studio Noordzij",
    contact: "Sanne",
    initials: "SN",
    facts: [
      {
        id: "mail", needs: ["mail"], weight: 6,
        text: "Vroeg vorige week of het werk vóór 1 maart klaar kan zijn. Nog geen antwoord.",
        opening: "Hoi Sanne, je vroeg of we vóór 1 maart klaar kunnen zijn. Daar bel ik over.",
        original: { title: "E-mail van Sanne, 8 dagen geleden", body: "Hoi! We gaan 1 maart open in het nieuwe pand. Lukt het om de verlichting voor die tijd af te hebben? Dan kan ik het intern doorzetten. Groet, Sanne" }
      },
      {
        id: "offerte", needs: ["offertes"], weight: 5,
        text: "Offerte van € 6.800 voor nieuwe verlichting staat 17 dagen open.",
        opening: "Hoi Sanne, ik ben benieuwd wat je van de offerte voor de verlichting vindt.",
        original: { title: "Offerte 2026-114", body: "Verlichting showroom, 42 armaturen inclusief montage. € 6.800 excl. btw. Verstuurd 17 dagen geleden, nog niet getekend." }
      },
      {
        id: "factuur", needs: ["facturen"], weight: 1,
        text: "Betaalt op tijd. Er staat niets open.",
        original: { title: "Laatste drie facturen", body: "€ 1.240, betaald na 9 dagen. € 385, betaald na 12 dagen. € 2.110, betaald na 11 dagen." }
      },
      {
        id: "agenda", needs: ["agenda"], weight: 2,
        text: "Peter was drie weken geleden op locatie om op te meten.",
        opening: "Hoi Sanne, Peter is bij jullie komen opmeten. Is alles duidelijk zo?",
        original: { title: "Afspraak van Peter", body: "Opmeten showroom Studio Noordzij, 45 minuten. Notitie: plafond is hoger dan op de tekening, hoogwerker nodig." }
      },
      {
        id: "crm", needs: ["crm"], weight: 1,
        text: "Klant sinds 2022. Heeft liever een telefoontje dan een mail.",
        original: { title: "Klantkaart", body: "Sanne, eigenaar. Voorkeur: bellen, liefst voor 10 uur. Klant sinds 2022, vier opdrachten." }
      },
      {
        id: "mail-offerte", needs: ["mail", "offertes"], weight: 9,
        text: "De offerte wacht op jóúw antwoord. Sanne wil door, als 1 maart lukt.",
        opening: "Hoi Sanne, je vroeg of de verlichting vóór 1 maart af kan. Zullen we de planning meteen vastleggen?"
      },
      {
        id: "agenda-offerte", needs: ["agenda", "offertes"], weight: 4,
        text: "Peter noteerde dat er een hoogwerker nodig is. Die staat niet in de offerte."
      }
    ]
  },
  {
    id: "jansen",
    name: "Familie Jansen",
    contact: "meneer Jansen",
    initials: "FJ",
    facts: [
      {
        id: "mail", needs: ["mail"], weight: 6,
        text: "Meldde gisteren dat de nieuwe groepenkast bromt.",
        opening: "Goedemorgen meneer Jansen, ik las dat de groepenkast bromt. Dat lossen we op.",
        original: { title: "E-mail van meneer Jansen, gisteren", body: "Goedemiddag, sinds de plaatsing horen wij ’s avonds een brommend geluid uit de groepenkast. Is dat normaal? Ik hoor graag van u." }
      },
      {
        id: "offerte", needs: ["offertes"], weight: 2,
        text: "Vroeg eerder naar een laadpaal. Die offerte is nog niet gemaakt.",
        opening: "Goedemorgen meneer Jansen, u vroeg eerder naar een laadpaal. Zullen we die even doornemen?",
        original: { title: "Open aanvraag", body: "Laadpaal op eigen oprit, 11 kW. Status: nog uitwerken." }
      },
      {
        id: "factuur", needs: ["facturen"], weight: 5,
        text: "Factuur van € 1.890 is 6 dagen te laat.",
        opening: "Goedemorgen meneer Jansen, ik bel over de factuur van de groepenkast.",
        original: { title: "Factuur 2026-0871", body: "Groepenkast vervangen, € 1.890 incl. btw. Vervaldatum 6 dagen geleden. Nog geen herinnering verstuurd." }
      },
      {
        id: "agenda", needs: ["agenda"], weight: 3,
        text: "Donderdag om 9 uur is er nog plek bij de monteur.",
        original: { title: "Agenda van de monteur", body: "Donderdag: 9.00 tot 10.30 vrij. 11.00 Hotel Waterland. 14.00 magazijn." }
      },
      {
        id: "crm", needs: ["crm"], weight: 1,
        text: "Spreek aan met u. Nog 11 maanden garantie op het werk.",
        original: { title: "Klantkaart", body: "Familie Jansen, particulier. Aanspreekvorm: u. Groepenkast geplaatst vorige maand, 12 maanden garantie op de montage." }
      },
      {
        id: "mail-factuur", needs: ["mail", "facturen"], weight: 9,
        text: "Begin niet over de factuur. Eerst de klacht: waarschijnlijk wacht de betaling daarop.",
        opening: "Goedemorgen meneer Jansen, ik las dat de groepenkast bromt. Vervelend, dat lossen we eerst op."
      },
      {
        id: "agenda-mail", needs: ["agenda", "mail"], weight: 7,
        text: "Je kunt meteen iets aanbieden: donderdag om 9 uur kan de monteur langs.",
        opening: "Goedemorgen meneer Jansen, ik las dat de groepenkast bromt. Kan er donderdag om 9 uur iemand langskomen?"
      }
    ]
  },
  {
    id: "waterland",
    name: "Hotel Waterland",
    contact: "Lotte",
    initials: "HW",
    facts: [
      {
        id: "mail", needs: ["mail"], weight: 4,
        text: "Karim werkt er niet meer. Lotte heeft het overgenomen.",
        opening: "Hoi Lotte, ik hoorde dat jij het van Karim hebt overgenomen. Leuk om kennis te maken.",
        original: { title: "Automatisch antwoord, 3 weken geleden", body: "Karim is niet langer werkzaam bij Hotel Waterland. Voor technische zaken kunt u terecht bij Lotte, facilitair manager." }
      },
      {
        id: "offerte", needs: ["offertes"], weight: 5,
        text: "Offerte van € 9.400 voor noodverlichting staat 28 dagen open.",
        opening: "Goedemorgen, ik bel over onze offerte voor de noodverlichting.",
        original: { title: "Offerte 2026-102", body: "Noodverlichting vervangen, 3 verdiepingen. € 9.400 excl. btw. Verstuurd aan: Karim." }
      },
      {
        id: "factuur", needs: ["facturen"], weight: 2,
        text: "Betaalt altijd, gemiddeld na 31 dagen. Er staat niets open.",
        original: { title: "Laatste drie facturen", body: "€ 2.450, betaald na 29 dagen. € 980, betaald na 33 dagen. € 3.120, betaald na 31 dagen." }
      },
      {
        id: "agenda", needs: ["agenda"], weight: 3,
        text: "Donderdag om 11 uur is een monteur in het hotel voor onderhoud.",
        opening: "Goedemorgen, donderdag om 11 uur komen we langs voor het onderhoud. Past dat nog?",
        original: { title: "Afspraak van de monteur", body: "Donderdag 11.00, jaarlijks onderhoud Hotel Waterland, circa 2 uur." }
      },
      {
        id: "crm", needs: ["crm"], weight: 1,
        text: "Contactpersoon volgens het CRM: Karim.",
        original: { title: "Klantkaart", body: "Hotel Waterland, zakelijk. Contactpersoon: Karim, technische dienst. Klant sinds 2020." }
      },
      {
        id: "mail-offerte", needs: ["mail", "offertes"], weight: 9,
        text: "De offerte ligt bij iemand die er niet meer werkt. Lotte heeft hem waarschijnlijk nooit gezien.",
        opening: "Hoi Lotte, we hebben Karim een offerte voor de noodverlichting gestuurd. Heb jij die gezien?"
      },
      {
        id: "crm-mail", needs: ["crm", "mail"], weight: 6,
        text: "Je CRM is verouderd: maak Lotte de contactpersoon."
      },
      {
        id: "agenda-offerte", needs: ["agenda", "offertes"], weight: 7,
        text: "Donderdag ben je er toch. Loop dan samen de noodverlichting langs.",
        opening: "Goedemorgen, we zijn donderdag om 11 uur in het hotel. Zullen we dan meteen de offerte voor de noodverlichting doorlopen?"
      }
    ]
  }
];

export function buildDossier(customer: Customer, active: readonly SourceId[]): Dossier {
  const known = customer.facts.filter((fact) => fact.needs.every((id) => active.includes(id))).sort((a, b) => b.weight - a.weight);
  return {
    lead: known.find((fact) => fact.opening) ?? null,
    links: known.filter((fact) => fact.needs.length > 1),
    facts: known.filter((fact) => fact.needs.length === 1),
    missing: sourceIds.filter((id) => !active.includes(id))
  };
}

export function dossierToText(customer: Customer, dossier: Dossier): string {
  const block = (title: string, facts: Fact[]) => (facts.length ? [title, ...facts.map((fact) => `- ${fact.text}`), ""] : []);
  return [
    `${customer.name} (${customer.contact})`,
    "",
    ...(dossier.lead?.opening ? ["Begin zo:", `“${dossier.lead.opening}”`, ""] : []),
    ...block("Let op:", dossier.links),
    ...block("Wat je moet weten:", dossier.facts)
  ].join("\n").trim();
}
