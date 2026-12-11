// German privacy policy DRAFT. Alles in <mark>[Klammern]</mark> muss noch ergänzt oder bestätigt werden,
// und die fertige Erklärung sollte vor der Veröffentlichung von einer Rechtsexpertin oder einem Rechtsexperten geprüft werden.
// Set `draft` to false to hide the notice at the top of the page.
import { contactPanel } from "./about";

const todo = (text: string) => `<mark>[${text}]</mark>`;

export const privacy = {
  draft: true,
  updated: todo("Datum ergänzen"),
  sections: [
    {
      id: "who-we-are",
      title: "Wer wir sind",
      html: `<p>Go Camp Adventures Ltd ist ein familiengeführtes Safari-Unternehmen mit Sitz in Arusha, Tansania. Diese Erklärung beschreibt, welche personenbezogenen Daten wir über diese Website erheben und wie wir sie verwenden.</p>
<p>${todo("Ergänzen: Angaben zum eingetragenen Unternehmen sowie eine eventuelle Registrierung oder Vertretung für den Datenschutz")}</p>
<p>Sie erreichen uns unter <a href="mailto:${contactPanel.email}">${contactPanel.email}</a>.</p>`,
    },
    {
      id: "what-we-collect",
      title: "Welche Daten wir erheben",
      html: `<p><strong>Wenn Sie eine Anfrage senden.</strong> Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht. Wenn Sie sich dafür entscheiden: Ihre Reisetermine, die Anzahl der Reisenden, den Reisestil, Ihre Interessen, Ihre Telefon- oder WhatsApp-Nummer und die Sprache, in der wir antworten sollen. Wenn Sie von einer Reiseseite kommen, erfahren wir außerdem, nach welcher Reise Sie gefragt haben.</p>
<p><strong>Wenn Sie uns per E-Mail oder Telefon kontaktieren.</strong> Alles, was Sie uns schicken oder mitteilen.</p>
<p><strong>Wenn Sie sich für unseren Newsletter anmelden.</strong> Ihre E-Mail-Adresse. ${todo("Bestätigen: Welchen Newsletter-Anbieter Sie nutzen und ob Sie weitere Daten erheben")}</p>
<p><strong>Wenn Sie die Website besuchen.</strong> ${todo("Ergänzen: Was Ihr Hosting-Anbieter protokolliert, etwa IP-Adresse und Browserdaten, und für wie lange")}</p>`,
    },
    {
      id: "how-we-use-it",
      title: "Wie und warum wir sie verwenden",
      html: `<ul>
<li>Um auf Ihre Anfrage zu antworten, Ihre Reise zu planen, ein Angebot zu erstellen und Ihre Buchung zu organisieren.</li>
<li>Um unseren Newsletter zu versenden, nur wenn Sie ihn angefordert haben.</li>
<li>Um diese Website zu betreiben, abzusichern und zu verbessern.</li>
</ul>
<p>${todo("Ergänzen: Die Rechtsgrundlage für jede Verwendung. Sie hängt von den für Sie geltenden Gesetzen ab, zum Beispiel dem tansanischen Datenschutzrecht und, für Besucher aus der EU, der DSGVO. Bitte lassen Sie dies von einer Rechtsexpertin oder einem Rechtsexperten prüfen")}</p>`,
    },
    {
      id: "who-we-share-it-with",
      title: "An wen wir sie weitergeben",
      html: `<p>${todo("Bestätigen: Wir verkaufen Ihre personenbezogenen Daten nicht")}</p>
<p>Wir geben sie nur an Personen weiter, die sie benötigen, um Ihnen das zu liefern, worum Sie gebeten haben:</p>
<ul>
<li>den Dienst, der die Nachrichten unseres Kontaktformulars zustellt ${todo("nennen")}</li>
<li>unsere Anbieter für E-Mail, Newsletter und Website-Hosting ${todo("nennen")}</li>
<li>die Camps, Lodges, Guides und anderen Anbieter, die an Ihrer Reise beteiligt sind, sobald Sie sich zur Buchung entscheiden</li>
</ul>
<p>${todo("Bestätigen Sie, welche davon zutreffen, und ergänzen Sie weitere")}</p>`,
    },
    {
      id: "where-it-is-stored",
      title: "Wo Ihre Daten gespeichert werden",
      html: `<p>${todo("Ergänzen: Wo Ihre Daten gespeichert und verarbeitet werden. Go Camp Adventures hat seinen Sitz in Tansania und arbeitet mit Teammitgliedern in Deutschland zusammen, daher können Anfragen in beiden Ländern bearbeitet werden")}</p>`,
    },
    {
      id: "how-long-we-keep-it",
      title: "Wie lange wir sie aufbewahren",
      html: `<p>${todo("Ergänzen: Wie lange Sie Anfragen, Buchungsdaten und Newsletter-Daten aufbewahren")}</p>`,
    },
    {
      id: "cookies",
      title: "Cookies und ähnliche Werkzeuge",
      html: `<p>${todo("Bestätigen: Diese Website verwendet keine Werbe- oder Tracking-Cookies und derzeit keine Analysewerkzeuge. Schriften werden von unserer eigenen Website geladen, nicht von Dritten")}</p>
<p>${todo("Ergänzen: Details an dieser Stelle, falls Sie später Analyse, Karten, eingebettete Videos oder Social-Media-Widgets hinzufügen")}</p>`,
    },
    {
      id: "your-rights",
      title: "Ihre Rechte",
      html: `<p>Je nach den geltenden Gesetzen haben Sie möglicherweise das Recht, Auskunft über die zu Ihrer Person gespeicherten Daten zu verlangen, sie zu berichtigen oder zu löschen, der Verwendung zu widersprechen oder sie einzuschränken, Ihre Einwilligung zu widerrufen und sich bei einer Datenschutzbehörde zu beschweren.</p>
<p>Um eines dieser Rechte auszuüben, schreiben Sie uns an <a href="mailto:${contactPanel.email}">${contactPanel.email}</a>. ${todo("Ergänzen: Wie Sie Anfragen prüfen und wie schnell Sie antworten")}</p>`,
    },
    {
      id: "other-websites",
      title: "Links zu anderen Websites",
      html: `<p>Unsere Website verlinkt auf andere Seiten, zum Beispiel Instagram. Für deren Datenschutzpraxis sind wir nicht verantwortlich, bitte lesen Sie deren Erklärungen.</p>`,
    },
    {
      id: "changes",
      title: "Änderungen dieser Erklärung",
      html: `<p>Wir können diese Erklärung von Zeit zu Zeit aktualisieren. Das Datum oben auf der Seite zeigt, wann sie zuletzt geändert wurde.</p>`,
    },
    {
      id: "contact",
      title: "Kontakt",
      html: `<p>Fragen zu dieser Erklärung? Schreiben Sie an <a href="mailto:${contactPanel.email}">${contactPanel.email}</a>, rufen Sie <a href="tel:${contactPanel.phone}">${contactPanel.phone}</a> an oder schreiben Sie an Go Camp Adventures Ltd, ${contactPanel.location}.</p>`,
    },
  ],
};
