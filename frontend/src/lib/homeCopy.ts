import type { Locale } from "./i18n";

type Offer = { name: string; text: string };

export type HomeCopy = {
  headline: string;
  subhead: string;
  book: string;
  bookNote: string;
  matrix: { title: string; body: string; checkBefore: string; checkMark: string; checkAfter: string };
  trial: { title: string; body: string };
  apps: { title: string; body: string; more: string };
  prices: {
    title: string;
    offersTitle: string;
    offers: { ai: Offer; automation: Offer; apps: Offer };
    pricesTitle: string;
    coachingBefore: string;
    coachingLink: string;
  };
  contact: { title: string; body: string };
};

const copy: Record<Locale, HomeCopy> = {
  de: {
    headline: "Deine eigene KI, eingebaut in deine Arbeit.",
    subhead:
      "Sie nimmt dir Routine ab und fragt, bevor es ernst wird. Ich bin Hannes Duve, AI Engineer: Ich baue KI in deine Software ein, automatisiere Abläufe und entwickle Apps.",
    book: "Gespräch buchen",
    bookNote: "30 Minuten, kostenlos",
    matrix: {
      title: "Aus einem Word-Dokument wird eine Lernsession",
      body: "Für Ondojo habe ich die KI im Session-Editor gebaut. Autorinnen ziehen ihr Dokument in den Chat, die KI setzt daraus Folien zusammen. Den Text schreibt sie nicht ab, sie zeigt nur auf die Absätze. So bleibt er Wort für Wort, wie er war.",
      checkBefore: "Verweist sie auf etwas, das es nicht gibt,",
      checkMark: "kommt das nicht durch",
      checkAfter:
        "Der Editor schickt den Fehler ans Modell zurück, und es versucht es noch einmal. Die Autorin sieht nur, was geprüft ist.",
    },
    trial: {
      title: "Welches Modell? Das messe ich",
      body: "Für Baumfit bekamen vier Modelle dieselben 26 Aufgaben. Haiku war am schnellsten. Ausgewählt habe ich Gemini 3.5 Flash: Es hat alle Aufgaben gelöst, und die Daten bleiben in der EU.",
    },
    apps: {
      title: "Apps baue ich auch mit KI",
      body: "Für iPhone, Android und Web, mit Server und Datenbank. Vier dieser Apps sind komplett von mir, an wikifolio habe ich im Team mitgebaut.",
      more: "App entwickeln lassen",
    },
    prices: {
      title: "Angebot und Preise",
      offersTitle: "Das baue ich für dich",
      offers: {
        ai: {
          name: "KI-Integration",
          text: "KI dort, wo deine Daten schon liegen: als Agent, als Chat in deiner App oder still im Hintergrund.",
        },
        automation: {
          name: "Automatisierung",
          text: "Wiederkehrende Handgriffe zwischen E-Mail, Tabellen und deinen Programmen laufen von allein.",
        },
        apps: {
          name: "Apps",
          text: "Für iPhone, Android und Web, mit Server und Datenbank. Mit KI oder ohne.",
        },
      },
      pricesTitle: "Das kostet es",
      coachingBefore: "Du willst selbst bauen? Eine Stunde",
      coachingLink: "Coaching kostet 100 €",
    },
    contact: {
      title: "Zeig mir, was dir jeden Tag Zeit stiehlt",
      body: "30 Minuten, kostenlos. Danach weißt du, ob sich dafür KI lohnt, ob eine einfache Automatisierung reicht und womit wir anfangen würden.",
    },
  },
  en: {
    headline: "Your own AI, built into the way you work.",
    subhead:
      "Nahtlos is German for seamless. The AI takes routine work off your hands and asks before it gets serious. I’m Hannes Duve, AI engineer: I integrate AI, automate workflows and build apps.",
    book: "Book a call",
    bookNote: "30 minutes, free",
    matrix: {
      title: "A Word document becomes a learning session",
      body: "For Ondojo I built the AI inside the session editor. Authors drop their document into the chat and the AI assembles slides from it. It doesn’t copy the text, it only points at the paragraphs. So every word stays the way it was written.",
      checkBefore: "If it refers to something that doesn’t exist, that",
      checkMark: "doesn’t get through",
      checkAfter:
        "The editor sends the error back to the model, which tries again. The author only sees what passed the check.",
    },
    trial: {
      title: "Which model? I measure that",
      body: "For Baumfit, four models got the same 26 tasks. Haiku was the fastest. I picked Gemini 3.5 Flash: it solved every task, and the data stays in the EU.",
    },
    apps: {
      title: "I build apps with AI too",
      body: "For iPhone, Android and web, with server and database. Four of these apps are entirely mine, on wikifolio I was part of the team.",
      more: "Freelance app development",
    },
    prices: {
      title: "Services and prices",
      offersTitle: "What I build for you",
      offers: {
        ai: {
          name: "AI integration",
          text: "AI where your data already lives: as an agent, as a chat in your app or quietly in the background.",
        },
        automation: {
          name: "Automation",
          text: "Repetitive work between email, spreadsheets and your other programs runs by itself.",
        },
        apps: {
          name: "Apps",
          text: "For iPhone, Android and web, with server and database. With or without AI.",
        },
      },
      pricesTitle: "What it costs",
      coachingBefore: "Want to build it yourself? One hour of",
      coachingLink: "coaching costs €100",
    },
    contact: {
      title: "Show me what eats your time every day",
      body: "30 minutes, free. Afterwards you know whether AI is worth it, whether simple automation will do and where we would start.",
    },
  },
};

export function homeCopy(locale: Locale): HomeCopy {
  return copy[locale];
}
