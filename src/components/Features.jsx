import { useState, useRef } from "react";
import { TiLocationArrow } from "react-icons/ti";

/* ---- BENTO TILT ---- */
export const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!itemRef.current) return;
    const { left, top, width, height } = itemRef.current.getBoundingClientRect();
    const tiltX = ((e.clientY - top) / height - 0.5) * 5;
    const tiltY = ((e.clientX - left) / width - 0.5) * -5;
    setTransformStyle(
      `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95,.95,.95)`
    );
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTransformStyle("")}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

/* ---- BENTO CARD ---- */
/* titleSize: "lg" (default hero cards) | "sm" (compact right-column cards) */
export const BentoCard = ({ gradient, title, description, tags = [], link, titleSize = "lg" }) => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const btnRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const titleClass =
    titleSize === "sm"
      ? "font-zentry font-black uppercase leading-none text-2xl md:text-3xl"
      : "bento-title special-font leading-none";

  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: gradient }}>
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content — stacks from top, button follows tags directly */}
      <div className="relative z-20 flex flex-col p-6 text-blue-50">
        <h1 className={`${titleClass} text-white`}>{title}</h1>
        {description && (
          <p className="mt-3 text-xs md:text-sm opacity-80 font-circular-web leading-relaxed">
            {description}
          </p>
        )}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="px-2 py-1 text-[10px] uppercase tracking-wider rounded-full border border-white/20 bg-white/10 text-white/70"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {link && (
          <div className="mt-6">
            <div
              ref={btnRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setHoverOpacity(1)}
              onMouseLeave={() => setHoverOpacity(0)}
              className="border-hsla relative z-30 inline-flex w-fit cursor-pointer items-center gap-1 overflow-hidden rounded-full bg-black px-5 py-2 text-xs uppercase"
              onClick={() => window.open(link, "_blank")}
            >
              <div
                className="pointer-events-none absolute -inset-px transition duration-300"
                style={{
                  opacity: hoverOpacity,
                  background: `radial-gradient(120px circle at ${cursorPos.x}px ${cursorPos.y}px, #656fe288, #00000026)`,
                }}
              />
              <TiLocationArrow className="relative z-30 text-white text-xl" />
              <p className="relative text-white z-30">View Project</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---- PROJECTS SECTION ---- */
const Features = () => (
  <section id="projects" className="bg-black pb-20 sm:pb-40">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

      {/* Section header */}
      <div className="py-16 sm:py-24">
        <p className="font-circular-web text-base sm:text-lg text-blue-50">Major Projects</p>
        <p className="mt-1 max-w-md font-circular-web text-sm sm:text-base text-blue-50 opacity-50">
          End-to-end systems spanning web platforms, cloud infrastructure, and multimodal AI.
        </p>
      </div>

      {/* ── Row 1: DevNest — full-width hero card ── */}
      <BentoTilt className="border-hsla w-full overflow-hidden rounded-xl mb-4 sm:mb-6">
        {/*
          Desktop: landscape card — title left, description right
          Mobile: stacked naturally
        */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1a0533 0%, #2d1065 50%, #0d1f4a 100%)",
            minHeight: "260px",
          }}
        >
          {/* Noise */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }}
          />
          {/* Two-column on md+, stacked on mobile */}
          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10 p-6 md:p-10">
            {/* Left: title */}
            <div className="md:w-2/5 shrink-0">
              <p className="font-general text-[10px] uppercase tracking-[0.3em] text-violet-400 mb-3">Featured Project</p>
              <h1 className="bento-title special-font text-white leading-none">
                Dev<b>N</b>est
              </h1>
            </div>
            {/* Right: description + tags */}
            <div className="md:w-3/5">
              <p className="text-sm md:text-base opacity-80 font-circular-web text-blue-50 leading-relaxed">
                Full-stack, role-based developer collaboration platform. Secure REST APIs with JWT auth, content moderation, and an AI-driven mentor module that generates personalised learning roadmaps.
              </p>
              <div className="flex flex-wrap gap-2 mt-5">
                {["React.js", "Node.js", "Express", "MongoDB", "JWT", "AI Mentorship"].map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 text-[10px] uppercase tracking-wider rounded-full border border-white/20 bg-white/10 text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </BentoTilt>

      {/* ── Row 2: Lync Terminal (left tall) + right column (2 stacked) ── */}
      <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-stretch mb-4 sm:mb-6">

        {/* Lync Terminal — stretches to match right column height */}
        <BentoTilt className="bento-tilt_1 w-full lg:w-[48%] overflow-hidden rounded-xl">
          <BentoCard
            gradient="linear-gradient(135deg, #001a3a 0%, #003070 60%, #001830 100%)"
            title={<>Lync<br /><b>T</b>erminal</>}
            description="Built from scratch as founding engineer at VentureLync. Modular analytics system with custom dashboards for deal-flow tracking. Integrated Razorpay, HubSpot, Zoho Books & GitHub."
            tags={["Next.js", "Supabase", "HubSpot", "Razorpay", "Zoho"]}
            link="https://the-lync-terminal-jx6r.vercel.app/"
          />
        </BentoTilt>

        {/* Right column — drives the row height */}
        <div className="flex flex-col gap-4 sm:gap-6 w-full lg:w-[52%]">

          {/* Multimodal AI — flex-1 so both cards share height equally */}
          <BentoTilt className="bento-tilt_1 w-full overflow-hidden rounded-xl">
            <BentoCard
              titleSize="sm"
              gradient="linear-gradient(135deg, #0f1f0a 0%, #1a3d10 60%, #0a2208 100%)"
              title={<>Multimodal AI</>}
              description="Hateful meme classifier fusing BERT embeddings + ResNet features with asymmetric attention. Achieved 0.65 AUROC on Facebook AI's Hateful Memes benchmark."
              tags={["PyTorch", "BERT", "ResNet", "Attention", "Python"]}
              link="https://drive.google.com/file/d/17zlQXMry0LQ8-sjcCP1LUtEnZg_vHj2M/view"
            />
          </BentoTilt>

          {/* AWS Serverless — flex-1 so both cards share height equally */}
          <BentoTilt className="bento-tilt_1 w-full overflow-hidden rounded-xl">
            <BentoCard
              titleSize="sm"
              gradient="linear-gradient(135deg, #1a0a00 0%, #3d1f00 60%, #1a0e00 100%)"
              title={<>AWS Serverless</>}
              description="Real-time university application tracker built at PandainUniv. Serverless stack with AppSync + GraphQL + Lambda + DynamoDB. 30%+ backend perf improvement."
              tags={["React.js", "AppSync", "GraphQL", "Lambda", "DynamoDB", "Amplify"]}
            />
          </BentoTilt>
        </div>
      </div>

      {/* ── Row 3: Achievements + GitHub CTA ── */}
      <div className="flex flex-col gap-4 sm:gap-6 sm:flex-row">

        {/* Achievements */}
        <BentoTilt className="bento-tilt_2 w-full sm:flex-1 overflow-hidden rounded-xl">
          <div
            className="flex flex-col justify-between gap-6 p-6"
            style={{
              minHeight: "200px",
              background: "linear-gradient(135deg, #2d0a5a 0%, #4a1090 100%)",
            }}
          >
            <h1 className="font-zentry font-black uppercase text-2xl md:text-3xl text-white leading-none">
              Ach<b>i</b>evements
            </h1>
            <div className="space-y-3">
              <p className="text-xs text-white/70 font-circular-web leading-relaxed">
                🏆 <strong className="text-white">Finalist</strong>, Google Cloud Agentic AI Day Hackathon 2025
                <span className="block text-white/50 mt-0.5">Top team · 700+ teams · 57,000+ registrations</span>
              </p>
              <p className="text-xs text-white/70 font-circular-web leading-relaxed">
                🥇 <strong className="text-white">Winner</strong>, Astraaya 1.0 IEEE AI-War Hackathon
                <span className="block text-white/50 mt-0.5">Led 3-member team to 1st position</span>
              </p>
            </div>
          </div>
        </BentoTilt>

        {/* GitHub CTA */}
        <BentoTilt className="bento-tilt_2 w-full sm:w-64 md:w-72 overflow-hidden rounded-xl shrink-0">
          <div
            className="flex flex-col justify-between p-6 cursor-pointer"
            style={{
              minHeight: "200px",
              background: "linear-gradient(135deg, #5b21b6 0%, #7c3aed 50%, #a78bfa 100%)",
            }}
            onClick={() => window.open("https://github.com/Eshiv-Pandey", "_blank")}
          >
            <h1 className="font-zentry font-black uppercase text-2xl md:text-3xl text-white leading-none">
              More on<br />GitHub
            </h1>
            <TiLocationArrow
              className="self-end text-white hover:scale-110 transition-transform duration-200"
              style={{ fontSize: "3rem" }}
            />
          </div>
        </BentoTilt>
      </div>

    </div>
  </section>
);

export default Features;
