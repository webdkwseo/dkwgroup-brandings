"use client"

import { motion } from "framer-motion"
import { BrandCard } from "./brand-card"

const brands = [
  {
    name: "DKW Group",
    tagline: "Agencja Kreatywna · Video & Marketing",
    accentLabel: "Marka główna",
    logoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DKWinverted-CmPdP9yraPmc3vNh0nE0gMBj9xQvhf.webp",
    logoAlt: "DKW Group",
    logoWidth: 140,
    logoHeight: 48,
    description:
      "DKW Group to agencja kreatywna specjalizująca się w produkcji filmów reklamowych, podcastów, transmisji live oraz kompleksowym marketingu w social media. Nasz zespół ekspertów wie, jak tworzyć treści, które realnie wspierają sprzedaż i budują lojalność klientów.",
    pitch:
      "Nie jesteśmy tylko podwykonawcą — stajemy się Twoim partnerem biznesowym. Ty zajmujesz się skalowaniem biznesu, a my bierzemy pełną odpowiedzialność za kreację, produkcję i dystrybucję contentu.",
    services: [
      {
        label: "Produkcja Filmowa",
        description: "Materiały wideo od koncepcji po profesjonalne nagranie. Dopracowane pod kątem każdego kanału dystrybucji.",
      },
      {
        label: "Social Media Marketing",
        description: "Kompleksowa obsługa kanałów social media — planowanie, tworzenie i publikacja treści angażujących odbiorców.",
      },
      {
        label: "Podcasty",
        description: "Pełne wsparcie w tworzeniu podcastów — od nagrania w studio, przez montaż, po publikację na platformach.",
      },
      {
        label: "Nagrania Dronem",
        description: "Spektakularne ujęcia z powietrza dronem DJI i FPV — dynamiczne nagrania krajobrazów i obiektów.",
      },
      {
        label: "Transmisje Live",
        description: "Profesjonalne transmisje na żywo z eventów, konferencji i premier produktów na wszystkich platformach.",
      },
    ],
    href: "https://dkwgroup.net",
  },
  {
    name: "Podcast Katowice",
    tagline: "Studio Nagrań · Wideo & Podcast",
    accentLabel: "Studio",
    logoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/podcastkatowice-rSkekJDj82gePFfabXO8E5mD9qjN7L.avif",
    logoAlt: "Podcast Katowice",
    logoWidth: 180,
    logoHeight: 56,
    description:
      "Profesjonalne studio nagrań wideo i podcast w centrum Katowic. Stworzyliśmy przestrzeń, w której technologia i komfort spotykają się — po prostu usiądź i zacznij mówić. O kamery, światło i dźwięk zadbamy my.",
    pitch:
      "Tworzymy treści, które budują autorytet i przynoszą mierzalne rezultaty. Twoja wizja, nasza technologia. Działamy również w języku angielskim.",
    services: [
      {
        label: "Studio Audio & Wideo",
        description: "Plan zdjęciowy z kamerami 4K, studyjnym oświetleniem i profesjonalnymi mikrofonami. Akustyka klasy radiowej.",
      },
      {
        label: "Odcinki YouTube & Podcasty",
        description: "Eksperckie odcinki wideo z katowickiego studia dla marek i twórców z całej aglomeracji śląskiej.",
      },
      {
        label: "Montaż & Postprodukcja",
        description: "Kompleksowy, zindywidualizowany montaż pod Twoją markę. Gotowy materiał do publikacji w 3–5 dni roboczych.",
      },
      {
        label: "Transmisje Live",
        description: "Transmisje na żywo ze studia lub Twojej lokalizacji — eventów, konferencji i premier w całej Polsce.",
      },
      {
        label: "Nagrania Mobilne",
        description: "Mobilne nagrania podcastów i wywiadów w całej Polsce i za granicą. Kursy online i szkolenia wideo.",
      },
    ],
    href: "https://podcastkatowice.pl",
  },
  {
    name: "WebDKW",
    tagline: "Strony WWW · SEO & Analityka",
    accentLabel: "Web & Data",
    logoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WebDKW%20Logo%20Bia%C5%82e-A3pCOZ8MX3cSsLo2Upzwb9AMo61xmK.png",
    logoAlt: "WebDKW",
    logoWidth: 160,
    logoHeight: 48,
    description:
      "Tworzymy strony i platformy w oparciu o dane i analitykę. Regularnie raportujemy wyniki i dbamy o spokojną, relacyjną współpracę opartą na zaufaniu. Zanim cokolwiek wdrożymy — patrzymy w liczby.",
    pitch:
      "Strony, które sprzedają. Dane, które zarabiają. Skupiamy się na leadach i sprzedaży, nie na kliknięciach — mierzymy ROAS, CAC i LTV.",
    services: [
      {
        label: "Audyt & Strategia Wzrostu",
        description: "Analizujemy skąd masz ruch, gdzie go tracisz i jaki wynik jest realny. Audyt SEO, Ads i lejka sprzedażowego.",
      },
      {
        label: "Strony & Platformy WWW",
        description: "Landing page, strona firmowa, platforma sprzedażowa lub sklep — zintegrowane z kampaniami reklamowymi.",
      },
      {
        label: "SEO & Kampanie Ads",
        description: "Pozycjonowanie techniczne + content, Google Ads, Meta Ads, LinkedIn. Focus na wysokiej intencji zakupowej.",
      },
      {
        label: "Analityka GA4 & CRO",
        description: "Konfiguracja GA4, dashboardy, testy A/B i comiesięczna optymalizacja wskaźników konwersji.",
      },
      {
        label: "Ratowanie Stron AI",
        description: "Naprawiamy strony z AI, które nie konwertują — korekta architektury informacji i rewrite treści pod sprzedaż.",
      },
    ],
    href: "https://webdkw.net",
  },
  {
    name: "Wiktoria Skopek",
    tagline: "Partner Strategiczny · Mindset & Video",
    accentLabel: "Personal Brand",
    logoSrc: "",
    logoAlt: "Wiktoria Skopek",
    logoWidth: 0,
    logoHeight: 0,
    description:
      "Wiktoria Skopek to partner strategiczny dla ekspertów i soloprzedsiębiorców robiących 8–30 tys. zł/mies., którzy chcą przejść na poziom 50K–100K zł/mies. Łączy produkcję wideo premium, doradztwo biznesowe i pracę nad mindsetem — dostarczając kompletny system \"Plug & Play\" do budowania autorytetu i pozyskiwania klientów high-ticket.",
    pitch:
      "Nie jestem agencją od wrzucania postów. Biorę pełną odpowiedzialność za proces pozyskiwania Twoich klientów. Ty wchodzisz do studia i dzielisz się wiedzą — my przekuwamy to w zyskowny wideo marketing, który sprzedaje 24/7.",
    services: [
      {
        label: "Strategia & Scenariusze Wideo",
        description: "Dedykowana strategia contentowa i gotowe scenariusze dopasowane do Twojej branży. Zero wymyślania — Ty po prostu mówisz.",
      },
      {
        label: "Dzień Nagraniowy w Studio",
        description: "Profesjonalne studio Podcast Katowice lub mobilny przyjazd ze sprzętem. Prompter, reżyseria i pełne wsparcie na planie.",
      },
      {
        label: "Montaż & Paczki Wideo",
        description: "Gotowe paczki Rolek Premium (8, 12 lub 16 sztuk) z napisami, b-rollem i dźwiękiem — w max 4 dni robocze od nagrania.",
      },
      {
        label: "Publikacja & Obsługa Social Media",
        description: "Pełna obsługa Instagrama, Facebooka, TikToka i LinkedIn — harmonogram, spójność wizualna i regularność budująca zaufanie.",
      },
      {
        label: "Kampanie Ads & Skalowanie",
        description: "Opcjonalne dopalanie najlepszych Rolek kampaniami reklamowymi. Odbierasz powiadomienia o zakwalifikowanych leadach i domykasz sprzedaż.",
      },
    ],
    href: "https://www.wiktoriaskopek.pl/pl",
  },
]

export function BrandsSection() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-20 md:py-32">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="text-accent text-xs uppercase tracking-[0.35em] font-semibold mb-4">
              Nasze Marki
            </p>
            <h2 className="text-3xl md:text-5xl font-bold font-mono text-foreground max-w-2xl text-balance leading-tight">
              Cztery marki.<br />
              <span className="text-muted-foreground font-light">Jeden ekosystem.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm leading-relaxed text-pretty md:text-right">
            Kompleksowe rozwiązania kreatywne i technologiczne — od produkcji wideo, przez studio nagrań i budowanie marki osobistej, po strony i analitykę.
          </p>
        </motion.div>

        <div className="space-y-4">
          {brands.map((brand, index) => (
            <BrandCard key={brand.name} {...brand} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
