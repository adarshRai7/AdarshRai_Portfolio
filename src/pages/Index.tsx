import { Link } from "react-router-dom";
import { FileText, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { useState, useEffect } from "react";

const roles = [
  "Software Engineer",
  "Exploring AI & Building Agentic Systems",
  "Tech Enthusiast",
];

const Index = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayedText.length < currentRole.length) {
            setDisplayedText(currentRole.slice(0, displayedText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayedText.length > 0) {
            setDisplayedText(displayedText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <Layout>
      <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20">
        <div className="text-center max-w-5xl mx-auto">
          {/* Status Badge */}
          {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm mb-8 animate-fade-in opacity-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-medium text-primary">
              Open for opportunities
            </span>
          </div> */}

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in opacity-0 animation-delay-100 tracking-tight">
            <span className="text-foreground">Adarsh </span>
            <span className="text-gradient animate-shimmer bg-[length:200%_100%]">
              Rai
            </span>
          </h1>

          {/* Typing Animation Role */}
          <div className="mb-12 animate-fade-in opacity-0 animation-delay-200">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-muted-foreground min-h-[1.5em]">
              {displayedText}
              <span className="inline-block w-[2px] h-[0.9em] bg-primary ml-1 align-middle animate-[blink_0.7s_infinite]" />
            </h2>
          </div>

          {/* Tagline & Description */}
          <div className="max-w-3xl mx-auto mb-12 animate-fade-in opacity-0 animation-delay-300">
            <p className="text-xl md:text-2xl text-primary font-semibold mb-6">
              Software Engineer by day, problem-solver by night
            </p>

            <p className="text-base md:text-lg text-muted-foreground/80 leading-relaxed">
              Turning ideas into reliable software while exploring the power of AI. 
              I spend most of my time convincing computers to do what I intend, 
              not just what I type.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in opacity-0 animation-delay-400">
            <Button variant="glow" size="lg" asChild className="group min-w-[180px]">
              <a
                href="https://drive.google.com/file/d/1owOquKqxmfci3gXbyk1VBqpwG_m-ON77/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText
                  size={18}
                  className="group-hover:rotate-6 transition-transform duration-300"
                />
                View Resume
              </a>
            </Button>
            <Button variant="hero" size="lg" asChild className="group min-w-[180px]">
              <Link to="/contact">
                <Mail
                  size={18}
                  className="group-hover:scale-110 transition-transform duration-300"
                />
                Get in Touch
              </Link>
            </Button>
          </div>

          {/* Bottom Decorative Element */}
          <div
            className="flex items-center justify-center gap-3 animate-fade-in opacity-0"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-primary/40"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>
            <div className="w-16 h-[1px] bg-gradient-to-l from-transparent via-primary/40 to-primary/40"></div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;