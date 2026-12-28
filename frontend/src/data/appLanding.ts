import type { Locale } from "@/lib/i18n";
import type { LandingCopy } from "./landing";

export const appLanding: Record<Locale, LandingCopy> = {
  de: {
    metaTitle: "App entwickeln lassen vom Freelancer, iOS, Android, Web",
    metaDescription:
      "App entwickeln lassen vom Freelancer: iOS, Android, Web-Apps und Server aus einer Hand, mit oder ohne KI. Kosten offen genannt, Prototyp ab 1.500 €.",
    h1: "App entwickeln lassen",
    lead: "Nicht jede App braucht einen KI-Agenten. Ich baue auch ganz normale: für iPhone und Android, als Web-App, mit Server und Datenbank dahinter.",
    sections: [
      {
        id: "scope",
        title: "Was ich baue",
        kind: "rows",
        rows: [
          {
            term: "Apps für iOS und Android",
            text: "Eine Codebasis für beide, mit React Native und Expo. Bis in den App Store und zu Google Play.",
          },
          {
            term: "Web-Apps und interne Tools",
            text: "Mit Login, Rollen, Exporten und Anbindung an das, was ihr schon benutzt. Meist mit Next.js.",
          },
          {
            term: "Server und Datenbank",
            text: "Node.js und PostgreSQL, bei Bedarf auf AWS. Mit Tests, damit Änderungen auch später noch gutgehen.",
          },
        ],
      },
      {
        id: "process",
        title: "So läuft ein Projekt ab",
        kind: "steps",
        steps: [
          { term: "Erstgespräch", text: "30 Minuten, kostenlos. Ziele, Risiken, grober Rahmen." },
          { term: "Angebot", text: "Schriftlich, mit Meilensteinen und Preis." },
          { term: "Umsetzung", text: "In kurzen Etappen. Nach jeder probierst du aus, was fertig ist." },
          { term: "Übergabe", text: "Veröffentlicht, dokumentiert, und der Code gehört dir." },
        ],
      },
    ],
    pricesTitle: "Was es kostet",
    faqTitle: "Fragen, die oft kommen",
    faq: [
      {
        question: "Was kostet es, eine App entwickeln zu lassen?",
        answer:
          "Ein Prototyp beginnt bei 1.500 €, eine fertige erste Version bei 6.000 €. Wie weit es darüber geht, hängt am Umfang: eine Plattform oder zwei, eigener Server, Anbindungen. Nach dem Erstgespräch bekommst du eine Zahl für dein Projekt.",
      },
      {
        question: "Brauche ich zuerst eine Website?",
        answer:
          "Nein. Fang mit dem an, was deine Nutzer zuerst sehen. Das kann die App sein, eine Web-App oder eine einzelne Seite.",
      },
      {
        question: "Kann später KI dazukommen?",
        answer:
          "Ja, und es ist leichter, wenn die App sauber gebaut ist. Ein Agent arbeitet mit denselben Funktionen, die auch deine Nutzer verwenden.",
      },
      {
        question: "Freelancer oder Agentur?",
        answer:
          "Bei mir sprichst du mit der Person, die auch baut. Brauchst du dauerhaft ein großes Team, bist du bei einer Agentur besser aufgehoben.",
      },
      {
        question: "Übernimmst du auch bestehende Apps?",
        answer:
          "Ja. Ich schaue mir zuerst den Code an und sage dir, was drinsteckt und was es braucht.",
      },
      {
        question: "Arbeitest du nur remote?",
        answer: "Überwiegend. Für Workshops komme ich nach Absprache vorbei.",
      },
    ],
    contact: {
      title: "Was soll deine App können?",
      body: "30 Minuten, kostenlos. Eine Skizze oder drei Sätze reichen als Vorbereitung.",
    },
  },
  en: {
    metaTitle: "Freelance app development for iOS, Android and web",
    metaDescription:
      "Freelance app development: iOS, Android, web apps and servers from one person, with or without AI. Prices in the open, prototypes from €1,500.",
    h1: "Freelance app development",
    lead: "Not every app needs an AI agent. I build ordinary ones too: for iPhone and Android, on the web, with the server and database behind them.",
    sections: [
      {
        id: "scope",
        title: "What I build",
        kind: "rows",
        rows: [
          {
            term: "Apps for iOS and Android",
            text: "One codebase for both, with React Native and Expo. All the way into the App Store and Google Play.",
          },
          {
            term: "Web apps and internal tools",
            text: "With sign-in, roles, exports and connections to what you already use. Mostly with Next.js.",
          },
          {
            term: "Server and database",
            text: "Node.js and PostgreSQL, on AWS where it makes sense. With tests, so changes still go well later on.",
          },
        ],
      },
      {
        id: "process",
        title: "How a project runs",
        kind: "steps",
        steps: [
          { term: "Intro call", text: "30 minutes, free. Goals, risks, rough budget." },
          { term: "Proposal", text: "In writing, with milestones and a price." },
          { term: "Building", text: "In short stages. After each one you try out what is ready." },
          { term: "Handover", text: "Published, documented, and the code is yours." },
        ],
      },
    ],
    pricesTitle: "What it costs",
    faqTitle: "Questions that come up a lot",
    faq: [
      {
        question: "What does it cost to have an app built?",
        answer:
          "A prototype starts at €1,500, a finished first version at €6,000. How far it goes beyond that depends on the scope: one platform or two, your own server, integrations. After the intro call you get a figure for your project.",
      },
      {
        question: "Do I need a website first?",
        answer:
          "No. Start with whatever your users see first. That can be the app, a web app or a single page.",
      },
      {
        question: "Can AI be added later?",
        answer:
          "Yes, and it’s easier when the app is well built. An agent works with the same functions your users do.",
      },
      {
        question: "Freelancer or agency?",
        answer:
          "With me you talk to the person who builds it. If you permanently need a large team, an agency is the better choice.",
      },
      {
        question: "Do you take over existing apps?",
        answer: "Yes. I look at the code first and tell you what’s in there and what it needs.",
      },
      {
        question: "Do you only work remotely?",
        answer: "Mostly. I come by for workshops when we agree on it.",
      },
    ],
    contact: {
      title: "What should your app do?",
      body: "30 minutes, free. A sketch or three sentences are all the preparation you need.",
    },
  },
};
