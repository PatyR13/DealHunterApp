# DealHunter – klient React

Front aplikacji DealHunter napisany w React (Vite). Odtwarza widoki z wcześniejszej
wersji EJS i pobiera dane z backendu Express przez Fetch API.

## Uruchomienie

Potrzebne są dwa terminale.

Backend (katalog główny repo, wymaga uruchomionego MongoDB):

```bash
npm install
node seeds.js   # opcjonalnie – wrzuca do bazy 12 przykładowych okazji
npm run dev     # http://localhost:3000
```

Klient React (katalog `client/`):

```bash
cd client
npm install
npm run dev     # http://localhost:5173
```

Aplikację otwieramy pod adresem http://localhost:5173.

Front woła ścieżki `/api/...`, a Vite przekierowuje je na backend (port 3000) –
ustawione w `vite.config.js`, dzięki czemu nie trzeba konfigurować CORS.

## Zakres zrealizowany w ramach zaliczenia

- **Nowy projekt React** zbudowany na Vite (osobny katalog `client/`).
- **Widoki przepisane na JSX** na podstawie wcześniejszego projektu EJS –
  z wykorzystaniem tych samych styli (`style.css`, `wcag.css`) i układu strony.
- **Komponenty funkcyjne** – cała aplikacja oparta na funkcjach i hookach
  (`Navbar`, `Footer`, `DealCard`, `WcagControls`, strony `Home`, `Deals`,
  `DealDetail`, `AddDeal`).
- **Backend w Node.js / Express** – dodane endpointy JSON (`routes/api.js`):
  lista okazji, pojedyncza okazja, głosowanie i dodawanie nowej okazji.
- **Pobieranie danych przez Fetch API**:
  - z własnego backendu – lista okazji na stronie `Deals`,
  - z otwartego API `catfact.ninja` – losowa ciekawostka na stronie głównej.
- Dodatkowo: routing (React Router), formularz dodawania okazji
  (`POST /api/deals`), głosowanie na okazje oraz kontrolki dostępności
  (rozmiar czcionki, tryb wysokiego kontrastu) z zapisem w cookie.

## Struktura katalogu client

```
src/
  api/client.js          – funkcje Fetch API
  hooks/useFetch.js       – hook do pobierania danych (loading / error / dane)
  context/WcagContext.jsx – kontekst dostępności (czcionka + kontrast)
  components/             – komponenty UI
  pages/                  – widoki (Home, Deals, DealDetail, AddDeal)
  styles/                 – style przeniesione z wersji EJS
```
