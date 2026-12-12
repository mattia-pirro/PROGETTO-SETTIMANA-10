# EpiWeather

**EpiWeather** è un'app meteo realizzata in **React** che permette di cercare qualsiasi città del mondo e consultarne il meteo attuale e le previsioni dei prossimi giorni. Le città preferite si possono salvare e richiamare con un clic dalla sidebar.

I dati meteo arrivano dalle **OpenWeatherMap API**, il radar delle precipitazioni da **RainViewer**.

---

## Funzionalità principali

- **Ricerca città** dalla barra di ricerca nella navbar (visibile solo nella sezione Meteo).
- **Meteo attuale**: vento, probabilità di pioggia, temperatura e umidità, ognuno con la variazione prevista.
- **Oggi e domani**: temperatura, descrizione e icona del tempo a confronto.
- **Alba e tramonto** nell'ora locale della città, con quanto manca o quanto tempo è passato.
- **Grafico delle temperature** dei prossimi 5 giorni.
- **Radar delle precipitazioni** centrato sulla città cercata.
- **Città preferite** salvate in `localStorage`, che restano anche dopo aver chiuso il browser.
- **Pagina "città non trovata"** se la ricerca non dà risultati.
- **Layout responsive**, utilizzabile da desktop, tablet e smartphone.

---

## Pagine e routing

Il routing è gestito con **React Router** in `App.jsx`.

| Percorso           | Componente   | Cosa mostra                                        |
| ------------------ | ------------ | -------------------------------------------------- |
| `/`                | `MyHome`     | Pagina di benvenuto                                |
| `/meteo`           | `MyMeteo`    | Sidebar dei preferiti + invito a cercare una città |
| `/meteo/:cityId`   | `MyMeteo`    | Sidebar dei preferiti + meteo completo della città |
| `/meteo/not-found` | `MyNotFound` | Pagina di errore per città non trovata             |

`/meteo` e `/meteo/:cityId` usano **lo stesso componente**: quando si cerca una nuova città cambia solo il `cityId` nell'URL, quindi la sidebar resta al suo posto e si aggiorna solo il contenuto a destra. La **route dinamica** usa l'**id** della città restituito da OpenWeather. Così ogni città ha un proprio indirizzo, che si può ricaricare o condividere.

---

## Sezioni dell'app

### Navbar

- A sinistra il **logo** e il nome **EpiWeather**, che ricaricano la pagina corrente.
- I link **Home** e **Meteo** a forma di pill, evidenziati all'hover e sulla pagina attiva.
- A destra la **barra di ricerca**, visibile solo nella sezione Meteo.

La ricerca parte solo premendo **Invio** e con **almeno 3 caratteri**. Con il campo vuoto si torna alla pagina iniziale di Meteo. Se la città esiste si apre il suo meteo, altrimenti la pagina "città non trovata".

### Home

Pagina a schermo intero con un'immagine di sfondo scurita, un messaggio di benvenuto e un bottone che porta alla sezione Meteo.

### Meteo

Pagina principale, divisa in due colonne: a sinistra la **sidebar** dei preferiti, a destra il **contenuto**. Il contenuto cambia in base alla situazione:

- nessuna città cercata: icona della lente e invito a cercare una città;
- caricamento: spinner;
- errore: messaggio di errore;
- città trovata: il dettaglio meteo completo.

### Sidebar delle città preferite

Titolo **"Città preferite"** con una freccia che apre e chiude la lista. Ogni città è una pill con il nome e un cuore pieno: cliccando la città se ne apre il meteo, cliccando il cuore la si toglie dai preferiti. La città che si sta guardando è evidenziata.

### Dettaglio città

1. **Intestazione**: nome della città, cuore per aggiungerla o toglierla dai preferiti, mese e data di oggi.
2. **4 card**: vento, probabilità di pioggia, temperatura e umidità, con la variazione prevista indicata da una freccia ↑ ↓ o dal segno =.
3. **Card temperatura**: nazione e ora locale, colonne **Oggi** e **Domani** con temperatura, descrizione e icona del tempo, e orari di **alba e tramonto**.
4. **Grafico** delle temperature dei prossimi giorni.
5. **Radar** delle precipitazioni centrato sulla città.

### Not Found

Illustrazione "404" e bottone **Torna indietro** che riporta alla pagina precedente.

---

## Struttura del progetto

```text
src/
├── assets/img/          # immagini: sfondo della Home, logo, illustrazione 404
├── components/
│   ├── Alert.jsx            # messaggio di errore
│   ├── CityHeader.jsx       # nome della città, cuore e data
│   ├── HeartButton.jsx      # bottone cuore pieno/vuoto
│   ├── InfoCard.jsx         # card riutilizzabile (vento, pioggia, temperatura, umidità)
│   ├── MeteoPage.jsx        # dettaglio meteo della città
│   ├── Navbar.jsx           # navbar con link e ricerca
│   ├── NotFound.jsx         # pagina città non trovata
│   ├── PrevisionChart.jsx   # grafico delle temperature
│   ├── Sidebar.jsx          # città preferite
│   ├── Spinner.jsx          # caricamento
│   ├── TemperatureCard.jsx  # oggi/domani, alba e tramonto
│   └── WeatherMap.jsx       # radar RainViewer
├── pages/
│   ├── Home.jsx         # pagina di benvenuto
│   └── Meteo.jsx        # layout, chiamate API, preferiti
├── App.jsx              # routing
├── config.js            # URL e parametri delle API
├── index.css            # stili personalizzati (sfondo, hover dei link)
└── main.jsx             # punto di ingresso
```

---

## Tecnologie

- React
- Vite
- React Router
- Bootstrap e React Bootstrap
- React Icons
- Chart.js e react-chartjs-2
- OpenWeatherMap API
- RainViewer
