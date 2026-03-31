# DKW Group — Brand Hub

Minimalistyczny landing page prezentujący portfolio marek DKW Group. Zbudowany w Next.js 16 z ciemnym designem i pomarańczowym akcentem.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=flat-square&logo=vercel)

---

## O projekcie

Strona stanowi centralny punkt dla wszystkich marek należących do DKW Group. Jej celem jest prezentacja zakresu działalności grupy — od produkcji wideo i marketingu w social media, przez profesjonalne studio nagraniowe, po tworzenie stron WWW opartych o dane i analitykę.

Projekt budowany jest z myślą o minimalizmie, szybkości ładowania i spójnej identyfikacji wizualnej — ciemne tło, pomarańczowy akcent `#F97316`, ostre krawędzie bez border-radius.

---

## Marki DKW Group

### DKW Group
**[dkwgroup.net](https://dkwgroup.net)**

Agencja kreatywna specjalizująca się w produkcji treści wideo i kompleksowym marketingu internetowym. Tworzymy filmy reklamowe, podcasty, transmisje live oraz prowadzimy profile w social media dla firm z różnych branż.

| Usługa | Opis |
|---|---|
| Produkcja wideo | Filmy reklamowe, promocyjne, wizerunkowe |
| Transmisje live | Relacje na żywo z eventów i konferencji |
| Social Media | Zarządzanie profilami na FB, IG, TikTok, YT |
| Podcasting | Produkcja i postprodukcja podcastów audio/wideo |
| Kampanie online | Reklamy Meta Ads i Google Ads |

---

### Podcast Katowice
**[podcastkatowice.pl](https://podcastkatowice.pl)**

Profesjonalne studio nagraniowe zlokalizowane w Katowicach, wyposażone w sprzęt klasy broadcast. Oferuje wynajem studia, kompleksową produkcję podcastów oraz nagrania wideo w kontrolowanych warunkach akustycznych.

| Usługa | Opis |
|---|---|
| Wynajem studia | Przestrzeń nagraniowa na godziny lub dni |
| Produkcja podcastów | Nagranie, montaż, mastering audio |
| Nagrania wideo | Sesje wideo w profesjonalnym oświetleniu |
| Postprodukcja | Montaż, koloryzacja, sound design |
| Dystrybucja | Publikacja na Spotify, Apple Podcasts i in. |

---

### WebDKW
**[webdkw.net](https://webdkw.net)**

Agencja webowa tworząca strony i platformy internetowe w oparciu o dane i analitykę. Regularnie raportuje wyniki, dba o spokojną i relacyjną współpracę opartą na zaufaniu i przejrzystości działań.

| Usługa | Opis |
|---|---|
| Strony WWW | Projektowanie i wdrożenie stron firmowych |
| E-commerce | Sklepy i platformy sprzedażowe |
| Analityka GA4 | Konfiguracja Google Analytics 4 i GTM |
| SEO | Audyty, optymalizacja i pozycjonowanie |
| Raportowanie | Cykliczne raporty wyników i rekomendacje |

---

## Stack technologiczny

| Technologia | Wersja | Zastosowanie |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 | Framework (App Router, Turbopack) |
| [React](https://react.dev) | 19 | UI |
| [TypeScript](https://typescriptlang.org) | 5.7 | Typowanie statyczne |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Stylowanie (design tokens) |
| [Framer Motion](https://www.framer.com/motion/) | 12 | Animacje scroll i mount |
| [Lucide React](https://lucide.dev) | latest | Ikony |
| [Vercel Analytics](https://vercel.com/analytics) | 1.6 | Analityka ruchu |

---

## Struktura projektu

```
.
├── app/
│   ├── globals.css          # Tokeny designu, paleta kolorów, typografia
│   ├── layout.tsx           # Root layout, metadane SEO, fonty Google
│   └── page.tsx             # Strona główna — kompozycja sekcji
├── components/
│   ├── hero.tsx             # Sekcja hero z tłem fotograficznym i statystykami
│   ├── brands-section.tsx   # Dane marek i lista kart
│   ├── brand-card.tsx       # Karta pojedynczej marki z logo i usługami
│   └── footer.tsx           # Stopka z linkami i danymi kontaktowymi
└── public/
```

---

## Uruchomienie lokalne

```bash
# Klonowanie repozytorium
git clone https://github.com/webdkwseo/dkwgroup-brandings.git
cd dkwgroup-brandings

# Instalacja zależności
npm install

# Serwer deweloperski (Turbopack)
npm run dev
```

Aplikacja dostępna pod adresem [http://localhost:3000](http://localhost:3000).

```bash
# Build produkcyjny
npm run build

# Uruchomienie produkcyjne
npm start
```

---

## Design

- **Paleta kolorów:** tlo `#171717`, tekst `#F7F7F7`, akcent `#F97316` (pomaranczowy)
- **Typografia:** Inter (body) + Space Grotesk (headings) — Google Fonts
- **Ksztalty:** zero border-radius — ostre, kwadratowe krawedzie w calym UI
- **Tlo hero:** fotografia studia z nakladka `opacity: 85%`

---

## Wdrozenie

Projekt jest polaczony z Vercel. Kazdy push na branch `main` uruchamia automatyczny deployment produkcyjny.

[Continue working on v0](https://v0.app/chat/projects/prj_IQhyVupgSbNBSOdsuLQIW5qvIIlb)

<a href="https://v0.app/chat/api/kiro/clone/webdkwseo/dkwgroup-brandings" alt="Open in Kiro"><img src="https://pdgvvgmkdvyeydso.public.blob.vercel-storage.com/open%20in%20kiro.svg?sanitize=true" /></a>

---

## Kontakt

**DKW Group** — Katowice, Polska

- Email: [contact.dkwgroup@gmail.com](mailto:contact.dkwgroup@gmail.com)
- Web: [dkwgroup.net](https://dkwgroup.net)

---

&copy; 2025 DKW Group. Wszelkie prawa zastrzezone.
