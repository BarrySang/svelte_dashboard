# Cars Dashboard

A lightweight Svelte dashboard for browsing and managing a car inventory. The app shows a searchable list of vehicles, highlights quick stats, and allows users to add, edit, and delete entries through a modal form.

This project is the frontend client for a backend API and is designed to work with a Flask-based car service exposing the `/cars` endpoints.

## Features

- View a centralized dashboard of vehicle records
- Search cars by make, model, or year
- Display summary metrics such as total vehicles, petrol/diesel counts, and automatic/manual split
- Add new vehicles to the inventory
- Edit existing vehicle details and engine specs
- Delete cars with confirmation
- Responsive dark-themed UI built with Svelte and Tailwind CSS

## Tech Stack

- Svelte 5
- Vite
- Tailwind CSS
- JavaScript

## Project Structure

```text
.
├── .env.example
├── index.html
├── package.json
├── public/
├── src/
│   ├── App.svelte
│   ├── app.css
│   ├── lib/
│   │   ├── api.js
│   │   ├── CarModal.svelte
│   │   ├── CarTable.svelte
│   │   └── StatsBar.svelte
│   └── main.js
├── svelte.config.js
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## Prerequisites

Before running the app, make sure you have:

- Node.js 18+
- npm
- A compatible backend API running at the URL configured in the environment

## Environment Setup

Create a `.env` file from the sample configuration:

```bash
cp .env.example .env
```

The default values are:

```env
VITE_API_BASE=http://localhost:5000
```

This tells the frontend where the backend API is running.

## Installation

```bash
npm install
```

## Running the App

Start the local development server:

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal (typically `http://localhost:5173`).

## Production Build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## API Expectations

This frontend expects a backend API with endpoints similar to:

- `GET /cars`
- `POST /cars`
- `PUT /cars/:id`
- `DELETE /cars/:id`
- `PUT /cars/:id/specs`

The app sends vehicle metadata and engine specification fields such as:

- `make`
- `model`
- `year`
- `fuel_type`
- `transmission`
- `displacement_cc`
- `cylinders`
- `power_kw`
- `torque_nm`

## Notes

- The UI is intentionally styled as a dark dashboard and is optimized for quick inventory management.
- The app is front-end only; it relies on a separate API for persistent data storage.

## License

This project is provided as-is for learning and demo purposes.
