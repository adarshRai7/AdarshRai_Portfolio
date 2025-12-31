import Layout from "@/components/layout/Layout";
import SectionTitle from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "AlgoCode - Online Judge Platform",
    description:
      "Full-featured online judge for coding submissions with microservices architecture, API Gateway, and dedicated servers for scalability and immediate feedback.",
    tech: [
      "TypeScript",
      "Node.js",
      "Fastify",
      "Express",
      "Socket.io",
      "Redis",
      "MongoDB",
      "Docker",
    ],
    github: "https://github.com/adarshRai7/AlgoCode_OnlineJudgePlatform",
  },
  {
    title: "UberXpress - Ride Hailing Service",
    description:
      "Scalable ride-hailing service with Redis geohashing and quadtrees, enabling 1M+ concurrent users with real-time fare/ETA calculation and fast driver discovery.",
    tech: [
      "JavaScript",
      "Node.js",
      "Redis",
      "MongoDB",
      "Geospatial Indexing",
      "Websockets",
    ],
    github: "https://github.com/adarshRai7/UberXpress-Backend",
  },
  {
    title: "Grocery Store Application",
    description:
      "Multirole grocery application with secure authentication for customers and admins, featuring product management, cart handling, and order tracking.",
    tech: [
      "ASP.NET",
      "C#",
      "AngularJS",
      "TypeScript",
      "Bootstrap",
      "SQL Server",
      "MVC",
    ],
    github: "https://github.com/adarshRai7/Grocery-Store-Application",
  },
  {
    title: "BookStore MVC Application",
    description:
      "E-commerce bookstore application with layered architecture featuring separate Domain, Business, and Data Access layers. Includes logging, Entity Framework integration, and complete CRUD operations for book store management.",
    tech: [
      "ASP.NET",
      "C#",
      "MVC",
      "Entity Framework",
      "SQL Server",
      "JavaScript",
    ],
    github: "https://github.com/adarshRai7/Book-Store-MVC-Application",
  },

  {
    title: "PhotoVault API",
    description:
      "Scalable backend application for organizing and storing photographs with folder management, built using NestJS framework for maintainable server-side architecture.",
    tech: ["TypeScript", "NestJS", "Node.js", "Multer", "Swagger"],
    github: "https://github.com/adarshRai7/PictureManagementAPI",
  },
  {
    title: "Desktop Voice Assistant",
    description:
      "NLP-powered desktop voice assistant facilitating hands-free voice commands for app control, system management, web searches, and email composition, enhancing user productivity.",
    tech: ["Python", "NLP", "Machine Learning", "Tkinter"],
    github: "https://github.com/adarshRai7/Desktop-Voice-Assistant",
  },
];

const Projects = () => {
  return (
    <Layout>
      <section className="min-h-screen pt-28 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <SectionTitle
            title="My Projects"
            subtitle="A selection of projects that showcase my skills and passion for building great software."
          />

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="glass-card p-6 flex flex-col hover-lift group animate-fade-in opacity-0"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Project Icon */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <span className="text-2xl font-bold text-primary">
                    {project.title.charAt(0)}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs bg-surface border border-border/50 rounded-md text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="w-full max-w-[200px]"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
