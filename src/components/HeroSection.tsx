import heroBg from "@/assets/hero-bg.jpg";
import LeadForm from "./LeadForm";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      
      <div className="relative z-10 container mx-auto px-4 pt-24 pb-16 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Copy */}
          <div className="space-y-5 sm:space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium text-primary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Cash Offers in 24 Hours
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-secondary-foreground leading-[1.1]">
              Sell Your House <span className="text-gradient">Fast for Cash</span>
            </h1>

            <p className="text-lg text-secondary-foreground/70 max-w-lg leading-relaxed">
              Behind on payments? Facing foreclosure? Inherited a property you don't want? 
              <strong className="text-secondary-foreground"> We buy houses in any condition</strong> — no repairs, no agents, no fees.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-2">
              {[
                { value: "500+", label: "Homes Purchased" },
                { value: "7", label: "Days Avg. Close" },
                { value: "$0", label: "Fees or Commission" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-[10px] sm:text-xs text-secondary-foreground/60 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
