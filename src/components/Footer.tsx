const Footer = () => (
  <footer id="contact" className="py-16 px-6 lg:px-12 border-t border-border">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
      <a href="#" className="font-heading text-2xl tracking-[0.3em] font-semibold text-foreground">
        LUXURA
      </a>

      <ul className="flex items-center gap-8">
        {["Home", "Collection", "About", "Contact"].map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-5">
        {["Instagram", "Pinterest", "Twitter"].map((social) => (
          <a
            key={social}
            href="#"
            className="font-body text-xs tracking-wider text-muted-foreground hover:text-gold transition-colors"
          >
            {social}
          </a>
        ))}
      </div>
    </div>

    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border text-center">
      <p className="font-body text-xs text-muted-foreground tracking-wider">
        © 2026 LUXURA. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
