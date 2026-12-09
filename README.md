# Platinum Stone Limited

A responsive company-profile website for Platinum Stone Limited, built with React,
TypeScript and Vite. Its content and visual direction are based on the 2025 company
profile supplied for the project.

## Pages

The site is a client-side application with separate routes for Home (`/`), About
(`/about`), Services (`/services`), Projects (`/projects`), Clients (`/clients`),
and Contact (`/contact`). Each project also has its own detail route under
`/projects/<project-slug>`. Configure the production host to serve `index.html`
for these routes so direct links and browser refreshes continue to work.

## Getting started

```sh
npm install
npm run dev
```

## Available scripts

- `npm run dev` — start the local development server.
- `npm run build` — type-check and create a production build in `dist`.
- `npm run preview` — preview the production build locally.
- `npm run lint` — lint the project with Oxlint.

## Company contact details

The website uses the address, phone numbers and email shown on the profile cover.
Please confirm these details with the company before publishing, as contact details
in the profile's company-information page differ slightly.
