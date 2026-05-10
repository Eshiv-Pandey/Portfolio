import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { TiLocationArrow } from "react-icons/ti";
import { fireRocketConfetti } from "../utils/confetti";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  useGSAP(() => {
    gsap.set("#hero-frame", {
      clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
      borderRadius: "0% 0% 40% 10%",
    });

    gsap.from("#hero-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#hero-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });

    gsap.from(".hero-reveal", {
      opacity: 0,
      y: 50,
      stagger: 0.12,
      duration: 1,
      ease: "power3.out",
      delay: 0.3,
    });
  });

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden overflow-y-hidden">
      <div
        id="hero-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75"
      >
        {/* Background video */}
        <video
          src="videos/hero1.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute left-0 top-0 size-full object-cover object-center"
        />

        {/* Dark overlay so text is readable */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to right, rgba(5,0,15,0.82) 0%, rgba(5,0,15,0.55) 55%, rgba(0,0,0,0.1) 100%)" }}
        />

        {/* Bottom-right watermark inside frame */}
        <h1
          className="special-font hero-heading-sm absolute bottom-5 right-5 z-40 select-none pointer-events-none"
          style={{ color: "rgba(223,223,240,0.15)" }}
        >
          Dev<b>e</b>loper
        </h1>

        {/* Main text */}
        <div className="absolute left-0 top-0 z-40 size-full pointer-events-none flex flex-col">
          <div className="mt-20 sm:mt-24 px-4 sm:px-10 pb-16 sm:pb-24">
            <p className="hero-reveal font-general text-[8px] sm:text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.35em] text-violet-400 mb-2 sm:mb-3">
              Full Stack Developer &nbsp;·&nbsp; AI / ML Enthusiast
            </p>

            <h1 className="hero-reveal special-font hero-heading-name text-blue-75 leading-none">
              Esh<b>i</b>v
            </h1>
            <h1
              className="hero-reveal special-font hero-heading-name text-blue-75 leading-none"
              style={{ marginTop: "-0.15em" }}
            >
              Pan<b>d</b>ey
            </h1>

            <p className="hero-reveal mb-6 sm:mb-8 max-w-sm font-circular-web text-blue-100 opacity-80 mt-4 sm:mt-5 text-xs sm:text-sm leading-relaxed">
              Building products that matter, from scalable cloud platforms to intelligent multimodal systems.
              <br />
              <span className="opacity-60">B.Tech ECE + Minor AI&nbsp;&amp;&nbsp;ML @ University of Delhi</span>
            </p>

            {/* pointer-events-auto so anchors inside the no-pointer-events parent are clickable */}
            <div className="hero-reveal flex gap-3 sm:gap-4 flex-col sm:flex-row pointer-events-auto">
              <a
                href="#projects"
                className="group relative z-10 flex-center gap-1 cursor-pointer overflow-hidden rounded-full bg-violet-600 px-5 sm:px-7 py-2.5 sm:py-3 font-general text-[10px] sm:text-xs uppercase text-white transition-all duration-300 hover:bg-violet-500"
              >
                <TiLocationArrow className="text-base" />
                View Projects
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&to=eshivpandey18@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={fireRocketConfetti}
                className="group relative z-10 cursor-pointer overflow-hidden rounded-full px-5 sm:px-7 py-2.5 sm:py-3 font-general text-[10px] sm:text-xs uppercase text-white text-center transition-all duration-300 hover:bg-white/20"
                style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Below-frame echo text */}
      <h1
        className="special-font hero-heading-sm absolute bottom-5 right-5 select-none pointer-events-none"
        style={{ color: "#000000" }}
      >
        Dev<b>e</b>loper
      </h1>
    </div>
  );
};

export default Hero;
