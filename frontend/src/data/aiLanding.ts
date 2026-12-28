import type { Locale } from "@/lib/i18n";
import type { LandingCopy } from "./landing";

export const aiLanding: Record<Locale, LandingCopy> = {
  de: {
    metaTitle: "KI-Integration und Automatisierung für deine Software",
    metaDescription:
      "KI-Integration und Automatisierung vom Freelancer: KI-Agenten und Abläufe in deiner Software, mit Freigabe vor jedem Versand. Prototyp ab 1.200 €.",
    h1: "KI-Integration und Automatisierung",
    lead: "Ich baue KI dort ein, wo deine Daten schon liegen, und automatisiere, was jeden Tag anfällt. Was sie allein darf, legen wir zusammen fest.",
    sections: [
      {
        id: "build",
        title: "Was ich für dich baue",
        kind: "rows",
        rows: [
          {
            term: "Ein Agent in deiner App",
            text: "Du schreibst, was du brauchst. Er schlägt nach, füllt aus und bereitet vor, so wie im Beispiel oben.",
          },
          {
            term: "Abläufe, die von allein laufen",
            text: "Eine Anfrage kommt rein, der Rest passiert: ablegen, ausfüllen, Antwort vorbereiten. Mit KI, wo etwas gelesen werden muss, sonst mit festen Regeln.",
          },
          {
            term: "Dokumente weiterverarbeiten",
            text: "Aus einer Datei werden Daten oder fertige Seiten. Für Ondojo macht die KI aus einem Word-Dokument eine Lernsession.",
          },
        ],
      },
      {
        id: "scope",
        title: "Was die KI allein darf und was nicht",
        kind: "rows",
        rows: [
          {
            term: "Nachsehen",
            text: "Wie viel Geld steht noch aus? Welche Termine sind diese Woche offen? Die KI liest und lässt die App rechnen. Dafür braucht sie niemanden.",
          },
          {
            term: "Eintragen",
            mark: "mark mark-ok",
            text: "Maße, Notizen, Adressen. Sie schreibt sofort in die App, geprüft nach denselben Regeln wie im Formular. Jeden Schritt kannst du einzeln zurücknehmen.",
          },
          {
            term: "Verschicken",
            mark: "mark",
            text: "Rechnungen, Angebote, Zahlungen. Sie bereitet alles vor und wartet, bis du freigibst.",
          },
        ],
      },
      {
        id: "not-worth-it",
        title: "Wann ich dir von KI abrate",
        kind: "rows",
        rows: [
          {
            term: "Es läuft immer gleich ab",
            text: "Dann reicht eine Automatisierung ohne KI. Sie ist billiger und schneller, und ich baue sie dir genauso.",
          },
          {
            term: "Niemand kann es prüfen",
            text: "Wenn bei euch keiner erkennt, ob das Ergebnis stimmt, sollte es auch kein Modell liefern.",
          },
          {
            term: "Die Daten liegen verstreut",
            text: "Dann fangen wir dort an. KI findet nur, was irgendwo ordentlich steht.",
          },
        ],
      },
      {
        id: "process",
        title: "So läuft ein Projekt ab",
        kind: "steps",
        steps: [
          { term: "Erstgespräch", text: "30 Minuten, kostenlos. Du zeigst mir die Aufgabe, ich sage dir, ob sich KI dafür lohnt." },
          { term: "Angebot", text: "Schriftlich, mit Meilensteinen und Preis." },
          { term: "Prototyp", text: "Eine echte Aufgabe läuft mit Testdaten. Du probierst sie selbst aus." },
          { term: "Messen", text: "Wir sammeln Aufgaben aus deinem Alltag. Mehrere Modelle müssen sie lösen, danach wählen wir eins aus." },
          { term: "Einbauen", text: "Mit Freigaben, Rückgängig und Tests. Am Ende bekommt dein Team Code und Dokumentation." },
        ],
      },
    ],
    pricesTitle: "Was es kostet",
    faqTitle: "Fragen, die oft kommen",
    faq: [
      {
        question: "Was kostet der Betrieb?",
        answer:
          "Zum Projektpreis kommen die Kosten des Modells, abgerechnet nach Nutzung. Im Prototyp messen wir, was eine Aufgabe kostet. Dann kennst du die Zahl, bevor du dich festlegst.",
      },
      {
        question: "Bleiben meine Daten in der EU?",
        answer:
          "Das geht, schränkt aber die Auswahl der Modelle ein. Beim Agenten für Baumfit war es der Grund, Gemini statt Claude voreinzustellen. Wir klären das im Erstgespräch.",
      },
      {
        question: "Was passiert, wenn das Modell etwas Falsches vorschlägt?",
        answer:
          "Die App prüft jeden Vorschlag, bevor er etwas ändert. Unmögliche Werte weist sie ab, Eingetragenes lässt sich zurücknehmen, und was rausgeht, siehst du vorher.",
      },
      {
        question: "Brauche ich schon eine App?",
        answer:
          "Nein. Ich baue auch die Software drumherum: Apps für iOS und Android, Web-Apps und Server. Wenn du schon eine hast, schaue ich mir zuerst an, was sie kann.",
      },
      {
        question: "Freelancer oder Agentur?",
        answer:
          "Bei mir sprichst du mit der Person, die auch baut. Brauchst du dauerhaft ein großes Team, bist du bei einer Agentur besser aufgehoben.",
      },
      {
        question: "Arbeitest du nur remote?",
        answer: "Überwiegend. Für Workshops komme ich nach Absprache vorbei.",
      },
    ],
    contact: {
      title: "Was soll dir die KI abnehmen?",
      body: "30 Minuten, kostenlos. Bring ein Beispiel aus deinem Alltag mit, dann reden wir über etwas Echtes.",
    },
  },
  en: {
    metaTitle: "AI integration and automation for your software",
    metaDescription:
      "AI integration and automation by a freelance AI engineer: agents and workflows in your software, with approval before anything is sent. From €1,200.",
    h1: "AI integration and automation",
    lead: "I build AI in where your data already lives and automate what comes up every day. Together we decide what it may do on its own.",
    sections: [
      {
        id: "build",
        title: "What I build for you",
        kind: "rows",
        rows: [
          {
            term: "An agent in your app",
            text: "You write what you need. It looks things up, fills things in and prepares the next step, as in the example above.",
          },
          {
            term: "Workflows that run by themselves",
            text: "A request comes in and the rest happens: file it, fill it in, prepare the reply. With AI where something has to be read, with fixed rules everywhere else.",
          },
          {
            term: "Documents turned into data",
            text: "A file turns into data or finished pages. For Ondojo the AI turns a Word document into a learning session.",
          },
        ],
      },
      {
        id: "scope",
        title: "What the AI may do alone, and what not",
        kind: "rows",
        rows: [
          {
            term: "Look things up",
            text: "How much money are we owed? Which appointments are open this week? The AI reads and lets the app do the sums. It needs nobody for that.",
          },
          {
            term: "Enter data",
            mark: "mark mark-ok",
            text: "Measurements, notes, addresses. It enters them right away, checked by the same rules as the form. You can take back every step on its own.",
          },
          {
            term: "Send",
            mark: "mark",
            text: "Invoices, quotes, payments. It prepares everything and waits until you approve.",
          },
        ],
      },
      {
        id: "not-worth-it",
        title: "When I would advise against AI",
        kind: "rows",
        rows: [
          {
            term: "It always runs the same way",
            text: "Then automation without AI will do. It is cheaper and faster, and I build that for you just the same.",
          },
          {
            term: "Nobody can check it",
            text: "If no one on your side can tell whether the result is right, a model shouldn’t deliver it either.",
          },
          {
            term: "The data is scattered",
            text: "Then we start there. AI only finds what is kept in order somewhere.",
          },
        ],
      },
      {
        id: "process",
        title: "How a project runs",
        kind: "steps",
        steps: [
          { term: "Intro call", text: "30 minutes, free. You show me the task, I tell you whether AI is worth it." },
          { term: "Proposal", text: "In writing, with milestones and a price." },
          { term: "Prototype", text: "One real task runs with test data. You try it yourself." },
          { term: "Measuring", text: "We collect tasks from your working day. Several models have to solve them, then we pick one." },
          { term: "Building it in", text: "With approvals, undo and tests. In the end your team gets the code and the documentation." },
        ],
      },
    ],
    pricesTitle: "What it costs",
    faqTitle: "Questions that come up a lot",
    faq: [
      {
        question: "What does it cost to run?",
        answer:
          "On top of the project price you pay for the model, billed by use. In the prototype we measure what one task costs. So you know the figure before you commit.",
      },
      {
        question: "Does my data stay in the EU?",
        answer:
          "It can, but it narrows the choice of models. For the Baumfit agent it was the reason to make Gemini the default instead of Claude. We settle this in the intro call.",
      },
      {
        question: "What if the model proposes something wrong?",
        answer:
          "The app checks every proposal before it changes anything. It rejects impossible values, entries can be undone, and you see whatever goes out beforehand.",
      },
      {
        question: "Do I need an app first?",
        answer:
          "No. I also build the software around it: apps for iOS and Android, web apps and servers. If you already have one, I start by looking at what it can do.",
      },
      {
        question: "Freelancer or agency?",
        answer:
          "With me you talk to the person who builds it. If you permanently need a large team, an agency is the better choice.",
      },
      {
        question: "Do you only work remotely?",
        answer: "Mostly. I come by for workshops when we agree on it.",
      },
    ],
    contact: {
      title: "What should AI take off your hands?",
      body: "30 minutes, free. Bring an example from your working day and we’ll talk about something real.",
    },
  },
};
