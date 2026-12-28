import type { Locale } from "@/lib/i18n";
import type { LandingCopy } from "./landing";

export const coachingLanding: Record<Locale, LandingCopy> = {
  de: {
    metaTitle: "Programmieren lernen mit KI, Vibe Coding Coach",
    metaDescription:
      "Vibe Coden mit Cursor oder Claude lernen: Programmieren mit KI, eigene App erstellen. 1:1 Coaching, 100 € für 60 Minuten, Erstgespräch kostenlos.",
    h1: "Programmieren lernen mit KI",
    lead: "Vibe Coding heißt: Du beschreibst, was du willst, und Cursor oder Claude schreibt den Code. Ich zeige dir an deinem eigenen Projekt, wie du dabei die Kontrolle behältst.",
    sections: [
      {
        id: "fit",
        title: "Für wen das passt",
        kind: "rows",
        rows: [
          {
            term: "Du fängst gerade an",
            text: "Du hast eine Idee und noch nie programmiert, oder nur ein bisschen. Wir starten dort, wo du stehst, auch bei der Einrichtung.",
          },
          {
            term: "Du programmierst schon",
            text: "Du willst Agenten für größere Umbauten, Tests und Reviews einsetzen, ohne jedes Mal von vorn zu prompten.",
          },
        ],
      },
      {
        id: "topics",
        title: "Woran wir zum Beispiel arbeiten",
        kind: "rows",
        rows: [
          {
            term: "Eine Seite für dein Produkt",
            text: "Von der Idee bis zur veröffentlichten Seite. Danach kannst du sie selbst ändern.",
          },
          {
            term: "Eine kleine App mit Login",
            text: "Login, Datenbank, Schnittstelle, Schritt für Schritt. Du verstehst, was der erzeugte Code tut und wie du ihn prüfst.",
          },
          {
            term: "Agenten im Arbeitsalltag",
            text: "Wie du Aufgaben zuschneidest, Ergebnisse prüfst und Fehler findest, damit der Code zu eurem Projekt passt.",
          },
        ],
      },
      {
        id: "process",
        title: "So läuft es ab",
        kind: "steps",
        steps: [
          { term: "Erstgespräch", text: "30 Minuten, kostenlos. Dein Projekt, dein Stand, dein Ziel." },
          { term: "Session", text: "60 Minuten. Du bringst ein konkretes Problem mit, wir lösen es zusammen an deinem Bildschirm." },
          { term: "Danach", text: "Du hast ein funktionierendes Stück und einen Ablauf, den du allein wiederholen kannst." },
        ],
      },
    ],
    pricesTitle: "Was es kostet",
    faqTitle: "Fragen, die oft kommen",
    faq: [
      {
        question: "Muss ich schon programmieren können?",
        answer: "Nein. Du musst nur wissen, was du bauen willst. Den Rest schauen wir uns zusammen an.",
      },
      {
        question: "Welche Tools brauche ich?",
        answer:
          "Cursor oder Claude, eins von beiden reicht. Bei Cursor genügt für den Anfang die kostenlose Version. Eingerichtet wird es gemeinsam.",
      },
      {
        question: "Lohnt sich eine einzelne Session?",
        answer:
          "Ja, wenn du ein konkretes Problem mitbringst. Du musst nichts weiter buchen.",
      },
      {
        question: "Kannst du es nicht einfach für mich bauen?",
        answer:
          "Doch. Dann ist es kein Coaching, sondern ein Projekt, mit Angebot und Zeitplan. Sag es im Erstgespräch, der Termin ist derselbe.",
      },
    ],
    contact: {
      title: "Woran hängst du gerade?",
      body: "30 Minuten, kostenlos. Wir schauen uns dein Projekt an und du entscheidest danach, ob du eine Session willst.",
    },
  },
  en: {
    metaTitle: "Vibe coding coach, learn to code with AI",
    metaDescription:
      "Vibe coding coach: learn how to vibe code with Cursor or Claude and build your own app. 1:1 coaching on your project, €100 for 60 minutes, free intro call.",
    h1: "Your vibe coding coach",
    lead: "Vibe coding means you describe what you want and Cursor or Claude writes the code. I show you on your own project how to stay in control while it does.",
    sections: [
      {
        id: "fit",
        title: "Who it’s for",
        kind: "rows",
        rows: [
          {
            term: "You’re just starting",
            text: "You have an idea and have never coded, or only a little. We start where you are, including the setup.",
          },
          {
            term: "You already code",
            text: "You want to use agents for larger refactors, tests and reviews without prompting from scratch every time.",
          },
        ],
      },
      {
        id: "topics",
        title: "What we might work on",
        kind: "rows",
        rows: [
          {
            term: "A page for your product",
            text: "From the idea to a published page. Afterwards you can change it yourself.",
          },
          {
            term: "A small app with sign-in",
            text: "Sign-in, database, API, step by step. You learn what the generated code does and how to check it.",
          },
          {
            term: "Agents in daily work",
            text: "How to cut tasks to size, check results and find mistakes, so the code fits your project.",
          },
        ],
      },
      {
        id: "process",
        title: "How it works",
        kind: "steps",
        steps: [
          { term: "Intro call", text: "30 minutes, free. Your project, where you are, where you want to go." },
          { term: "Session", text: "60 minutes. You bring a specific problem and we solve it together on your screen." },
          { term: "Afterwards", text: "You have something that works and a routine you can repeat on your own." },
        ],
      },
    ],
    pricesTitle: "What it costs",
    faqTitle: "Questions that come up a lot",
    faq: [
      {
        question: "Do I need to know how to code?",
        answer: "No. You only need to know what you want to build. We look at the rest together.",
      },
      {
        question: "Which tools do I need?",
        answer:
          "Cursor or Claude, one of the two is enough. With Cursor the free plan will do to begin with. We set it up together.",
      },
      {
        question: "Is a single session worth it?",
        answer: "Yes, if you bring a specific problem. You don’t have to book anything more.",
      },
      {
        question: "Can’t you just build it for me?",
        answer:
          "I can. Then it isn’t coaching but a project, with a proposal and a schedule. Say so in the intro call, it’s the same appointment.",
      },
    ],
    contact: {
      title: "Where are you stuck right now?",
      body: "30 minutes, free. We look at your project, and afterwards you decide whether you want a session.",
    },
  },
};
