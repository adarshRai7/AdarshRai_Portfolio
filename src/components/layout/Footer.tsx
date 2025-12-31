import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/adarshRai7', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/adarsh-rai7/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:adarsh.21rai@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="relative z-10 border-t border-border/50 bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 text-muted-foreground hover:text-primary transition-colors duration-300"
                aria-label={social.label}
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span>© {currentYear}</span>
            <span className="mx-1"> Designed & Built with </span>
            <Heart size={10} className="text-primary fill-primary" />
            <span>By Adarsh Rai</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
