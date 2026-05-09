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
export const BentoCard = ({ gradient, title, description, tags = [], link }) => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const btnRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div className="relative size-full overflow-hidden" style={{ background: gradient }}>
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-20 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className="mt-3 max-w-64 text-xs md:text-sm opacity-80 font-circular-web leading-relaxed">
              {description}
            </p>
          )}
          {/* Tech tags */}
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
        </div>

        {link && (
          <div
            ref={btnRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setHoverOpacity(1)}
            onMouseLeave={() => setHoverOpacity(0)}
            className="border-hsla relative z-30 flex w-fit cursor-pointer items-center gap-1 overflow-hidden rounded-full bg-black px-5 py-2 text-xs uppercase text-white/20"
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
        )}
      </div>
    </div>
  );
};

/* ---- PROJECTS SECTION ---- */
const Features = () => (
  <section id="projects" className="bg-black pb-52">
    <div className="container mx-auto px-3 md:px-10">
      <div className="px-5 py-32">
        <p className="font-circular-web text-lg text-blue-50">Major Projects</p>
        <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
          End-to-end systems spanning web platforms, cloud infrastructure, and multimodal AI.
        </p>
      </div>

      {/* Big card - DevNest */}
      <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
        <BentoCard
          gradient="linear-gradient(135deg, #1a0533 0%, #2d1065 50%, #0d1f4a 100%)"
          title={<>Dev<b>N</b>est</>}
          description="Full-stack, role-based developer collaboration platform. Secure REST APIs with JWT auth, content moderation, and an AI-driven mentor module that generates personalised learning roadmaps."
          tags={["React.js", "Node.js", "Express", "MongoDB", "JWT", "AI Mentorship"]}
        />
      </BentoTilt>

      {/* Grid */}
      <div className="grid h-[135vh] w-full grid-cols-2 grid-rows-3 gap-7">
        {/* Lync Terminal */}
        <BentoTilt className="bento-tilt_1 row-span-2">
          <BentoCard
            gradient="linear-gradient(135deg, #001a3a 0%, #003070 60%, #001830 100%)"
            title={<>Lync<br /><b>T</b>erminal</>}
            description="Built from scratch as founding engineer at VentureLync. Modular analytics system with custom dashboards for deal-flow tracking. Integrated Razorpay, HubSpot, Zoho Books & GitHub."
            tags={["Next.js", "Supabase", "HubSpot", "Razorpay", "Zoho"]}
          />
        </BentoTilt>

        {/* Hateful Meme Detection */}
        <BentoTilt className="bento-tilt_1">
          <BentoCard
            gradient="linear-gradient(135deg, #0f1f0a 0%, #1a3d10 60%, #0a2208 100%)"
            title={<>Multi<b>m</b>odal<br />AI</>}
            description="Hateful meme classifier fusing BERT embeddings + ResNet features with asymmetric attention. Achieved 0.65 AUROC on Facebook AI's Hateful Memes benchmark."
            tags={["PyTorch", "BERT", "ResNet", "Attention", "Python"]}
            link="https://drive.google.com/file/d/17zlQXMry0LQ8-sjcCP1LUtEnZg_vHj2M/view"
          />
        </BentoTilt>

        {/* AWS Serverless */}
        <BentoTilt className="bento-tilt_1">
          <BentoCard
            gradient="linear-gradient(135deg, #1a0a00 0%, #3d1f00 60%, #1a0e00 100%)"
            title={<>AWS<br /><b>S</b>erverless</>}
            description="Real-time university application tracker built at PandainUniv. Serverless stack with AppSync + GraphQL + Lambda + DynamoDB. 30%+ backend perf improvement."
            tags={["React.js", "AppSync", "GraphQL", "Lambda", "DynamoDB", "Amplify"]}
          />
        </BentoTilt>

        {/* Achievements card */}
        <BentoTilt className="bento-tilt_2">
          <div className="relative z-20 flex size-full flex-col justify-between p-5"
            style={{ background: "linear-gradient(135deg, #2d0a5a 0%, #4a1090 100%)" }}>
            <h1 className="bento-title special-font max-w-64 text-white">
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

        {/* CTA card */}
        <BentoTilt className="bento-tilt_2">
          <div className="relative z-20 flex size-full flex-col justify-between bg-violet-300 p-5">
            <h1 className="bento-title special-font max-w-64 text-black">
              M<b>o</b>re on <b>G</b>itHub
            </h1>
            <TiLocationArrow
              className="self-end text-black cursor-pointer"
              style={{ fontSize: "4rem" }}
              onClick={() => window.open("https://github.com/Eshiv-Pandey", "_blank")}
            />
          </div>
        </BentoTilt>
      </div>
    </div>
  </section>
);

export default Features;
