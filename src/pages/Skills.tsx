import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import { techStack } from '@/data/techStack';

interface SkillCategoryProps {
  title: string;
  skills: { name: string; icon: string }[];
}

const SkillCategory = ({ title, skills }: SkillCategoryProps) => {
  return (
    <div className="glass-card p-6 md:p-8 hover-lift">
      <h3 className="text-xl font-semibold text-primary mb-6">{title}</h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="group flex flex-col items-center gap-3 p-4 rounded-xl bg-surface/50 border border-border/30
              hover:border-primary/50 hover:bg-surface transition-all duration-300"
          >
            <img
              src={skill.icon}
              alt={skill.name}
              className="w-10 h-10 md:w-12 md:h-12 object-contain group-hover:scale-110 transition-transform duration-300"
              loading="lazy"
            />
            <span className="text-xs md:text-sm text-center text-muted-foreground group-hover:text-foreground transition-colors">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <Layout>
      <section className="min-h-screen pt-28 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <SectionTitle
            title="Skills & Technologies"
            subtitle="A comprehensive overview of my technical expertise and the tools I use to build amazing products."
          />

          <div className="space-y-8">
            <SkillCategory title="Programming Languages" skills={techStack.languages} />
            <SkillCategory title="Frontend Development" skills={techStack.frontend} />
            <SkillCategory title="Backend Development" skills={techStack.backend} />
            <SkillCategory title="Databases" skills={techStack.databases} />
            <SkillCategory title="Cloud & DevOps" skills={techStack.devops} />
            <SkillCategory title="Tools & Platforms" skills={techStack.tools} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Skills;
