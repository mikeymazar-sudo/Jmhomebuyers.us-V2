import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-sm border-b border-secondary-foreground/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={scrollToTop} className="text-xl font-bold text-secondary-foreground tracking-tight">
          JM<span className="text-gradient">homebuyers</span>
        </button>

        <div className="flex items-center gap-4">
          <a
            href="tel:+19547155668"
            onClick={() => {
              if (typeof window.fbq === "function") {
                window.fbq("track", "Contact");
              }
            }}
            className="hidden sm:flex items-center gap-2 text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
          >
            <Phone className="w-4 h-4" />
            (954) 715-5668
          </a>
          <Button
            onClick={scrollToTop}
            className="bg-cta border-0 text-primary-foreground font-semibold hover:opacity-90 transition-all"
            size="sm"
          >
            Get Cash Offer
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
