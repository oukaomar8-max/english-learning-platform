# Restaurant Complaints (React)

A React and Vite landing page for the 17-page Canva presentation, with an English/French interface and Previous/Next page controls.

## Run locally
Requires Node.js 18+.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/
    npm run preview    # serve the production build

## Structure
    src/App.jsx                              page-state orchestration
    src/components/BrandMark.jsx             restaurant logo mark
    src/components/Header.jsx                site header and back action
    src/components/RestaurantCard.jsx        presentation card
    src/components/PresentationControls.jsx  Previous/Next controls
    src/pages/HomePage.jsx                   landing page
    src/pages/PresentationPage.jsx            Canva embed and page controls
    src/data/presentation.js                  Canva URL and page count
    src/main.jsx                              React entry point
    src/styles.css                            shared responsive styling

The Canva URL and page count are in `src/data/presentation.js`. UI translations are in `src/data/translations.js`; the embedded Canva presentation remains in English.
