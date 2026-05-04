# Northstar Studio Portfolio Platform

A responsive single page React application for a creative agency to showcase projects, filter the portfolio, and publish new case studies dynamically.

## Features

- Landing page with a curated grid of agency projects
- Live search that filters by title, client, category, description, impact, and tags
- Project publishing form that adds new work immediately to the portfolio
- Client-side routed project detail pages
- Local storage persistence so added projects remain available after refresh
- Responsive visual design with a custom art-direction inspired layout
- Unit and interaction tests using Jest and React Testing Library

## Tech Stack

- React
- Vite
- React Router
- Jest
- React Testing Library

## Getting Started

1. Install dependencies:
   npm install
2. Start the development server:
   npm run dev
3. Open the local URL shown in the terminal.

## Testing

Run the test suite with:

npm test

## Build

Create a production build with:

npm run build

## Project Structure

- src/components: reusable UI pieces
- src/pages: routed page components
- src/data: starter portfolio data
- src/styles: global styling system
- src/test: Jest setup helpers

## Known Limitations

- Project data is stored locally in the browser, so it does not sync across devices.
- The add-project workflow does not yet include edit or delete actions.

## Notes

This project is designed to satisfy the main SPA requirements for component hierarchy, local state management, prop passing, event handling, responsive styling, and test coverage.
