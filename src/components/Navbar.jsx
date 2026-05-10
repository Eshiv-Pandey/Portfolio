import clsx from "clsx";
import gsap from "gsap";
import { useWindowScroll } from "react-use";
import { useEffect, useRef, useState } from "react";

const navItems = ["About", "Experience", "Projects", "Skills", "Contact"];

const NavBar = () => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const audioElementRef = useRef(null);
  const navContainerRef = useRef(null);

  const { y: currentScrollY } = useWindowScroll();
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  useEffect(() => {
    if (!audioElementRef.current) return;
    if (isAudioPlaying) {
      audioElementRef.current.play().catch(() => {});
    } else {
      audioElementRef.current.pause();
    }
  }, [isAudioPlaying]);

  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisible(true);
      navContainerRef.current.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      setIsNavVisible(false);
      navContainerRef.current.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      setIsNavVisible(true);
      navContainerRef.current.classList.add("floating-nav");
    }
    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.2,
    });
  }, [isNavVisible]);

  // Close mobile menu when scrolling
  useEffect(() => {
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentScrollY]);

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6"
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          {/* Logo */}
          <div className="flex items-center gap-7">
            <a href="#" className="flex items-center justify-center w-10 h-10 rounded-full overflow-hidden select-none border-2 border-violet-500">
              <img
                src="/img/Eshiv_Pandey.jpeg"
                alt="Eshiv Pandey"
                className="w-full h-full object-cover"
              />
            </a>
          </div>

          {/* Nav links + audio */}
          <div className="flex h-full items-center">
            {/* Desktop nav links */}
            <div className="hidden md:block">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.toLowerCase()}`}
                  className="nav-hover-btn"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Audio indicator */}
            <button
              onClick={toggleAudioIndicator}
              className="ml-6 md:ml-10 flex items-center space-x-0.5"
              aria-label="Toggle ambient audio"
            >
              <audio ref={audioElementRef} className="hidden" src="/audio/loop.mp3" loop />
              {[1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className={clsx("indicator-line", { active: isIndicatorActive })}
                  style={{ animationDelay: `${bar * 0.1}s` }}
                />
              ))}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="ml-4 md:hidden flex flex-col items-center justify-center gap-1.5 w-8 h-8"
              aria-label="Toggle mobile menu"
            >
              <span
                className={clsx(
                  "block h-0.5 w-5 rounded-full bg-blue-50 transition-all duration-300 origin-center",
                  isMobileMenuOpen && "rotate-45 translate-y-[4px]"
                )}
              />
              <span
                className={clsx(
                  "block h-0.5 w-5 rounded-full bg-blue-50 transition-all duration-300",
                  isMobileMenuOpen && "opacity-0 scale-0"
                )}
              />
              <span
                className={clsx(
                  "block h-0.5 w-5 rounded-full bg-blue-50 transition-all duration-300 origin-center",
                  isMobileMenuOpen && "-rotate-45 -translate-y-[4px]"
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile nav dropdown */}
      <div
        className={clsx(
          "md:hidden absolute top-full left-0 right-0 mt-2 mx-4 overflow-hidden rounded-2xl transition-all duration-400 ease-in-out",
          isMobileMenuOpen
            ? "max-h-[400px] opacity-100 pointer-events-auto"
            : "max-h-0 opacity-0 pointer-events-none"
        )}
        style={{
          background: "rgba(10, 0, 20, 0.9)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="flex flex-col py-4">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-6 py-3.5 font-general text-sm uppercase tracking-wider text-blue-50/70 hover:text-blue-50 hover:bg-white/5 transition-all duration-200"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NavBar;