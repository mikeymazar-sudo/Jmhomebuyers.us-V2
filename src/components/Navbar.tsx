import { Button } from "@/components/ui/button";

const Navbar = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const trackContact = () => {
    if (typeof window.fbq === "function") {
      window.fbq("track", "Contact");
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-sm border-b border-secondary-foreground/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={scrollToTop} className="text-xl font-bold text-secondary-foreground tracking-tight">
          JM<span className="text-gradient">homebuyers</span>
        </button>

        <div className="flex items-center gap-3">
          <Button
            asChild
            size="sm"
            className="bg-cta border-0 text-primary-foreground font-semibold hover:opacity-90 transition-all"
          >
            <a href="tel:+19547155668" onClick={trackContact} aria-label="Call us">
              📞 Call
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-cta border-0 text-primary-foreground font-semibold hover:opacity-90 transition-all"
          >
            <a href="sms:+19547155668" onClick={trackContact} aria-label="Text us">
              💬 Text
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
