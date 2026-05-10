import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import About from "./components/About";
import Hero from "./components/Hero";
import NavBar from "./components/Navbar";
import Features from "./components/Features";
import Story from "./components/Story";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const loaderRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    // Preload critical media: hero video + audio
    const heroVideo = document.createElement("video");
    heroVideo.src = "videos/hero1.mp4";
    heroVideo.muted = true;
    heroVideo.playsInline = true;
    heroVideo.preload = "auto";

    const audio = new Audio("/audio/loop.mp3");
    audio.preload = "auto";

    let videoReady = false;
    let audioReady = false;
    let timedOut = false;

    const tryReveal = () => {
      if (timedOut || (videoReady && audioReady)) {
        revealSite();
      }
    };

    const revealSite = () => {
      if (isLoaded) return;
      setIsLoaded(true);
    };

    heroVideo.addEventListener("canplaythrough", () => {
      videoReady = true;
      tryReveal();
    });

    audio.addEventListener("canplaythrough", () => {
      audioReady = true;
      tryReveal();
    });

    // Fallback timeout — don't block forever on slow connections
    const timeout = setTimeout(() => {
      timedOut = true;
      tryReveal();
    }, 6000);

    // Kick off loading
    heroVideo.load();
    audio.load();

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const tl = gsap.timeline();

    // Animate loader out
    tl.to(loaderRef.current, {
      opacity: 0,
      scale: 0.8,
      duration: 0.5,
      ease: "power2.in",
    });

    // Animate content in
    tl.fromTo(
      contentRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: "power3.out", clearProps: "all" },
      "-=0.2"
    );
  }, [isLoaded]);

  return (
    <>
      {/* ── PRELOADER ── */}
      <div
        ref={loaderRef}
        className="preloader-overlay"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#05000d",
          pointerEvents: isLoaded ? "none" : "auto",
        }}
      >
        {/* Three-body dot loader (already styled in index.css) */}
        <div className="three-body">
          <div className="three-body__dot" />
          <div className="three-body__dot" />
          <div className="three-body__dot" />
        </div>
        <p
          className="font-general"
          style={{
            marginTop: "1.5rem",
            fontSize: "0.65rem",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.3)",
          }}
        >
          Loading Experience
        </p>
      </div>

      {/* ── SITE CONTENT ── */}
      <main
        ref={contentRef}
        className="relative min-h-screen w-screen overflow-x-hidden"
        style={{ opacity: 0 }}
      >
        <NavBar />
        <Hero />
        <About />
        <Features />
        <Story />
        <Skills />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default App;