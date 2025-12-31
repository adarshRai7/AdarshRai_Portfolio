import Layout from "@/components/layout/Layout";
import SectionTitle from "@/components/ui/SectionTitle";
import { Briefcase, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    title: "Software Development Engineer 1",
    company: "Jio Platforms Ltd.",
    duration: "Oct 2023 - Present",
    achievements: [
      "Architected scalable microservices and RESTful APIs using Node.js and Express to support large-scale merchant onboarding and loyalty workflows.",
      "Designed event-driven processing pipelines with Kafka for webhook handling and scheduled tasks, improving system scalability and reliability.",
      "Implemented centralized logging, monitoring, and metrics using Prometheus and Grafana to enhance observability and reduce incident resolution time.",
      "Built and managed containerized environments using Docker and Kubernetes with YAML-based configurations for consistent, production-ready deployments.",
      "Integrated CI/CD automation to streamline build and deployment workflows, improving release reliability and application uptime.",
      "Developed an Angular-based merchant onboarding and configuration portal, tightly integrated with backend services to improve usability and onboarding efficiency.",
      "Leveraged AI-assisted automation tools to optimize development and operational workflows, reducing manual effort and accelerating delivery.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "Nagarro",
    duration: "Mar 2023 - Oct 2023",
    achievements: [
      "Designed and implemented secure, scalable RESTful APIs for user authentication, registration, and profile management, following best practices for validation, authorization, and error handling.",
      "Improved API reliability and stability through comprehensive testing, structured code reviews, and better exception management.",
      "Optimized MySQL database performance using Entity Framework Core by improving query design, indexing strategies, and data access patterns to handle high-concurrency workloads efficiently.",
      "Enhanced overall application performance and maintainability within the .NET ecosystem using C# and ASP.NET, delivering optimized features with cleaner architecture.",
      "Worked in an Agile development environment, contributing to continuous integration and deployment workflows using Azure DevOps to ensure faster, reliable, and consistent releases.",
    ],
  },
];

const Experience = () => {
  return (
    <Layout>
      <section className="min-h-screen pt-28 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <SectionTitle
            title="Professional Experience"
            subtitle="My journey through the tech industry, building products and leading teams."
          />

          <div className="relative">
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="relative pl-12 md:pl-20 animate-fade-in opacity-0"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="absolute left-2 md:left-6 top-2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg shadow-primary/30" />

                  <div className="glass-card p-6 md:p-8 hover-lift">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground">
                          {exp.title}
                        </h3>
                        <p className="text-primary font-medium flex items-center gap-2">
                          <Briefcase size={16} />
                          {exp.company}
                        </p>
                      </div>
                      <span className="text-sm text-muted-foreground mt-2 md:mt-0 px-3 py-1 bg-surface rounded-full">
                        {exp.duration}
                      </span>
                    </div>

                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="text-muted-foreground text-sm md:text-base flex items-start gap-3"
                        >
                          <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-1" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Experience;
