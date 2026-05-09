import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import {
  SiJavascript, SiTypescript, SiPython, SiCplusplus, SiHtml5, SiCss3,
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiTailwindcss,
  SiTensorflow, SiPytorch, SiScikitlearn, SiPandas, SiNumpy,
  SiMongodb, SiAmazondynamodb, SiPostgresql, SiSupabase,
  SiAmazonwebservices, SiDocker, SiKubernetes, SiGit, SiGithub,
  SiGraphql, SiVercel, SiVite, SiFigma,
} from "react-icons/si";
import { TiLocationArrow } from "react-icons/ti";
import { FaFileAlt } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const RESUME_URL = "https://drive.google.com/file/d/14WUbJ22n7jn2jusZoh7yVuqfA8ilSzuO/view?usp=sharing";

/* ─── skill data with icons ─── */
const skillRows = [
  {
    label: "Languages & Core",
    color: "#a78bfa",
    direction: "left",
    skills: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "C++", icon: SiCplusplus, color: "#00599C" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#1572B6" },
      { name: "SQL", icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    label: "Frameworks & Libraries",
    color: "#4fb7dd",
    direction: "right",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express", icon: SiExpress, color: "#ffffff" },
      { name: "TailwindCSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
      { name: "GSAP", icon: SiVercel, color: "#88CE02" },
    ],
  },
  {
    label: "AI / ML & Data",
    color: "#22c55e",
    direction: "left",
    skills: [
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
      { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
      { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
      { name: "Pandas", icon: SiPandas, color: "#150458" },
      { name: "NumPy", icon: SiNumpy, color: "#013243" },
    ],
  },
  {
    label: "Cloud, DevOps & Databases",
    color: "#f59e0b",
    direction: "right",
    skills: [
      { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "DynamoDB", icon: SiAmazondynamodb, color: "#4053D6" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
      { name: "GraphQL", icon: SiGraphql, color: "#E10098" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff" },
    ],
  },
];

/* ─── single skill chip ─── */
const SkillChip = ({ name, icon: Icon, color }) => (
  <div
    className="skill-chip group relative flex items-center gap-3 px-5 py-3 rounded-2xl border border-white/8 cursor-default select-none shrink-0"
    style={{ background: "rgba(255,255,255,0.03)" }}
  >
    {/* Hover glow */}
    <div
      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      style={{ background: `radial-gradient(circle at 30% 50%, ${color}25 0%, transparent 70%)` }}
    />
    <Icon className="text-xl relative z-10 transition-transform duration-300 group-hover:scale-125" style={{ color }} />
    <span className="text-sm text-white/70 font-general relative z-10 whitespace-nowrap group-hover:text-white transition-colors duration-300">
      {name}
    </span>
  </div>
);

/* ─── animated marquee row ─── */
const MarqueeRow = ({ skills, direction, label, color, index }) => {
  const rowRef = useRef(null);

  useGSAP(() => {
    if (!rowRef.current) return;
    gsap.fromTo(
      rowRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  });

  // Duplicate skills for seamless loop
  const doubled = [...skills, ...skills, ...skills];

  return (
    <div ref={rowRef} className="mb-10" style={{ opacity: 0 }}>
      {/* Row label */}
      <div className="flex items-center gap-3 mb-4 px-1">
        <div className="w-2 h-2 rounded-full" style={{ background: color }} />
        <p className="font-general text-[10px] uppercase tracking-[0.3em]" style={{ color }}>
          {label}
        </p>
        <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${color}40, transparent)` }} />
      </div>

      {/* Scrolling marquee */}
      <div className="overflow-hidden relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #0a0010, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #0a0010, transparent)" }} />

        <div
          className={`flex gap-4 ${direction === "left" ? "marquee-left" : "marquee-right"}`}
          style={{ width: "max-content" }}
        >
          {doubled.map((skill, i) => (
            <SkillChip key={`${skill.name}-${i}`} {...skill} />
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── MAIN SKILLS COMPONENT ─── */
const Skills = () => {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);

  useGSAP(() => {
    // Animate stats
    gsap.fromTo(
      ".stat-item",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-screen overflow-hidden py-28 px-5 md:px-16"
      style={{ background: "#0a0010" }}
    >
      {/* Background effects */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(79,183,221,0.08) 0%, transparent 70%)" }}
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

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="font-general text-[10px] uppercase tracking-[0.35em] text-violet-400 mb-3">
              Technical Arsenal
            </p>
            <h2 className="font-zentry text-4xl md:text-6xl font-black uppercase text-white leading-none">
              Tech<br /><span style={{ color: "#7c3aed" }}>St<b>a</b>ck</span>
            </h2>
          </div>

          {/* Resume CTA */}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-7 py-3.5 rounded-full border border-violet-500/40 bg-violet-600/10 hover:bg-violet-600 text-violet-300 hover:text-white transition-all duration-400 font-general text-xs uppercase tracking-wider self-start md:self-auto"
          >
            <FaFileAlt className="text-base transition-transform duration-300 group-hover:scale-110" />
            View Resume
            <TiLocationArrow className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Stats strip */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {[
            { value: "30+", label: "Technologies" },
            { value: "6+", label: "Categories" },
            { value: "2+", label: "Years Coding" },
            { value: "10+", label: "Projects Built" },
          ].map((stat, i) => (
            <div
              key={i}
              className="stat-item text-center py-5 rounded-2xl border border-white/5 hover:border-white/15 transition-all duration-300"
              style={{ background: "rgba(255,255,255,0.02)", opacity: 0 }}
            >
              <p className="text-3xl md:text-4xl font-zentry font-black text-white mb-1">{stat.value}</p>
              <p className="text-[10px] font-general uppercase tracking-widest text-white/40">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Marquee skill rows */}
        {skillRows.map((row, i) => (
          <MarqueeRow key={i} index={i} {...row} />
        ))}

        {/* Bottom coursework section */}
        <div className="mt-8 pt-8 border-t border-white/5">
          <div className="flex items-center gap-3 mb-5 px-1">
            <div className="w-2 h-2 rounded-full" style={{ background: "#a78bfa" }} />
            <p className="font-general text-[10px] uppercase tracking-[0.3em] text-violet-400">
              Relevant Coursework
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {["Neural Networks", "Natural Language Processing", "Data Analytics", "Data Structures & Algorithms", "Computer Networks", "Machine Learning", "Operating Systems"].map((course, i) => (
              <span
                key={i}
                className="px-4 py-2 rounded-full text-xs text-white/50 font-general border border-white/8 hover:text-white/80 hover:border-violet-500/40 transition-all duration-300 cursor-default"
                style={{ background: "rgba(167,139,250,0.06)" }}
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
