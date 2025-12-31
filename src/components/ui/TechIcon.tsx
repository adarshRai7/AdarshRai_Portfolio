interface TechIconProps {
  name: string;
  icon: string;
  className?: string;
}

const TechIcon = ({ name, icon, className = '' }: TechIconProps) => {
  return (
    <div
      className={`group flex flex-col items-center gap-2 p-3 rounded-xl bg-surface/50 border border-border/50 
        hover:border-primary/50 hover:bg-surface transition-all duration-300 cursor-default ${className}`}
    >
      <img
        src={icon}
        alt={name}
        className="w-8 h-8 md:w-10 md:h-10 object-contain group-hover:scale-110 transition-transform duration-300"
        loading="lazy"
      />
      <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
        {name}
      </span>
    </div>
  );
};

export default TechIcon;
