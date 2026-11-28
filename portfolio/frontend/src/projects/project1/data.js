import writeup from "./writeup"

export default {
  name: "NearMe",
  tagline: "Neighbourhood intelligence for any pinned location",
  live: "https://nearme-io.onrender.com",
  github: "", // add your repo URL, or leave empty to hide the button
  tech: ["PostgreSQL", "PostGIS", "FastAPI", "React", "Leaflet"],
  points: [
    { label: "Data", text: "Imported a 6.4M-node OpenStreetMap extract into PostGIS with osm2pgsql and GiST-indexed geography queries, so radius searches run on my own database, not public APIs." },
    { label: "Backend", text: "Built a layered FastAPI service (router → service → repository) that classifies nearby places into 12 life categories, with a drill-down by subcategory." },
    { label: "Frontend", text: "Shipped a React + Leaflet UI (map pin, place search, geolocation) and deployed it live on Render + Supabase." },
  ],
  details:  writeup,
};