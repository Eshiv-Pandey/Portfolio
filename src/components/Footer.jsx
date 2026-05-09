import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { SiLeetcode, SiCodeforces } from "react-icons/si";

const socialLinks = [
  { href: "https://www.linkedin.com/in/eshiv-pandey18/", icon: <FaLinkedin />, label: "LinkedIn" },
  { href: "https://github.com/Eshiv-Pandey", icon: <FaGithub />, label: "GitHub" },
  { href: "https://leetcode.com/u/Eshiv_Pandey/", icon: <SiLeetcode />, label: "LeetCode" },
  { href: "https://codeforces.com/profile/Eshiv_Pandey18", icon: <SiCodeforces />, label: "Codeforces" },
  { href: "https://mail.google.com/mail/?view=cm&to=eshivpandey18@gmail.com", icon: <FaEnvelope />, label: "Email" },
];

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const Footer = () => {
  return (
    <footer className="relative w-screen overflow-hidden" style={{ background: "#05000d" }}>
      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 70%)" }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Separator line with glow */}
      <div className="relative">
        <div className="h-px w-full" style={{ background: "linear-gradient(to right, transparent, rgba(124,58,237,0.4) 30%, rgba(79,183,221,0.3) 70%, transparent)" }} />
      </div>

      {/* Main footer content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-14">

          {/* Brand column */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-violet-500/50">
                <img
                  src="/img/Eshiv_Pandey.jpeg"
                  alt="Eshiv Pandey"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-zentry text-lg font-bold text-white uppercase">Eshiv Pandey</p>
                <p className="text-[10px] font-general uppercase tracking-widest text-violet-400">
                  Full Stack Developer
                </p>
              </div>
            </div>
            <p className="text-sm font-circular-web text-white/40 leading-relaxed max-w-xs">
              Building products that matter, from scalable cloud platforms to intelligent multimodal systems.
            </p>
          </div>

          {/* Quick links column */}
          <div className="flex flex-col gap-4">
            <p className="font-general text-[10px] uppercase tracking-[0.3em] text-violet-400 mb-1">
              Quick Links
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {navLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="text-sm font-general text-white/35 hover:text-white transition-colors duration-300 uppercase tracking-wider"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect column */}
          <div className="flex flex-col gap-4">
            <p className="font-general text-[10px] uppercase tracking-[0.3em] text-violet-400 mb-1">
              Connect
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex items-center justify-center w-10 h-10 rounded-xl border border-white/8 text-white/40 hover:text-white hover:border-violet-500/50 hover:bg-violet-600/10 transition-all duration-300 text-lg"
                >
                  {link.icon}
                </a>
              ))}
            </div>
            <p className="text-xs font-general text-white/25 mt-2">
              eshivpandey18@gmail.com
            </p>
            <p className="text-xs font-general text-white/25">
              New Delhi, India
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-general text-white/20 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Eshiv Pandey. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-general text-white uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-green-300/60 animate-pulse" />
            Open to opportunities
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;