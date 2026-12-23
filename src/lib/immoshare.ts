/** ImmoShare: Projektseite für Eigenprojekte, geplant und realisiert von Shams Consult. */

/** Ergänzt den zentralen Projektnamen in allen sichtbaren und vorlesbaren Texten. */
function defineProject<Project extends { name: string }, Text>(
  project: Project,
  createText: (name: string) => Text
) {
  return { ...project, text: createText(project.name) };
}

export const IMMOSHARE = {
  homeUrl: "https://immoshare-frankfurt.com/",
  text: {
    de: { footerLink: "Projekte in 3D: ImmoShare ↗", share: "Projekt teilen" },
    en: { footerLink: "Projects in 3D: ImmoShare ↗", share: "Share this project" },
  },
  /** Reihenfolge = Reihenfolge auf der Startseite. */
  projects: [
    defineProject(
      {
        id: "dieburger-strasse",
        /** Einzige Stelle für den Projektnamen, auch für Anfrage und Mail. */
        name: "Dieburger Straße",
        projectUrl: "https://immoshare-frankfurt.com/dieburger-strasse-70",
        embedUrl: "https://immoshare-frankfurt.com/dieburger-strasse-70?einbetten=1",
        image: "/immoshare/dieburger-strasse.webp",
        location: "S-Bahn-Station Ober-Roden, Rödermark",
        imageClass: "object-[60%_50%]",
      },
      (name) => ({
        de: {
          badge: "Aktuelles Projekt: Neubau",
          title: `${name}, Rödermark: beide Häuser in 3D`,
          description:
            "Neubau von zwei Häusern mit neun Wohnungen nahe der S-Bahn-Station Ober-Roden in Rödermark. Cortenstahl, Kletterpflanzen und Solarmodule prägen die Fassade, das Nachhaltigkeitssiegel QNG-PLUS ist geplant. Drehen Sie die Häuser, öffnen Sie die Geschosse und gehen Sie in jede Wohnung. Projektentwicklung, Planung und Bauleitung: Shams Consult. Investor: ImmoShare Frankfurt.",
          facts: [
            { value: "9", label: "Wohnungen" },
            { value: "632 m²", label: "Wohnfläche" },
            { value: "Winter 2027", label: "Fertigstellung, geplant" },
          ],
          start: "3D-Modell starten",
          privacy: "Beim Start wird das Modell von immoshare-frankfurt.com geladen.",
          frameTitle: `Interaktives 3D-Modell „${name}“, Rödermark`,
          imageAlt: `Visualisierung des Neubauprojekts „${name}“ in Rödermark mit Gestell aus Cortenstahl, Kletterpflanzen und Solarmodulen`,
          open: "Zur Projektseite ImmoShare",
          mail: "Ähnliches Projekt anfragen",
          mailSubject: `Anfrage: ähnliches Projekt wie „${name}“`,
          whatsappText: `Guten Tag Herr Shams, ich möchte ein ähnliches Projekt wie „${name}“ in Rödermark entwickeln.`,
          note: "Planungsstand, Änderungen vorbehalten. Bild: Montage.",
        },
        en: {
          badge: "Current project: new build",
          title: `${name}, Rödermark: both buildings in 3D`,
          description:
            "Two new buildings with nine apartments near Ober-Roden S-Bahn station in Rödermark. Weathering steel, climbing plants and solar panels shape the façade, and the QNG-PLUS sustainability label is planned. Rotate the buildings, open their floors and step into every apartment. Project development, design and site management: Shams Consult. Investor: ImmoShare Frankfurt.",
          facts: [
            { value: "9", label: "Apartments" },
            { value: "632 m²", label: "Living space" },
            { value: "Winter 2027", label: "Planned completion" },
          ],
          start: "Start 3D model",
          privacy: "Starting loads the model (in German) from immoshare-frankfurt.com.",
          frameTitle: `Interactive 3D model of ${name}, Rödermark`,
          imageAlt: `Visualisation of ${name}, a new development in Rödermark with a weathering steel frame, climbing plants and solar panels`,
          open: "Visit the ImmoShare project site",
          mail: "Enquire about a similar project",
          mailSubject: `Enquiry: project similar to ${name}`,
          whatsappText: `Hello Mr Shams, I would like to develop a project similar to ${name} in Rödermark.`,
          note: "Design stage, subject to change. Image: photomontage.",
        },
      })
    ),
    defineProject(
      {
        id: "taunus-2",
        /** Einzige Stelle für den Projektnamen, auch für Anfrage und Mail. */
        name: "Taunus 2",
        projectUrl: "https://immoshare-frankfurt.com/taunusstrasse-2",
        embedUrl: "https://immoshare-frankfurt.com/taunusstrasse-2?einbetten=1",
        image: "/immoshare/taunus-2.webp",
        location: "S-Bahn-Station Ober-Roden, Rödermark",
        imageClass: "object-[62%_60%]",
      },
      (name) => ({
        de: {
          badge: "Aktuelles Projekt: Sanierung und Umbau",
          title: `${name}, Rödermark: das ganze Haus in 3D`,
          description:
            "Sanierung und Umbau eines Wohn- und Geschäftshauses mit neuem Dachgeschoss und Nebengebäude nahe der S-Bahn-Station Ober-Roden in Rödermark. Drehen Sie das Haus, öffnen Sie die Geschosse und gehen Sie in jede Wohnung. Projektentwicklung, Planung und Bauleitung: Shams Consult. Investor: ImmoShare Frankfurt.",
          facts: [
            { value: "7", label: "Wohnungen" },
            { value: "435 m²", label: "Wohnfläche" },
            { value: "Mitte 2027", label: "Fertigstellung, geplant" },
          ],
          start: "3D-Modell starten",
          privacy: "Beim Start wird das Modell von immoshare-frankfurt.com geladen.",
          frameTitle: `Interaktives 3D-Modell „${name}“, Rödermark`,
          imageAlt: `Visualisierung des Hauses ${name} in Rödermark am Abend, Blick von der Straßenecke`,
          open: "Zur Projektseite ImmoShare",
          mail: "Ähnliches Projekt anfragen",
          mailSubject: `Anfrage: ähnliches Projekt wie „${name}“`,
          whatsappText: `Guten Tag Herr Shams, ich möchte ein ähnliches Projekt wie „${name}“ in Rödermark entwickeln.`,
          note: "Planungsstand, Änderungen vorbehalten.",
        },
        en: {
          badge: "Current project: refurbishment",
          title: `${name}, Rödermark: the whole building in 3D`,
          description:
            "Refurbishment and conversion of a mixed-use building with a new attic floor and annex near Ober-Roden S-Bahn station in Rödermark. Rotate the building, open its floors and step into every apartment. Project development, design and site management: Shams Consult. Investor: ImmoShare Frankfurt.",
          facts: [
            { value: "7", label: "Apartments" },
            { value: "435 m²", label: "Living space" },
            { value: "Mid 2027", label: "Planned completion" },
          ],
          start: "Start 3D model",
          privacy: "Starting loads the model (in German) from immoshare-frankfurt.com.",
          frameTitle: `Interactive 3D model of ${name}, Rödermark`,
          imageAlt: `Evening visualisation of ${name} in Rödermark, seen from the street corner`,
          open: "Visit the ImmoShare project site",
          mail: "Enquire about a similar project",
          mailSubject: `Enquiry: project similar to ${name}`,
          whatsappText: `Hello Mr Shams, I would like to develop a project similar to ${name} in Rödermark.`,
          note: "Design stage, subject to change.",
        },
      })
    ),
  ],
} as const;
