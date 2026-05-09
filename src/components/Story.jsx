import AnimatedTitle from "./AnimatedTitle";
import { fireRocketConfetti } from "../utils/confetti";

const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "VentureLync",
    type: "Founding Engineer · Remote",
    period: "Feb 2026 – May 2026",
    bullets: [
      "Founding Engineer at an early-stage startup, part of the initial team alongside the founder and tech lead, building the platform from the ground up.",
      "Owned end-to-end development using Next.js + Supabase, shipping authentication, dashboards, and investor-founder workflows.",
      "Built Lync Terminal from scratch: modular analytics system with custom portfolio dashboards for deal-flow tracking.",
      "Integrated Razorpay, HubSpot, Zoho Books, and GitHub to enable payments visibility, CRM automation, and financial tracking.",
    ],
    accent: "#7c3aed",
  },
  {
    role: "Software Engineer Intern",
    company: "PandainUniv",
    type: "Application Tracker · Stealth Startup · Remote",
    period: "Jul 2025 – Oct 2025",
    bullets: [
      "Early-stage 8-member startup; independently designed, developed, and deployed an end-to-end real-time university application tracking feature.",
      "Built React.js frontend with serverless AWS stack: AppSync, GraphQL, Lambda, and DynamoDB.",
      "Established CI/CD pipeline via AWS Amplify, automating deployments with real-time data sync.",
      "Optimised DynamoDB schemas and GraphQL queries, improving backend performance by over 30%.",
    ],
    accent: "#4fb7dd",
  },
];

const ExperienceCard = ({ role, company, type, period, bullets, accent }) => (
  <div
    className="relative rounded-2xl overflow-hidden border border-white/10 p-8 md:p-10"
    style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(12px)" }}
  >
    <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl" style={{ background: accent }} />

    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-6">
      <div>
        <h3 className="text-white font-bold text-xl md:text-2xl font-circular-web">{role}</h3>
        <p className="font-general text-sm uppercase tracking-widest mt-1" style={{ color: accent }}>
          {company}
        </p>
        <p className="text-white/40 text-xs mt-1 font-general">{type}</p>
      </div>
      <span
        className="self-start px-4 py-1.5 rounded-full text-xs font-general uppercase tracking-wider border border-white/10 text-white/50 whitespace-nowrap"
        style={{ background: "rgba(255,255,255,0.05)" }}
      >
        {period}
      </span>
    </div>

    <ul className="space-y-3">
      {bullets.map((b, i) => (
        <li key={i} className="flex gap-3 text-sm text-white/60 font-circular-web leading-relaxed">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: accent }} />
          {b}
        </li>
      ))}
    </ul>
  </div>
);

const Story = () => (
  <div
    id="experience"
    className="relative w-screen text-blue-50 overflow-hidden"
    style={{ background: "linear-gradient(180deg, #000000 0%, #0a0015 60%, #000000 100%)" }}
  >
    {/* Top glow */}
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
      style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.18) 0%, transparent 70%)" }}
    />

    <div className="relative flex flex-col items-center py-20 px-5 md:px-10 max-w-5xl mx-auto">

      {/* Section label */}
      <p className="font-general text-xs uppercase tracking-widest opacity-50 mb-4">Work Experience</p>

      <AnimatedTitle
        title="wh<b>e</b>re I've <br /> b<b>u</b>ilt things"
        containerClass="pointer-events-none relative z-20 mix-blend-difference mb-16"
      />

      {/* Experience cards */}
      <div className="w-full space-y-8">
        {experiences.map((exp, i) => (
          <ExperienceCard key={i} {...exp} />
        ))}
      </div>

      {/* ── Terminal card ── Rendered DIRECTLY, NOT inside story-img-mask ── */}
      <div className="w-full mt-16 flex flex-col lg:flex-row gap-8 items-start">

        {/* Terminal */}
        <div
          className="flex-1 rounded-2xl overflow-hidden border border-white/10"
          style={{ background: "#0d0d14", boxShadow: "0 0 60px rgba(124,58,237,0.2)" }}
        >
          {/* Title bar */}
          <div
            className="flex items-center gap-2 px-4 py-3 border-b border-white/8"
            style={{ background: "#16161f" }}
          >
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
            <div className="w-3 h-3 rounded-full bg-green-400/70" />
            <span className="ml-3 text-xs text-white/30 font-general">eshiv@portfolio ~ </span>
          </div>

          {/* Body */}
          <div className="p-6 font-mono text-sm leading-relaxed space-y-1">
            <p className="text-green-400">$ whoami</p>
            <p className="text-white/70 pb-2">Eshiv Pandey | Full Stack Developer</p>

            <p className="text-green-400">$ cat experience.txt</p>
            <p className="text-violet-300">→ VentureLync · Founding Engineer · 2026</p>
            <p className="text-violet-300 pb-2">→ PandainUniv · SWE Intern · 2025</p>

            <p className="text-green-400">$ cat achievements.txt</p>
            <p className="text-yellow-300">🏆 Google Cloud AI Hackathon Finalist (57k+ registrants)</p>
            <p className="text-yellow-300 pb-2">🥇 IEEE AI-War Hackathon Winner</p>

            <p className="text-green-400">$ echo $STATUS</p>
            <p className="text-cyan-300">
              Open to opportunities ✓<span className="animate-pulse">_</span>
            </p>
          </div>
        </div>

        {/* Right side text + CTA */}
        <div className="lg:w-72 flex flex-col justify-center gap-6 pt-4">
          <p className="font-circular-web text-violet-50 opacity-80 leading-relaxed">
            From AWS-powered serverless backends to React dashboards, I ship end-to-end across the full stack.
          </p>
          <div className="flex flex-col gap-3">
            <a
              href="https://mail.google.com/mail/?view=cm&to=eshivpandey18@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={fireRocketConfetti}
              className="text-center px-6 py-3 rounded-full border border-violet-400/50 text-violet-300 text-xs font-general uppercase tracking-wider hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all duration-300"
            >
              Hire Me
            </a>
            <a
              href="https://www.linkedin.com/in/eshiv-pandey18/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-center px-6 py-3 rounded-full border border-white/15 text-white/40 text-xs font-general uppercase tracking-wider hover:border-white/40 hover:text-white/80 transition-all duration-300"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

    </div>
  </div>
);

export default Story;
