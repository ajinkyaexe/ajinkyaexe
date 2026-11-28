import { useState, useCallback } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Work from "./sections/Work/Work";
import Contact from "./sections/Contact/Contact";

export default function App() {
  const [ready, setReady] = useState(false);
  const handleFinish = useCallback(() => setReady(true), []);

  return (
    <>
      <div className="bg" aria-hidden="true" />
      <Loader onFinish={handleFinish} />
      <Navbar />
      <main className={`main ${ready ? "ready" : ""}`}>
        <Hero ready={ready} />
        <Work />
        <Contact />
      </main>
    </>
  );
}
