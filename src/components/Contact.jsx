import AnimatedTitle from "./AnimatedTitle";
import { fireCelebration } from "../utils/confetti";

const Contact = () => {
  return (
    <div id="contact" className="my-20 min-h-96 w-screen px-10">
      <div
        className="relative rounded-2xl py-24 text-blue-50 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #07000f 0%, #1a0033 50%, #050e20 100%)" }}
      >
        {/* Glow effects */}
        <div
          className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.25) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -right-20 bottom-0 w-96 h-96 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(79,183,221,0.15) 0%, transparent 70%)",
          }}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative flex flex-col items-center text-center z-10">
          <p className="mb-10 font-general text-[10px] uppercase tracking-widest text-violet-400">
            Let's Build Together
          </p>

          <AnimatedTitle
            title="got a pro<b>j</b>ect? <br /> let's m<b>a</b>ke it <br /> happ<b>e</b>n."
            className="special-font !md:text-[6.2rem] w-full font-zentry !text-5xl !font-black !leading-[.9]"
          />

          <div className="mt-12 flex flex-col sm:flex-row gap-4 items-center">
            <a
              href="https://mail.google.com/mail/?view=cm&to=eshivpandey18@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={fireCelebration}
              className="cursor-pointer overflow-hidden rounded-full bg-violet-600 px-7 py-3 font-general text-xs uppercase text-white hover:bg-violet-500 transition-colors duration-300"
            >
              eshivpandey18@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/eshiv-pandey18/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer overflow-hidden rounded-full px-7 py-3 font-general text-xs uppercase text-white hover:bg-white/20 transition-colors duration-300"
              style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              LinkedIn Profile
            </a>
          </div>

          {/* Quick info row */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-xs font-general uppercase tracking-widest text-white/30">
            <span>📍 New Delhi, India</span>
            <span>📞 +91 82796 28207</span>
            <span>🎓 Delhi University · 2023–2027</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
