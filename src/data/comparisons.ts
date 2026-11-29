export interface ComparisonCriterion {
  title: { de: string; en: string };
  shamsConsult: {
    text: { de: string; en: string };
    highlight: boolean;
  };
  competitorModel: {
    text: { de: string; en: string };
    highlight: boolean;
  };
  explanation: { de: string; en: string };
}

export interface ComparisonTopic {
  id: string;
  slug: string;
  badge: { de: string; en: string };
  title: { de: string; en: string };
  subtitle: { de: string; en: string };
  quickAnswer: { de: string; en: string };
  metaTitle: { de: string; en: string };
  metaDescription: { de: string; en: string };
  shamsLabel: { de: string; en: string };
  competitorLabel: { de: string; en: string };
  summary: { de: string; en: string };
  criteria: ComparisonCriterion[];
  takeaways: Array<{ de: string; en: string }>;
  faqs: Array<{
    question: { de: string; en: string };
    answer: { de: string; en: string };
  }>;
}

export const comparisonTopics: ComparisonTopic[] = [
  {
    id: "boutique-vs-grossbuero",
    slug: "boutique-vs-grossbuero",
    badge: {
      de: "Bürostruktur im Vergleich",
      en: "Studio Structure Comparison",
    },
    title: {
      de: "Boutique-Architekturbüro vs. Großbüro: Wer plant Ihr Projekt besser?",
      en: "Boutique Architecture Studio vs. Corporate Firm: Who Best Delivers Your Vision?",
    },
    subtitle: {
      de: "Persönliche Inhaberführung und agile Bauamtsabstimmung versus mehrstufige Konzernstrukturen. Ein ehrlicher Entscheidungskompass für anspruchsvolle Bauherren in Frankfurt und Rhein-Main.",
      en: "Personal founder stewardship and agile municipal approvals versus multi-tier corporate hierarchies. An honest decision guide for discerning building owners in Frankfurt & Rhein-Main.",
    },
    quickAnswer: {
      de: "Für private Bauherren, Investoren und Mittelstandsprojekte in Frankfurt und Rhein-Main bietet ein inhabergeführtes Boutique-Architekturbüro wie Shams Consult (AKH #21886) das bessere Preis-Leistungs-Verhältnis: Beide rechnen regulär nach HOAI ab, doch beim Boutique-Büro steuert der Inhaber Entwurf, Bauantrag (§ 65 HBO) und Bauleitung (LPH 1–9) persönlich ohne Konzern-Overhead.",
      en: "For private owners, investors, and mid-scale developments in Frankfurt & Rhine-Main, a principal-led boutique studio like Shams Consult (AKH #21886) delivers superior value: both follow statutory HOAI fees, yet a boutique practice provides direct principal leadership across design, HBO permitting, and site supervision (Phases 1–9) without corporate overhead.",
    },
    metaTitle: {
      de: "Boutique-Architekturbüro vs. Großbüro: Der Vergleich | Shams Consult",
      en: "Boutique Studio vs. Corporate Architecture Firm: The Comparison | Shams Consult",
    },
    metaDescription: {
      de: "Boutique-Architekturbüro oder Großbüro? Vergleichen Sie persönliche Inhaberführung, Agilität bei Bauanträgen, Honorare und HOAI-Vollservice in Frankfurt & Hessen.",
      en: "Boutique architectural studio or corporate planning firm? Compare founder-led dedication, permit approval speed, fee structures, and full-service HOAI delivery.",
    },
    shamsLabel: {
      de: "Shams Consult (Boutique-Büro)",
      en: "Shams Consult (Boutique Studio)",
    },
    competitorLabel: {
      de: "Großes Planungsbüro (Konzern / Großbüro)",
      en: "Large Corporate Planning Firm",
    },
    summary: {
      de: "Bei Shams Consult betreut Dipl.-Ing. Majeed Shams Ihr Vorhaben persönlich als Chefaufgabe. Keine Delegation an unerfahrene Praktikanten, keine bürokratischen Reibungsverluste – dafür direkte Haftung, 17+ Jahre gewachsene hessische Behördenkontakte und absolute Kostendisziplin.",
      en: "At Shams Consult, Dipl.-Ing. Majeed Shams leads your project personally as a priority. No delegation to inexperienced trainees, no bureaucratic delays—just direct accountability, 17+ years of established municipal relationships, and rigorous cost discipline.",
    },
    criteria: [
      {
        title: {
          de: "Projektleitung & Ansprechpartner",
          en: "Project Leadership & Contact",
        },
        shamsConsult: {
          text: {
            de: "Direkte, kontinuierliche Führung durch Inhaber Dipl.-Ing. Majeed Shams (AKH #21886) über alle Leistungsphasen hinweg.",
            en: "Direct, continuous leadership by founder Dipl.-Ing. Majeed Shams (AKH #21886) across all project phases.",
          },
          highlight: true,
        },
        competitorModel: {
          text: {
            de: "Präsentation durch Büropartner; die operative Bearbeitung wird häufig an wechselnde Junior-Architekten oder Werkstudenten übergeben.",
            en: "Initial pitch by studio partners; actual execution is frequently delegated to rotating junior architects or interns.",
          },
          highlight: false,
        },
        explanation: {
          de: "Bei komplexen Bauvorhaben entscheidet Erfahrung im Detail. Direkte Inhaberbetreuung verhindert Informationsverluste zwischen Entwurf und Baustelle.",
          en: "In complex developments, nuanced experience matters. Direct founder involvement eliminates communication friction between concept and construction.",
        },
      },
      {
        title: {
          de: "Entscheidungswege & Bauamt-Reaktionszeiten",
          en: "Decision Speed & Municipal Responsiveness",
        },
        shamsConsult: {
          text: {
            de: "Flache Hierarchien, sofortige Klärung von Rückfragen der Bauaufsichtsbehörden (HBO, § 34 BauGB) innerhalb von 24–48 Stunden.",
            en: "Flat hierarchies with immediate resolution of municipal building authority inquiries (HBO, § 34 BauGB) within 24–48 hours.",
          },
          highlight: true,
        },
        competitorModel: {
          text: {
            de: "Mehrstufige interne Freigabeschleifen und Abteilungsabstimmungen verlangsamen Baugenehmigungsverfahren.",
            en: "Multi-tiered internal review layers and department sign-offs often slow down municipal permit issuance.",
          },
          highlight: false,
        },
        explanation: {
          de: "Bauzinsen und Baukosten steigen mit jedem Monat Verzögerung. Schnelle behördliche Klärung spart bares Geld.",
          en: "Financing rates and construction inflation mount with every month of delay. Rapid municipal clearance delivers tangible financial savings.",
        },
      },
      {
        title: {
          de: "Kostenstruktur & Honorartransparenz",
          en: "Cost Structure & Fee Transparency",
        },
        shamsConsult: {
          text: {
            de: "Faire HOAI-Honorare ohne Umlegung repräsentativer Konzern-Overheads oder administrativer Großstrukturen.",
            en: "Fair HOAI statutory fee structuring without overhead markups to finance massive administrative hierarchies.",
          },
          highlight: true,
        },
        competitorModel: {
          text: {
            de: "Hohe Stundensätze und Nebenkostenpauschalen zur Deckung großer Büroinfrastrukturen und Managementschichten.",
            en: "High hourly billable rates and administrative overhead surcharges to maintain large office facilities.",
          },
          highlight: false,
        },
        explanation: {
          de: "Jeder Euro Ihres Honorars fließt direkt in fundierte planerische Ingenieursleistung für Ihr Gebäude.",
          en: "Every euro of your architectural fee directly finances rigorous engineering and dedicated design precision for your building.",
        },
      },
      {
        title: {
          de: "Regionale Behördenkenntnis (Hessen)",
          en: "Regional Authority Expertise (Hesse)",
        },
        shamsConsult: {
          text: {
            de: "Spezifische Verhandlungssicherheit mit den Bauaufsichtsämtern in Frankfurt, Taunus, Offenbach und Darmstadt.",
            en: "Tailored negotiation familiarity with municipal building authorities across Frankfurt, Taunus, Offenbach, and Darmstadt.",
          },
          highlight: true,
        },
        competitorModel: {
          text: {
            de: "Oft überregionale Standardprozesse mit weniger Fingerspitzengefühl für lokale hessische Satzungen und Denkmalschutzämter.",
            en: "Often generalized national workflows with less granular intuition for local Hessian municipal bylaws and heritage agencies.",
          },
          highlight: false,
        },
        explanation: {
          de: "Hessisches Baurecht (HBO) erfordert detailliertes Verständnis lokaler Auslegungspraxis zur rechtssicheren Genehmigung.",
          en: "Hesse building regulations (HBO) require deep understanding of regional interpretation standards for bulletproof approvals.",
        },
      },
    ],
    takeaways: [
      {
        de: "Kein Weiterreichen an Junior-Kräfte: Ihr Bauvorhaben bleibt in den Händen von Dipl.-Ing. Majeed Shams.",
        en: "Zero delegation to junior staff: Your development remains under the direct stewardship of Dipl.-Ing. Majeed Shams.",
      },
      {
        de: "Schnellere Baugenehmigungen durch direkte persönliche Behördenabstimmung in Hessen.",
        en: "Faster building permits through direct, personal authority dialogue across Hesse.",
      },
      {
        de: "Volle HOAI-Leistungsphasen 1–9 aus einer Hand ohne kostspieligen Corporate-Overhead.",
        en: "Full HOAI Phases 1–9 from a single accountable source without expensive corporate overhead.",
      },
    ],
    faqs: [
      {
        question: {
          de: "Was kostet ein Architekt nach HOAI in Frankfurt — ist ein Boutique-Büro teurer als ein Großbüro?",
          en: "What does an architect cost under HOAI in Frankfurt—is a boutique studio more expensive than a large firm?",
        },
        answer: {
          de: "Nein. Beide rechnen nach der Honorarordnung für Architekten und Ingenieure (HOAI) auf Basis der anrechenbaren Baukosten nach DIN 276 und Honorarzone (meist Zone III–IV) ab. Ein Boutique-Büro vermeidet jedoch teure Konzern-Overheads und Management-Zuschläge, sodass Ihr Honorar direkt in leitende Planungsqualität fließt.",
          en: "No. Both charge according to the statutory HOAI fee schedule based on DIN 276 eligible construction costs and complexity zone (typically Zone III–IV). A boutique studio avoids corporate overheads and multi-layer management markups, channeling your entire fee directly into senior engineering.",
        },
      },
      {
        question: {
          de: "Wie lange dauert ein Bauantrag in Hessen (HBO) beim Boutique-Büro im Vergleich?",
          en: "How long does a building permit take in Hesse (HBO) with a boutique studio?",
        },
        answer: {
          de: "Im vereinfachten Genehmigungsverfahren nach § 65 HBO beträgt die behördliche Bearbeitungszeit in Frankfurt und Hessen meist 3 bis 5 Monate. Durch flache Hierarchien beantwortet Dipl.-Ing. Majeed Shams Rückfragen der Bauaufsicht innerhalb von 24–48 Stunden direkt statt über interne Abstimmungsschleifen.",
          en: "Under Hesse's simplified permitting procedure (§ 65 HBO), municipal review in Frankfurt and surrounding districts typically takes 3 to 5 months. With flat hierarchies, Dipl.-Ing. Majeed Shams resolves authority inquiries directly within 24–48 hours rather than losing weeks in internal corporate sign-off chains.",
        },
      },
      {
        question: {
          de: "Wer betreut mein Bauvorhaben bei Shams Consult im Alltag?",
          en: "Who manages my project day-to-day at Shams Consult?",
        },
        answer: {
          de: "Inhaber Dipl.-Ing. Majeed Shams (AKH Hessen Nr. 21886) führt Ihr Vorhaben persönlich durch Entwurf, Bauantrag und Baustellenabstimmung (LPH 1–9) — ohne Weitergabe an wechselnde Junior-Kräfte.",
          en: "Founder Dipl.-Ing. Majeed Shams (AKH Hesse No. 21886) leads your project personally across design, permitting, and site coordination (Phases 1–9)—with zero delegation to rotating junior staff.",
        },
      },
      {
        question: {
          de: "Kann ein Boutique-Architekturbüro auch QNG-Zertifizierung und Projekte bis 13,5 Mio. € abwickeln?",
          en: "Can a boutique architecture firm handle QNG certification and complex projects up to €13.5M?",
        },
        answer: {
          de: "Ja. Mit unserem eingespielten Netzwerk aus 16 Architekten und Fachplanern steuern wir komplexe Wohn- und Gewerbebauten bis 13,5 Mio. € Projektvolumen inklusive Ökobilanzierung (LCA), QNG-Siegel und KfW-Förderung (Programme 297/298 mit bis zu 150.000 € je Wohneinheit).",
          en: "Yes. Supported by our integrated network of 16 architects and specialist engineers, we deliver residential and commercial developments up to €13.5M including LCA lifecycle analysis, federal QNG certification, and KfW 297/298 subsidies (up to €150,000 per residential unit).",
        },
      },
    ],
  },
  {
    id: "architekt-vs-bautraeger",
    slug: "architekt-oder-bautraeger",
    badge: {
      de: "Vertragsmodell im Vergleich",
      en: "Procurement Model Comparison",
    },
    title: {
      de: "Freier Architekt vs. Bauträger & Generalübernehmer: Die richtige Wahl für Bauherren",
      en: "Independent Architect vs. Turnkey Developer / General Contractor: The Right Choice",
    },
    subtitle: {
      de: "Unabhängige treuhänderische Vertretung versus gewinnorientierter Bauträgervertrag. Wo liegen die echten Risiken bei Festpreis, Baumängeln und Nachträgen?",
      en: "Independent fiduciary advocacy versus profit-driven turnkey development contracts. Where the real risks lie regarding fixed pricing, defects, and change orders.",
    },
    quickAnswer: {
      de: "Ein freier Architekt (AKH #21886) handelt als gesetzlicher Treuhänder ausschließlich im Interesse des Bauherrn, während ein Bauträger oder Generalübernehmer am Festpreis-Spread verdient. Mit Einzelvergabe nach VOB und Kostenkontrolle nach DIN 276 vermeiden Bauherren in Hessen verdeckte Margen, Nachtragsfallen und Qualitätsabstriche auf der Baustelle.",
      en: "An independent architect (AKH #21886) acts by law as your sole fiduciary trustee, whereas a turnkey developer or general contractor profits from the lump-sum margin spread. With open-book VOB trade tendering and DIN 276 cost audits, owners in Hesse avoid hidden markups, change-order traps, and site quality shortcuts.",
    },
    metaTitle: {
      de: "Freier Architekt oder Bauträger? Vor- und Nachteile im Vergleich | Shams Consult",
      en: "Independent Architect or Turnkey Builder? Pros & Cons Compared | Shams Consult",
    },
    metaDescription: {
      de: "Architekt oder Bauträger / GU? Vergleichen Sie Unabhängigkeit, DIN 276 Kostentransparenz, VOB-Bauleitung und individuelle Entwurfsfreiheit in Hessen.",
      en: "Architect or turnkey contractor? Compare fiduciary independence, DIN 276 cost transparency, on-site supervision, and customized architectural freedom in Hesse.",
    },
    shamsLabel: {
      de: "Freier Architekt (Shams Consult)",
      en: "Independent Architect (Shams Consult)",
    },
    competitorLabel: {
      de: "Bauträger / Generalübernehmer (GU)",
      en: "Turnkey Developer / General Contractor (GU)",
    },
    summary: {
      de: "Ein Freier Architekt ist gesetzlich der alleinige Treuhänder des Bauherrn. Ein Bauträger hingegen verdient an der Differenz zwischen Verkaufspreis und den tatsächlichen Baukosten – ein systemimmanenter Interessenkonflikt bei Materialqualität, Bauüberwachung und Nachträgen.",
      en: "An independent architect is legally mandated as the sole fiduciary representative of the building owner. A turnkey contractor, by contrast, profits from the spread between contract price and actual construction cost—an inherent conflict of interest regarding materials, oversight, and change orders.",
    },
    criteria: [
      {
        title: {
          de: "Interessenvertretung & Treuhandfunktion",
          en: "Fiduciary Advocacy & Representation",
        },
        shamsConsult: {
          text: {
            de: "100% treuhänderischer Sachwalter des Bauherrn. Gesetzlich nach AKH-Berufsordnung verpflichtet, ausschließlich die Interessen des Auftraggebers zu vertreten.",
            en: "100% fiduciary trustee of the owner. Legally bound by architectural chamber ethics to represent solely the client's financial and quality interests.",
          },
          highlight: true,
        },
        competitorModel: {
          text: {
            de: "Verkäufer und Auftragnehmer in Personalunion. Profit entsteht durch minimale Einkaufskosten und Einsparungen bei der Bauausführung.",
            en: "Seller and contractor combined. Operating profit is maximized by cutting sub-contractor procurement costs and construction expenses.",
          },
          highlight: false,
        },
        explanation: {
          de: "Wer kontrolliert den Bauleiter, wenn dieser beim selben Unternehmen angestellt ist, das den Gewinn maximieren will?",
          en: "Who holds the site manager accountable if they are employed by the very contractor aiming to minimize construction expenses?",
        },
      },
      {
        title: {
          de: "Kostentransparenz nach DIN 276",
          en: "DIN 276 Cost Transparency & Audits",
        },
        shamsConsult: {
          text: {
            de: "Offene Vergabe aller Gewerke per Einzelvergabe. Der Bauherr sieht jedes Handwerkerangebot, jede Rechnung und profitiert 1:1 von Nachlässen.",
            en: "Full open-book trade procurement. The client audits every trade bid, invoices, and benefits 100% directly from contractor discounts.",
          },
          highlight: true,
        },
        competitorModel: {
          text: {
            de: "Pauschaler Festpreis mit intransparenten Gewinnaufschlägen. Sonderwünsche und nachträgliche Anpassungen werden extrem teuer bepreist.",
            en: "Fixed lump-sum price with concealed profit margins. Custom adjustments and change orders are billed at steep premiums.",
          },
          highlight: false,
        },
        explanation: {
          de: "Die vermeintliche Sicherheit des 'Festpreises' erweist sich bei Planänderungen oft als kostspielige Kostenfalle.",
          en: "The perceived security of a 'fixed price' frequently turns into an expensive trap whenever design revisions or site surprises occur.",
        },
      },
      {
        title: {
          de: "Qualitätskontrolle vor Ort (LPH 8 Bauleitung)",
          en: "On-Site Quality Control (Phase 8 Supervision)",
        },
        shamsConsult: {
          text: {
            de: "Strenge, unbestechliche Bauüberwachung nach DIN & VOB. Mängel werden sofort gerügt und Zahlungsfreigaben erst nach Mängelbeseitigung erteilt.",
            en: "Rigorous, uncompromising site supervision under DIN & VOB. Defects are penalized immediately and contractor payments withheld until resolved.",
          },
          highlight: true,
        },
        competitorModel: {
          text: {
            de: "Eigene Bauleiter kontrollieren eigene Handwerker. Mängel werden intern oft bagatellisiert oder vor der Abnahme kaschiert.",
            en: "In-house site supervisors audit internal subcontractors. Defects are frequently downplayed or cosmetically concealed before handover.",
          },
          highlight: false,
        },
        explanation: {
          de: "Nur ein unabhängiger Architekt stellt sicher, dass Dämmung, Abdichtung und Schallschutz exakt nach den anerkannten Regeln der Technik ausgeführt werden.",
          en: "Only an independent architect guarantees that thermal insulation, waterproofing, and acoustic engineering strictly conform to recognized technical standards.",
        },
      },
      {
        title: {
          de: "Entwurfsfreiheit & Grundstücksausnutzung",
          en: "Design Freedom & Site Yield Optimization",
        },
        shamsConsult: {
          text: {
            de: "Einzigartige Architektur, die das Grundstück baurechtlich (§ 34 BauGB / B-Plan) optimal ausnutzt und maximalen Immobilienwert stiftet.",
            en: "Custom bespoke architecture maximizing site yield under planning law (§ 34 BauGB / B-Plan) to generate enduring real estate asset value.",
          },
          highlight: true,
        },
        competitorModel: {
          text: {
            de: "Standardisierte Raster und Typenhäuser aus dem Baukasten. Grundrisse sind starr; Anpassungen an schwierige Hanglagen oder Zuschnitte begrenzt.",
            en: "Standardized templates and modular catalogue designs. Floor plans are rigid; adaptability to challenging terrain or zoning constraints is limited.",
          },
          highlight: false,
        },
        explanation: {
          de: "Ein maßgeschneidertes Architektenhaus erzielt langfristig signifikant höhere Wiederverkaufswerte als ein standardisiertes Bauträgerhaus.",
          en: "A customized architect-designed property achieves substantially higher long-term resale equity than a mass-market turnkey building.",
        },
      },
    ],
    takeaways: [
      {
        de: "100% treuhänderische Unabhängigkeit: Shams Consult schützt ausschließlich Ihr Budget und Ihre Bauqualität.",
        en: "100% fiduciary independence: Shams Consult protects solely your capital and structural quality.",
      },
      {
        de: "Volle Einsicht in alle Handwerkerpreise nach DIN 276 statt intransparenter Festpreisaufschläge.",
        en: "Transparent open-book accounting under DIN 276 instead of opaque turnkey contractor markups.",
      },
      {
        de: "Unbestechliche Bauüberwachung nach VOB verhindert verdeckte Baumängel vor der Abnahme.",
        en: "Uncompromising on-site supervision under VOB prevents hidden construction defects before final sign-off.",
      },
    ],
    faqs: [
      {
        question: {
          de: "Wann lohnt sich ein freier Architekt gegenüber einem Bauträger?",
          en: "When is an independent architect better than a turnkey developer?",
        },
        answer: {
          de: "Immer dann, wenn Sie volle Kostentransparenz nach DIN 276, individuellen Grundriss, eigenen Grundstückserhalt und unabhängige Qualitätskontrolle statt pauschaler Bauträger-Margen wünschen.",
          en: "Whenever you want DIN 276 open-book cost control, bespoke floor plans, land ownership retention, and independent quality inspection instead of bundled developer markups.",
        },
      },
      {
        question: {
          de: "Ist ein Bauträger-Festpreis wirklich günstiger als Bauen mit Architekt nach HOAI und DIN 276?",
          en: "Is a developer fixed-price contract actually cheaper than building with an architect under HOAI and DIN 276?",
        },
        answer: {
          de: "In der Regel nicht. Bauträger kalkulieren 15–25 % Gewinn- und Risikoaufschlag in den Festpreis ein und berechnen Sonderwünsche oder Baugrundänderungen als teure Nachträge. Durch Einzelvergabe nach VOB/C (LPH 6–7) sparen Bauherren häufig 10–20 % der reinen Baukosten bei voller Einsicht in jedes Handwerkerangebot.",
          en: "Usually not. Turnkey developers embed 15–25% profit and contingency markups into fixed prices and charge steep premiums for change orders. Open-book VOB/C trade tendering (HOAI Phases 6–7) routinely saves 10–20% on construction costs while letting you audit every subcontractor bid.",
        },
      },
      {
        question: {
          de: "Welche Vorteile hat der freie Architekt bei QNG-Siegel und KfW-Förderung (297/298)?",
          en: "What advantages does an independent architect offer for QNG certification and KfW subsidies (297/298)?",
        },
        answer: {
          de: "Während Bauträger oft starre Standardpakete verkaufen, optimiert der freie Architekt Gebäudehülle, Ökobilanz (LCA) und Haustechnik gezielt für das Qualitätssiegel Nachhaltiges Gebäude (QNG) — und erschließt damit zinsgünstige KfW-Kredite (297/298) bis 150.000 € pro Wohneinheit.",
          en: "Whereas developers sell rigid catalogue packages, an independent architect tailors envelope geometry, lifecycle assessment (LCA), and MEP systems specifically for the federal QNG seal—unlocking subsidized KfW 297/298 loans of up to €150,000 per unit.",
        },
      },
      {
        question: {
          de: "Wie schützt mich die unabhängige Bauleitung (HOAI LPH 8) vor Baumängeln und Nachträgen?",
          en: "How does independent Phase 8 site supervision protect me against construction defects and change orders?",
        },
        answer: {
          de: "Bei Shams Consult prüft kein unternehmenseigener Bauleiter die eigenen Subunternehmer. Wir führen unabhängige Abnahmen nach DIN und VOB/B durch, rügen Mängel sofort schriftlich und geben Handwerkerrechnungen erst nach mangelfreier Ausführung frei.",
          en: "At Shams Consult, there is zero self-inspection conflict. We conduct independent site inspections under DIN and VOB/B, issue formal defect notices immediately, and only authorize contractor payments once deficiencies are fully remediated.",
        },
      },
    ],
  },
  {
    id: "vollarchitektur-vs-reiner-entwurf",
    slug: "vollarchitektur-vs-entwurf",
    badge: {
      de: "Leistungsumfang im Vergleich",
      en: "Scope of Services Comparison",
    },
    title: {
      de: "HOAI Vollarchitektur (LPH 1–9) vs. Reines Entwurfsbüro: Warum Bauleitung unverzichtbar ist",
      en: "Full HOAI Phases 1–9 vs. Pure Conceptual Studio: Why Site Supervision is Vital",
    },
    subtitle: {
      de: "Hübsche 3D-Visualisierungen nützen nichts, wenn Ausführung und Bauleitung scheitern. Warum durchgehende Verantwortung vom Entwurf bis zur Schlüsselübergabe Risiken minimiert.",
      en: "Beautiful 3D renderings are meaningless if technical execution and site management fail. Why end-to-end accountability from concept to keys minimizes risk.",
    },
    quickAnswer: {
      de: "Eine reine Entwurfs- und Genehmigungsplanung (HOAI LPH 1–4) lässt Bauherren bei Werkplanung (LPH 5), Ausschreibung (LPH 6–7) und Bauüberwachung (LPH 8) allein. Vollarchitektur nach HOAI LPH 1–9 aus einer Hand verhindert Ausführungsfehler an Wärmebrücken und Abdichtungen sowie 10–20 % unnötige Nachtragskosten.",
      en: "Concept and permit-only planning (HOAI Phases 1–4) leaves owners unsupported during working drawings (Phase 5), tendering (Phases 6–7), and site supervision (Phase 8). End-to-end HOAI Phases 1–9 from one accountable architect prevents detailing defects and saves 10–20% in avoidable change orders.",
    },
    metaTitle: {
      de: "HOAI Vollarchitektur vs. Reines Entwurfsbüro | Shams Consult",
      en: "Full HOAI Phases 1–9 vs. Pure Design Studios | Shams Consult",
    },
    metaDescription: {
      de: "Vollarchitektur LPH 1–9 oder reines Entwurfsbüro? Erfahren Sie, warum Ausführungsplanung und Bauleitung (LPH 8) entscheidend für Kostensicherheit sind.",
      en: "Full HOAI service phases 1–9 or pure concept design? Discover why technical detailing and on-site supervision (Phase 8) are critical for cost certainty.",
    },
    shamsLabel: {
      de: "Shams Consult (Vollarchitektur LPH 1–9)",
      en: "Shams Consult (Full Service HOAI 1–9)",
    },
    competitorLabel: {
      de: "Reines Entwurfs- / Zeichenbüro (LPH 1–4)",
      en: "Pure Concept / Drafting Studio (Phases 1–4)",
    },
    summary: {
      de: "Viele Designbüros liefern nur Entwurfsskizzen und Bauanträge ab und überlassen die Baustelle dem Schicksal. Shams Consult übernimmt die ungeteilte Gesamtverantwortung von den ersten Grundlagen bis zur Objektbetreuung nach Fertigstellung.",
      en: "Many styling studios merely deliver visual renderings and permit applications, leaving construction execution to chance. Shams Consult assumes undivided overall accountability from initial feasibility through post-completion warranty supervision.",
    },
    criteria: [
      {
        title: {
          de: "Durchgehende Verantwortung",
          en: "Continuous End-to-End Accountability",
        },
        shamsConsult: {
          text: {
            de: "Ein einziger, voll haftpflichtversicherter Vertragspartner für alle 9 HOAI-Leistungsphasen von Entwurf über Statikkoordination bis zur Abnahme.",
            en: "A single, fully insured professional partner across all 9 HOAI phases from initial sketches through structural coordination to final handover.",
          },
          highlight: true,
        },
        competitorModel: {
          text: {
            de: "Vertrag endet nach Phase 3 (Entwurf) oder 4 (Genehmigung). Der Bauherr muss Ausführungsplanung und Bauleitung mühsam neu ausschreiben.",
            en: "Contract terminates after Phase 3 (design) or 4 (permit). The client must source, onboard, and manage separate execution engineers.",
          },
          highlight: false,
        },
        explanation: {
          de: "Geteilte Verantwortung führt auf der Baustelle zu gegenseitigen Schuldzuweisungen zwischen Entwerfer und Bauleiter.",
          en: "Fragmented accountability inevitably triggers finger-pointing between concept designers and third-party site managers.",
        },
      },
      {
        title: {
          de: "Ausführungsplanung im Maßstab 1:50 bis 1:1",
          en: "Technical Detailing & Working Drawings (1:50 to 1:1)",
        },
        shamsConsult: {
          text: {
            de: "Präzise Werk- und Detailplanung aller konstruktiven Anschlüsse (Wärmebrücken, Abdichtungen, Fassadenschnitte) vor Baubeginn.",
            en: "Precise working drawings and structural junction details (thermal bridges, waterproofing, façade sections) prior to ground-breaking.",
          },
          highlight: true,
        },
        competitorModel: {
          text: {
            de: "Nur grobe Genehmigungspläne (1:100). Handwerker müssen Details auf der Baustelle eigenmächtig 'improvisieren'.",
            en: "Only coarse permit plans (1:100). Contractors are forced to improvise critical technical junctions unguided on site.",
          },
          highlight: false,
        },
        explanation: {
          de: "Fehlende Detailplanung ist die Hauptursache für Bauschäden, Feuchtigkeitseintritt und teure Bauzeitverzögerungen.",
          en: "Missing technical details represent the single leading cause of structural defects, water ingress, and expensive site stoppages.",
        },
      },
      {
        title: {
          de: "Ausschreibung & Vergabeverhandlung (LPH 6 & 7)",
          en: "Tendering & Trade Procurement (Phases 6 & 7)",
        },
        shamsConsult: {
          text: {
            de: "Detaillierte Leistungsverzeichnisse mit exakten Massenermittlungen nach VOB/C. Echter Preiswettbewerb senkt Baukosten um 10–20%.",
            en: "Exhaustive bills of quantities (BoQ) with precise quantity take-offs under VOB/C. Competitive bidding reduces costs by 10–20%.",
          },
          highlight: true,
        },
        competitorModel: {
          text: {
            de: "Keine Ausschreibungskompetenz. Der Bauherr muss Handwerker selbst anfragen und kann Angebote technisch nicht vergleichen.",
            en: "Zero procurement capability. The building owner must independently solicit quotes with no ability to benchmark technical specifications.",
          },
          highlight: false,
        },
        explanation: {
          de: "Ohne professionelle Leistungsverzeichnisse stellen Handwerker während des Baus unkontrollierbare Nachtragsrechnungen.",
          en: "Without professional bills of quantities, contractors submit unpredictable, costly change orders throughout construction.",
        },
      },
    ],
    takeaways: [
      {
        de: "Keine Schnittstellenverluste: Die architektonische Vision wird auf der Baustelle 1:1 präzise umgesetzt.",
        en: "Zero interface friction: The architectural vision is translated into built reality with millimeter precision.",
      },
      {
        de: "Ausschreibungen nach VOB schützen Sie vor unberechtigten Handwerker-Nachträgen.",
        en: "VOB-compliant tendering protects your budget from unjustified contractor change orders.",
      },
      {
        de: "Ein durchgehender Ansprechpartner mit voller rechtlicher Haftung bis zur endgültigen Verjährung.",
        en: "One continuous trusted partner with full statutory liability through final warranty expiration.",
      },
    ],
    faqs: [
      {
        question: {
          de: "Warum reicht ein reiner Bauantrag (LPH 1–4) bei anspruchsvollen Projekten oft nicht aus?",
          en: "Why is permit-only planning (HOAI Phases 1–4) often risky for complex builds?",
        },
        answer: {
          de: "Ohne Ausführungsplanung (LPH 5) und Objektüberwachung (LPH 8) fehlen Detailanschlüsse 1:5 bis 1:1 — Handwerker improvisieren auf der Baustelle, was häufig zu Bauschäden und Nachträgen führt.",
          en: "Without Phase 5 working drawings and Phase 8 site supervision, contractors lack 1:5 to 1:1 junction details and improvise on site, causing costly defects and change orders.",
        },
      },
      {
        question: {
          de: "Wie verteilen sich die HOAI-Kosten zwischen Entwurf/Bauantrag (LPH 1–4) und Ausführung/Bauleitung (LPH 5–9)?",
          en: "How are HOAI fees split between design/permitting (Phases 1–4) and execution/supervision (Phases 5–9)?",
        },
        answer: {
          de: "Nach der gesetzlichen Gewichtung der HOAI (§ 34) entfallen rund 27 % des Grundhonorars auf die Phasen 1–4 und rund 73 % auf Werkplanung, Ausschreibung und Bauüberwachung (LPH 5–9). Genau in den Phasen 6–8 amortisiert sich das Honorar meist durch VOB-Preiswettbewerb (10–20 % Ersparnis) und Mängelvermeidung.",
          en: "Under statutory HOAI § 34 weighting, roughly 27% of the base fee covers Phases 1–4 while 73% covers working drawings, VOB tendering, and site supervision (Phases 5–9). Phases 6–8 typically pay for themselves through 10–20% competitive tender savings and avoided defects.",
        },
      },
      {
        question: {
          de: "Wie lange dauert die Umsetzung von der Baugenehmigung (LPH 4) bis zur Fertigstellung (LPH 8–9)?",
          en: "How long does execution take from permit approval (Phase 4) to handover (Phases 8–9)?",
        },
        answer: {
          de: "Nach der Baugenehmigung nach § 65 HBO benötigen Ausführungsplanung (LPH 5) und VOB-Ausschreibung/Vergabe (LPH 6–7) je nach Projektgröße etwa 2 bis 4 Monate. Anschließend begleitet unsere Bauleitung (LPH 8) den gesamten Rohbau und Ausbau lückenlos bis zur formalen Abnahme.",
          en: "Following § 65 HBO permit approval, working drawings (Phase 5) and VOB tendering/award (Phases 6–7) typically take 2 to 4 months depending on project scale. Phase 8 site supervision then runs continuously from groundbreaking through formal handover.",
        },
      },
      {
        question: {
          de: "Warum ist Vollarchitektur (LPH 1–9) für QNG-Zertifizierung und KfW-Abnahme entscheidend?",
          en: "Why is full-service HOAI (Phases 1–9) critical for QNG certification and KfW sign-off?",
        },
        answer: {
          de: "Förderprogramme wie KfW 297/298 und das QNG-Siegel verlangen den lückenlosen Nachweis der gebauten Qualität — von wärmebrückenfreien Detailzeichnungen in LPH 5 bis zur Materialdokumentation und Luftdichtheitsprüfung während LPH 8.",
          en: "Subsidy programs such as KfW 297/298 and the QNG seal require documented as-built verification—from thermal-bridge detailing in Phase 5 to certified material tracking and airtightness testing during Phase 8.",
        },
      },
    ],
  },
];
