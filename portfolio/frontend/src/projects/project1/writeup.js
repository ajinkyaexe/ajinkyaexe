// NearMe write-up. Format: see projects/_template/writeup.js
export default {
  summary:
    "NearMe lets you pin an exact spot on a map and instantly see the places around it, such as hospitals, shops, food and transport, sorted by real distance.",
  sections: [
    {
      title: "The problem",
      text:
        "When someone looks at a flat to rent or buy, the listing tells them about the flat: size, rent, photos. It does not tell them about the life around it. Is there a pharmacy close by? A supermarket? A bus stop? A hospital?\n\nToday a person has to find this out by searching for each thing one by one on a map app. And a map app shows a general area, not the exact building. Many people only find out what is missing after they have moved in.",
    },
    {
      title: "The idea",
      text:
        "One click on an exact location should show everything useful around it, with real distances. Not a rough neighbourhood view, but the exact point.",
    },
    {
      title: "Who it is for",
      list: [
        "People renting or buying a flat or house",
        "Students and working people choosing a place to stay near a college or office",
        "Anyone moving to a new area who wants to know what daily life will look like there",
      ],
    },
    {
      title: "What NearMe does",
      list: [
        ["Choose a location", "In one of three ways: click on the map, search for a place name, or use your current location."],
        ["Choose a radius", "The default is 1 km and the maximum is 10 km."],
        ["All categories mode", "12 cards, one per category, each showing up to 10 nearest places."],
        ["One category mode", "Pick one, for example Healthcare, and see it split into types such as Pharmacy, Hospital, Clinic and Dentist, with up to 5 nearest of each type."],
        ["Every result", "Shows a name and a distance in metres. If nothing is nearby, the card says “No data for this.”"],
      ],
      chipsLabel: "The 12 categories",
      chips: [
        "Healthcare", "Food", "Daily Needs", "Education", "Sports & Fitness",
        "Entertainment & Recreation", "Lifestyle & Shopping", "Transport",
        "Financial & Civic", "Religious & Community", "Work", "Other",
      ],
    },
    {
      title: "How one search works",
      steps: [
        "The user pins a location. The frontend sends the latitude, longitude and radius to the API.",
        "The API checks the input. For example, latitude must be between -90 and 90.",
        "The service layer applies a default radius and a maximum limit.",
        "The repository runs one spatial SQL query to find every place inside the radius, nearest first.",
        "The service sorts the results into the 12 categories and keeps the nearest 10 in each.",
        "The frontend shows one card per category.",
      ],
    },
    {
      title: "The data",
      text: "NearMe does not use a paid map service. It uses OpenStreetMap (OSM), a free world map built by volunteers.",
      list: [
        "I first imported the full Maharashtra extract (165 MB, about 23 million map points) to test the whole pipeline end to end.",
        "For hosting, I moved to a Pune region extract (47 MB, about 6.4 million map points), because it fits within free database limits.",
        "The data is loaded into PostgreSQL with a tool called osm2pgsql. Each place keeps its OSM tags, for example amenity=pharmacy, stored as JSON.",
        "After import, the Pune database holds about 47,000 tagged points (shops, pharmacies, hospitals and more), about 103,000 lines such as roads and paths, and about 310,000 area shapes such as buildings.",
      ],
    },
    {
      title: "The database",
      text:
        "The database is PostgreSQL with the PostGIS extension. PostGIS teaches the database about locations, so it can answer “what is within 500 metres of this point?” directly in SQL.\n\nTwo choices made it fast and accurate:",
      list: [
        ["A spatial index (GiST)", "The database jumps straight to points near the pin instead of checking every row, like using the index at the back of a book."],
        ["A second location column", "In plain latitude and longitude, with its own index. The imported data uses a different map projection, and converting every row on every search is wasteful. I converted it once and stored the result."],
      ],
      note: "Distances are measured on the Earth’s surface, in metres.",
    },
    {
      title: "The backend",
      text:
        "The backend is a FastAPI service in Python, using SQLAlchemy to talk to the database and Pydantic to validate data. It is split into layers, and each layer has one job:",
      list: [
        ["Router", "Handles HTTP only."],
        ["Schemas", "Define and validate what comes in and what goes out."],
        ["Service", "Holds the rules, such as default radius, limits, and grouping results into categories."],
        ["Repository", "Holds the SQL and nothing else."],
        ["Core", "Loads typed settings from environment variables, and hands a database session to each request."],
      ],
      note:
        "There are three endpoints: one for the all-categories search, one for the single-category drill-down, and a health check. The rules for which OSM tags belong to which category live in one file. Adding a new type of place means adding one line there, with no changes to the SQL or the API.",
    },
    {
      title: "The frontend",
      text: "The frontend is built with React and TypeScript (using Vite). The map uses Leaflet with OpenStreetMap tiles.",
      list: [
        ["Place search", "Uses Nominatim, OpenStreetMap’s free search service. It runs only when the user presses Enter, because searching on every key press got rate limited."],
        ["Use my current location", "Uses the browser’s location feature, with the user’s permission."],
        ["Results", "Use one reusable card component, so the all-categories view and the single-category view share the same design."],
      ],
    },
    {
      title: "Deployment",
      list: [
        "The database runs on Supabase (managed PostgreSQL with PostGIS), connected through its connection pooler.",
        "The API and the frontend run on Render.",
        "Database credentials are kept in environment variables, never in the code.",
      ],
    },
    {
      title: "Key decisions and why",
      steps: [
        ["My own database instead of a public map API.", "Every search runs on my data, so it does not depend on someone else’s server or rate limits."],
        ["A Pune extract for hosting.", "The full Maharashtra database was too large for free hosting, so I moved to a smaller extract and kept the same pipeline."],
        ["A pre-converted coordinate column.", "It removes repeated conversion work from every query."],
        ["Group results in the service layer, not in SQL.", "The database returns everything nearby, and the service sorts it into categories. This keeps the SQL simple and makes it easy to change categories later. The single-category search is the exception: it filters in SQL, because it already knows which tags it needs."],
        ["One file for all category rules.", "The classification can change without touching the rest of the code."],
        ["Layered structure.", "Each part can be changed or tested without breaking the others, and the same pattern can be reused for future features."],
      ],
    },
    {
      title: "Honest limits",
      list: [
        "OpenStreetMap is built by volunteers, so some shops and clinics are missing. NearMe is only as complete as the map data.",
        "Distances are straight-line distances, not walking or driving routes.",
        "Coverage is the Pune region for now.",
        "On free hosting, the first request after a quiet period can be slow.",
        "The category list is hand-made, so some places end up under Other.",
      ],
    },
    {
      title: "What’s next",
      list: [
        "More areas beyond Pune",
        "Smarter ratings for places",
        "Side-by-side comparison of two locations",
        "Walking and driving distances",
        "A short written summary of daily life at a location",
      ],
    },
  ],
};
