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
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
          {/* Social Links */}
          <div className="flex items-center gap-4 sm:gap-3 order-2 sm:order-1">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-1.5 text-muted-foreground hover:text-primary transition-colors duration-300"
                aria-label={social.label}
              >
                <social.icon size={18} className="sm:w-4 sm:h-4" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-1 text-xs text-muted-foreground text-center order-1 sm:order-2">
            <div className="flex items-center gap-1">
              <span>© {currentYear}</span>
              <span className="hidden sm:inline mx-1">Designed & Built with</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="sm:hidden">Designed & Built with</span>
              <Heart size={12} className="text-primary fill-primary" />
              <span>By Adarsh Rai</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;