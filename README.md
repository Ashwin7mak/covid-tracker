
# 🌍 COVID-19 Global Analytics

An interactive global analytics dashboard built with React,
React Hooks, Material UI, and Leaflet to visualize historical
COVID-19 statistics across the world.

The application integrates the disease.sh REST API to provide
country-specific and worldwide statistics through interactive
geographical maps, cumulative statistical cards, and scrollable
data tables.

## 🚀 Live Demo

**[Launch COVID-19 Global Analytics](https://covid-tracker-893a9.web.app/)**

Hosted on Firebase Hosting.

## ✨ Features

- Worldwide and country-specific COVID-19 statistics.
- Cumulative confirmed cases, recoveries, and deaths.
- Interactive global map with dynamically scaled circle markers.
- Proportional marker sizing based on reported statistics.
- Dynamic country selection and geographical navigation.
- Interactive country-specific map popups.
- Switch between confirmed cases, recoveries, and deaths.
- Country-wise statistics sorted by confirmed cases.
- Independently scrollable country statistics table.
- Responsive dashboard with adaptive viewport-based layout.
- Reusable React components and custom application branding.

## 🛠️ Technology Stack

| Technology | Purpose |
| --- | --- |
| React.js | Frontend application development |
| React Hooks | State management and side effects |
| JavaScript (ES6+) | Application logic |
| Material UI | UI components and dashboard design |
| Leaflet | Interactive geographical visualization |
| React Leaflet | React integration with Leaflet |
| REST API | External data integration |
| Numeral.js | Statistical number formatting |
| HTML5 & CSS3 | Responsive layout and styling |
| Create React App | Build and development tooling |
| Firebase Hosting | Cloud deployment |
| Git & GitHub | Version control |

## 🏗️ Application Architecture

The application follows a component-based architecture,
emphasizing separation of concerns, reusable components,
and centralized state management.

- **App:** Manages application state, API integration,
  country selection, and dashboard interactions.
- **InfoBox:** Reusable statistical summary cards displaying
  cumulative COVID-19 statistics.
- **Map:** Interactive geographical visualization with
  dynamically scaled country markers.
- **InfoTable:** Scrollable country-wise statistical data
  presentation.
- **Utilities:** Shared visualization logic, marker
  normalization, and country-specific popup rendering.

React Hooks, including `useState` and `useEffect`, manage
application state and asynchronous data fetching.

## 📈 Map Visualization

The application uses Leaflet CircleMarker components
to visualize country-specific statistics.

Marker sizes are dynamically normalized using square-root
scaling relative to the maximum reported value for the
selected statistical category.

Key visualization improvements include:

- Minimum marker radius of 3 pixels.
- Maximum marker radius of 26 pixels.
- Proportional circle sizing.
- Consistent marker dimensions across map zoom levels.
- Dynamic colors for cases, recoveries, and deaths.
- Filtering of invalid geographical coordinates and statistics.
- Interactive popups displaying detailed country information.

This approach improves geographical readability and prevents
oversized markers from obscuring the underlying map.

## 📂 Project Structure

```text
covid-tracker/
├── public/
│   ├── favicon.svg
│   └── index.html
├── src/
│   ├── components/
│   │   ├── InfoBox.js
│   │   ├── InfoTable.js
│   │   └── Map.js
│   ├── styles/
│   │   ├── App.css
│   │   ├── InfoBox.css
│   │   ├── InfoTable.css
│   │   └── Map.css
│   ├── App.js
│   ├── index.js
│   ├── util.js
│   └── serviceWorker.js
├── firebase.json
├── .firebaserc
├── package.json
├── package-lock.json
└── README.md
```

## 🔌 API Integration

The application consumes the disease.sh COVID-19 REST API
to retrieve worldwide and country-specific statistics.

| API Endpoint | Description |
| --- | --- |
| `/v3/covid-19/all` | Worldwide statistics |
| `/v3/covid-19/countries` | Statistics for all countries |
| `/v3/covid-19/countries/{country}` | Selected country statistics |

**API Provider:** [disease.sh](https://disease.sh/)

## 💻 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/Ashwin7mak/covid-tracker.git
cd covid-tracker
```

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm start
```

For newer Node.js versions, the legacy Webpack build
toolchain may require the following compatibility option:

```bash
NODE_OPTIONS=--openssl-legacy-provider npm start
```

Open [http://localhost:3000](http://localhost:3000)
to view the application.

## 📦 Production Build

Generate an optimized production build:

```bash
npm run build
```

For newer Node.js versions, if required:

```bash
NODE_OPTIONS=--openssl-legacy-provider npm run build
```

The production build will be generated in the `build/`
directory.

## 🌐 Deployment

The application is configured for Firebase Hosting,
with support for single-page application routing.

### Install Firebase CLI

```bash
npm install -g firebase-tools
```

### Authenticate with Firebase

```bash
firebase login
```

### Deploy to Firebase Hosting

```bash
firebase deploy --only hosting --project covid-tracker-893a9
```

**Production URL:**

https://covid-tracker-893a9.web.app/

## 📊 Data Source & Limitations

- **Data Provider:** [disease.sh](https://disease.sh/)
- **Data Type:** Historical and cumulative COVID-19 statistics.
- **Geographical Coverage:** Worldwide and country-specific data.
- **Data Retrieval:** REST API integration with asynchronous
  data fetching.

The dashboard visualizes cumulative confirmed cases,
recoveries, and deaths using the latest available data
returned by the disease.sh API.

Due to changes in global COVID-19 reporting practices,
the underlying statistics may no longer receive regular
updates and should not be interpreted as real-time data.

This application is intended for educational and data
visualization purposes, not medical decision-making.

## 🔒 Dependency & Compatibility Notes

This project was originally developed using React 16
and Create React App.

Some dependencies use legacy versions and may require
compatibility adjustments with newer Node.js environments.

Dependency security updates and build tooling modernization
are recommended for continued maintenance.

## 🔮 Future Enhancements

- Upgrade React and Material UI dependencies.
- Migrate from Create React App to Vite.
- Add loading and user-facing error states.
- Introduce dynamic map legends.
- Implement historical trend visualizations.
- Improve accessibility and keyboard navigation.
- Expand automated unit and integration test coverage.
- Configure GitHub Actions for automated CI/CD.

## 👨‍💻 Author

**Ashwin Kumar Muthukumar**

Senior Software Engineer | Full Stack Development

- [GitHub](https://github.com/Ashwin7mak)
- [LinkedIn](https://www.linkedin.com/in/ashwinkumarmuthukumar/)
