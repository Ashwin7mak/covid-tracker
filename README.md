
# 🦠 COVID-19 Tracker

An interactive COVID-19 data visualization dashboard built
with React, React Hooks, Material UI, and Leaflet.

The application integrates the disease.sh REST API to
visualize global and country-specific COVID-19 statistics
through interactive maps, statistical cards, and data tables.

## 🚀 Live Demo

**[Launch COVID-19 Tracker](https://covid-tracker-893a9.web.app/)**

Hosted on Firebase Hosting.

## ✨ Features

- Global and country-specific COVID-19 statistics.
- Interactive geographical data visualization.
- Country selection with dynamic data fetching.
- Confirmed cases, recovered cases, and death statistics.
- Country-wise statistics sorted by confirmed cases.
- Interactive map with dynamic geographical markers.
- Reusable React components.
- Responsive dashboard design.

## 🛠️ Technology Stack

- **Frontend:** React.js, JavaScript (ES6+), HTML5, CSS3
- **State Management:** React Hooks (useState, useEffect)
- **UI Framework:** Material UI
- **Data Visualization:** Leaflet, React Leaflet
- **API Integration:** REST API, Fetch API, disease.sh
- **Number Formatting:** Numeral.js
- **Build Tool:** Create React App
- **Deployment:** Firebase Hosting
- **Version Control:** Git, GitHub

## 🏗️ Application Architecture

The application follows a component-based architecture
with separation of concerns:

- **App:** Centralized state management and API integration.
- **InfoBox:** Reusable statistical summary cards.
- **Map:** Interactive geographical data visualization.
- **InfoTable:** Country-specific statistical data presentation.

React Hooks manage application state, component lifecycle,
and asynchronous data fetching.

## 🔌 API Integration

The application consumes the disease.sh COVID-19 REST API.

### API Endpoints

| Endpoint | Description |
| --- | --- |
| /v3/covid-19/all | Global statistics |
| /v3/covid-19/countries | Country-wise statistics |
| /v3/covid-19/countries/{country} | Selected country data |

API documentation: https://disease.sh/

## 💻 Getting Started

### Clone the repository

```bash
git clone https://github.com/Ashwin7mak/covid-tracker.git
cd covid-tracker
```

### Install dependencies

```bash
npm ci
```

### Start the application

```bash
npm start
```

Open http://localhost:3000 in your browser.

## 📦 Production Build

```bash
npm run build
```

## 🌐 Deployment

The application is configured for Firebase Hosting
with single-page application routing.

```bash
npm run build
firebase deploy --only hosting
```

## 📌 Project Notes

This project was developed to explore React Hooks,
REST API integration, interactive data visualization,
and cloud deployment.

Data availability and freshness depend on the
third-party COVID-19 API.

The project uses legacy React dependencies and may
require a compatible Node.js environment.
