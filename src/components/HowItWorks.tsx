import { Phone, FileText, Banknote } from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "1. Contact Us",
    description: "Fill out the form or give us a call. Tell us about your property — any condition, any situation.",
  },
  {
    icon: FileText,
    title: "2. Get Your Offer",
    description: "We'll evaluate your property and present a no-obligation cash offer within 24 hours.",
  },
  {
    icon: Banknote,
    title: "3. Get Paid",
    description: "Accept the offer and choose your closing date. Get cash in as little as 7 days.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-14 sm:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Selling your house shouldn't be stressful. We make it simple.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.title}
              className="bg-card rounded-2xl p-8 text-center shadow-card hover:shadow-card-hover transition-shadow duration-300 border border-border"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent mb-5">
                <step.icon className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
