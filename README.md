# Countries Explorer

A React-based web application that allows users to explore countries around the world. It retrieves country information from the countries.dev API and provides features for searching, filtering, and viewing detailed country information.

## Features

- Browse countries from around the world.
- View country flags, names, population, region and capital.
- Search for countries by name.
- Filter countries by geographical region.
- Combine search and region filters.
- View detailed country information, including:
  - Population
  - Region and subregion
  - Capital city
  - Top-level domain
  - Currencies
  - Languages
  - Border countries
- Navigate between countries using their border-country links.
- Toggle between light and dark mode.
- Loading and error messages when retrieving country information.
- Navigate between pages using React Router.

## Technologies Used

- React
- JavaScript
- React Router DOM
- CSS
- Vite
- countries.dev API

## API

This project uses the [countries.dev API](https://countries.dev/) to retrieve country information.

## Getting Started

To run the project locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/VictorCalvin/rest-countries.git
   ```

2. Navigate into the project folder:

   ```bash
   cd rest-countries
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run lint`
