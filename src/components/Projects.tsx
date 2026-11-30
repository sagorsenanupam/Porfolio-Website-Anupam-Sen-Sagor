import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { ExternalLink, Github, FileText, Image as ImageIcon, Layers, Sparkles } from "lucide-react";

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: "all" | "ai_ml" | "fullstack" | "robotics" | "research";
  categoryLabel: string;
  description: string;
  highlights: string[];
  techStack: string[];
  image?: string; // Path to your image, e.g. "/projects/cpsi.png"
  demoUrl?: string;
  githubUrl?: string;
  paperUrl?: string;
  featured?: boolean;
};

// ----------------------------------------------------------------------
// EDIT / ADD YOUR PROJECTS HERE:
// Put your image files in the "public/projects/" directory (or any URL)
// and set the `image` field below to "/projects/your-image.png"
// ----------------------------------------------------------------------
export const projectsData: Project[] = [
  {
    id: "cpsi-research",
    title: "Climate Pattern Shift Index (CPSI)",
    subtitle: "ML Metric for Annual Temperature Profile Instability",
    category: "research",
    categoryLabel: "Research & ML",
    description:
      "A machine learning-driven methodology and metric designed to quantify temporal instability and shifting thermal trends across multi-decade meteorological datasets.",
    highlights: [
      "Accepted at FTNCT-08 International Conference (Procedia Computer Science)",
      "Engineered feature extraction pipelines for seasonal time-series temperature analysis",
      "Integrated explainability frameworks (SHAP / LIME) to validate model decisions",
    ],
    techStack: ["Python", "Machine Learning", "Explainable AI", "Time-Series", "Pandas", "Scikit-Learn"],
    image: "", // <-- Add your image here, e.g.: "/projects/cpsi.png"
    paperUrl: "https://www.sciencedirect.com/science/article/pii/S1877050926015103?via%3Dihub",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "xai-vision",
    title: "Explainable Computer Vision Platform",
    subtitle: "Multimodal Deep Learning & Visual Attention System",
    category: "ai_ml",
    categoryLabel: "Computer Vision / XAI",
    description:
      "Advanced deep learning pipeline providing visual explanations (Grad-CAM, saliency maps) alongside real-time object classification and semantic segmentation.",
    highlights: [
      "Real-time inference pipeline with bounding box and attention overlay streaming",
      "Explainable AI diagnostics highlighting critical decision regions in input imagery",
      "Optimized latency for edge and local GPU environments",
    ],
    techStack: ["PyTorch", "OpenCV", "Grad-CAM", "Computer Vision", "Python", "FastAPI"],
    image: "", // <-- Add your image here, e.g.: "/projects/vision.png"
    githubUrl: "https://github.com",
    demoUrl: "",
    featured: true,
  },
  {
    id: "ascend-fullstack",
    title: "SponsorMetrics",
    subtitle: "Sponsorship & Campaign Intelligence Platform",
    category: "fullstack",
    categoryLabel: "Full-Stack Web",
    description:
      "Engineered MERN platform featuring JWT auth, rule-based proposal strength scoring (/100), automated budget pacing alert engine triggering at 10% overspend projection, Gemini AI proposal drafting, and Hugging Face forensics to verify event delivery proofs.",
    highlights: [
      "Built with React.js (Vite), Node.js, Express.js, MongoDB, Gemini AI API, Hugging Face API, Tailwind CSS",
      "Implemented live metric dashboards and interactive data visualizations",
      "Secure authentication and granular access control matrix",
    ],
    techStack: ["React.js (Vite)", "Node.js", "Express.js", "MongoDB", "Gemini AI API", "Hugging Face API", "Tailwind CSS", "JWT"],
    image: "", // <-- Add your image here, e.g.: "/projects/portal.png"
    githubUrl: "https://github.com/VolDrag/SponsorMetrics",
    demoUrl: "https://sponsormetrics-web.onrender.com/",
    featured: true,
  },
  {
    id: "autonomous-agent",
    title: "Autonomous Agent & Robotics Control Engine",
    subtitle: "Agentic AI & Telemetry Tele-Operations",
    category: "robotics",
    categoryLabel: "Autonomous Systems",
    description:
      "Hardware-software integrated pipeline for autonomous rover operations, featuring sensory telemetry ingestion, obstacle avoidance, and agentic decision-making.",
    highlights: [
      "Sensor fusion engine handling real-time telemetry and navigation logic",
      "Telemetry HUD dashboard displaying sensor metrics and path planning routes",
      "Asynchronous control loop with fail-safe recovery protocols",
    ],
    techStack: ["Python", "Agentic AI", "Robotics", "Control Systems", "Hardware Integration"],
    image: "", // <-- Add your image here, e.g.: "/projects/rover.png"
    githubUrl: "https://github.com",
    demoUrl: "",
    featured: false,
  },
  {
    id: "bangla-nlp",
    title: "Linguistic Sentiment & NLP Pipeline",
    subtitle: "Low-Resource Language Processing & Classification",
    category: "ai_ml",
    categoryLabel: "NLP / AI",
    description:
      "Natural Language Processing framework dedicated to Bengali text analysis, semantic clustering, sentiment scoring, and domain-specific dataset curation.",
    highlights: [
      "Custom tokenization and preprocessing pipeline tailored for Bengali corpus",
      "Benchmarked transformer architectures against baseline statistical classifiers",
      "Interactive evaluation sandbox with live classification confidence",
    ],
    techStack: ["Python", "NLP", "Transformers", "PyTorch", "HuggingFace"],
    image: "", // <-- Add your image here, e.g.: "/projects/nlp.png"
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    id: "mern-ecommerce",
    title: "MERN Cloud Commerce Platform",
    subtitle: "Scalable E-Commerce Engine & Inventory Hub",
    category: "fullstack",
    categoryLabel: "Full-Stack Web",
    description:
      "End-to-end full-stack commerce solution featuring product catalog management, shopping cart state management, checkout workflow, and payment gateway integration.",
    highlights: [
      "MongoDB aggregation pipelines for advanced search, filtering, and inventory sync",
      "RESTful API endpoints with structured validation and error handling",
      "Clean UI component design adhering to modern responsive standards",
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "Tailwind CSS"],
    image: "", // <-- Add your image here, e.g.: "/projects/ecommerce.png"
    githubUrl: "https://github.com",
    demoUrl: "",
    featured: false,
  },
  {
    id: "the-local-link",
    title: "The Local Link",
    subtitle: "Community Services Directory & Booking Platform",
    category: "fullstack",
    categoryLabel: "Full-Stack Web",
    description:
      "Full-stack marketplace connecting residents with verified local technicians. Features role-based access for Seekers, Providers, and Admins, multi-filter service search, booking scheduling, ratings & reviews, and an admin analytics dashboard.",
    highlights: [
      "Role-based access control (Seekers / Providers / Admin) with JWT authentication",
      "Multi-filter service search and real-time booking scheduling system",
      "Admin analytics dashboard with ratings, reviews, and user management",
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Auth", "RESTful APIs", "MVC Architecture"],
    image: "", // <-- Add your image here, e.g.: "/projects/local-link.png"
    githubUrl: "https://github.com/sagorsenanupam",
    featured: true,
  },
  {
    id: "student-alumni-network",
    title: "Student–Alumni Networking System",
    subtitle: "Campus Mentorship & Connection Portal",
    category: "fullstack",
    categoryLabel: "Full-Stack Web",
    description:
      "Campus connection portal with role-based admin approval workflows for accounts and events, live event publishing ticker, filtered alumni directory, and real-time student-to-alumni mentorship messaging request system.",
    highlights: [
      "Role-based admin approval workflows for accounts and events",
      "Live event publishing ticker and filtered alumni directory",
      "Real-time student-to-alumni mentorship messaging request system",
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Prisma ORM", "Tailwind CSS", "App Router"],
    image: "", // <-- Add your image here, e.g.: "/projects/alumni-net.png"
    githubUrl: "https://github.com/sagorsenanupam",
    featured: true,
  },
];

const categories = [
  { key: "all", label: "all_projects" },
  { key: "ai_ml", label: "ai & ml" },
  { key: "fullstack", label: "full-stack" },
  { key: "research", label: "research" },
  { key: "robotics", label: "robotics & systems" },
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredProjects =
    activeCategory === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-16 md:py-28 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="03"
          title="featured_projects"
          command="find ~/projects -type f -name '*.app'"
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <span className="text-xs text-muted-foreground mr-2 font-mono">// filter:</span>
          {categories.map((c) => {
            const isActive = activeCategory === c.key;
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => setActiveCategory(c.key)}
                className={`text-xs px-3 py-1.5 rounded-sm font-mono transition-all border ${isActive
                  ? "bg-terminal/10 border-terminal text-terminal glow-terminal"
                  : "border-border text-muted-foreground hover:border-terminal/40 hover:text-foreground"
                  }`}
              >
                {isActive && <span className="mr-1.5 text-terminal">●</span>}
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="terminal-card rounded-md overflow-hidden flex flex-col group relative"
              >
                {/* Project Image or Interactive Placeholder Frame */}
                <div className="relative aspect-video w-full bg-secondary/40 border-b border-border overflow-hidden flex items-center justify-center">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative bg-gradient-to-br from-card via-background to-secondary/30">
                      {/* Grid background effect */}
                      <div
                        className="absolute inset-0 opacity-15"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 1px 1px, var(--color-terminal) 1px, transparent 0)",
                          backgroundSize: "20px 20px",
                        }}
                      />
                      <div className="relative z-10 flex flex-col items-center gap-2">
                        <div className="h-12 w-12 rounded-full border border-terminal/30 bg-terminal/5 flex items-center justify-center text-terminal group-hover:scale-110 group-hover:border-terminal transition-all">
                          <ImageIcon className="h-6 w-6 opacity-70 group-hover:opacity-100" />
                        </div>
                        <span className="text-xs font-mono text-muted-foreground group-hover:text-terminal transition-colors">
                          [ Image Preview ]
                        </span>
                        <span className="text-[10px] text-muted-foreground/60 font-mono">
                          Drop image into <code className="text-terminal/80">/public/projects/</code>
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Cyber Category Badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider rounded-sm bg-background/85 backdrop-blur-md border border-terminal/40 text-terminal flex items-center gap-1.5 shadow-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-terminal animate-pulse" />
                      {project.categoryLabel}
                    </span>
                  </div>

                  {project.featured && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider rounded-sm bg-amber/10 backdrop-blur-md border border-amber/40 text-amber flex items-center gap-1">
                        <Sparkles className="h-3 w-3" />
                        Featured
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-terminal transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-amber font-mono mt-1 mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-1.5 mb-5 text-xs text-muted-foreground/90 font-mono">
                      {project.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-terminal shrink-0 mt-0.5">›</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/60 mb-5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-secondary/50 border border-border text-muted-foreground group-hover:border-terminal/30 group-hover:text-foreground transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono">
                      {project.paperUrl && (
                        <a
                          href={project.paperUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-cyan hover:text-cyan/80 transition-colors border border-cyan/40 hover:border-cyan px-2.5 py-1 rounded-sm bg-cyan/5"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          <span>Paper</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-terminal transition-colors border border-border hover:border-terminal/50 px-2.5 py-1 rounded-sm"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                      )}

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-terminal hover:underline px-2.5 py-1"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
