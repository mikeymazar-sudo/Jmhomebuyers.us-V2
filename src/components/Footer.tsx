const Footer = () => {
  return (
    <footer className="bg-secondary py-10">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-xl font-bold text-secondary-foreground mb-2">JMhomebuyers</h3>
        <p className="text-secondary-foreground/60 text-sm mb-6">
          We buy houses fast for cash. No fees. No hassle.
        </p>
        <div className="flex justify-center gap-6 text-secondary-foreground/50 text-sm">
          <span>© {new Date().getFullYear()} JMhomebuyers</span>
          <span>•</span>
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
