# Nutrition Diet App

A React + Vite web app for balancing diets and detecting nutrient deficits, focused on children and adolescents.

## Features

- User dashboard for diet entry and nutrient analysis
- Nutrient summary against configurable targets
- Deficiency-aware dietary recommendations
- Admin dashboard to manage nutrient targets and recommendation text

## Project Structure

```text
nutrition-diet-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── DietForm.jsx
│   │   ├── NutrientSummary.jsx
│   │   ├── RecommendationBox.jsx
│   │   └── AdminPanel.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── UserDashboard.jsx
│   │   └── AdminDashboard.jsx
│   ├── data/
│   │   └── nutrientData.jsx
│   ├── utils/
│   │   └── calculateNutrients.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── App.css
├── package.json
└── README.md
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
