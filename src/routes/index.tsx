import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Achievements } from "@/components/Achievements";
import { Leadership } from "@/components/Leadership";
import { Contact } from "@/components/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anupam Sen Sagor — AI Researcher & Full-Stack Developer" },
      { name: "description", content: "Portfolio of Anupam Sen Sagor — CS undergrad at BRAC University exploring Explainable AI, Computer Vision and Generative AI, while shipping full-stack interfaces on the MERN stack." },
      { property: "og:title", content: "Anupam Sen Sagor — AI Researcher & Full-Stack Developer" },
      { property: "og:description", content: "Explainable AI, Computer Vision, Generative AI and MERN stack engineering — based in Dhaka." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased overflow-x-clip">
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Achievements />
      <Leadership />
      <Contact />
    </main>
  );
}
