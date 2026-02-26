import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Do you really buy houses in any condition?",
    a: "Yes! We buy houses as-is — fire damage, mold, foundation issues, hoarding, outdated, you name it. No repairs needed on your part.",
  },
  {
    q: "How fast can you close?",
    a: "We can close in as little as 7 days. You pick the closing date that works best for you. Need more time? No problem.",
  },
  {
    q: "Are there any fees or commissions?",
    a: "Absolutely not. There are zero fees, zero commissions, and zero closing costs. The cash offer you accept is the amount you receive.",
  },
  {
    q: "What if I'm behind on payments or in foreclosure?",
    a: "We specialize in helping homeowners in tough situations. We can work with your lender and timeline to find a solution that prevents foreclosure and gets you cash.",
  },
  {
    q: "Am I obligated to accept the offer?",
    a: "Not at all. Our cash offer is 100% no-obligation. If it doesn't work for you, you can walk away — no pressure, no hard feelings.",
  },
  {
    q: "How do you determine the offer price?",
    a: "We look at comparable sales in your area, the condition of the property, and current market conditions to make you a fair, competitive cash offer.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-14 sm:py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-card rounded-xl border border-border px-6 shadow-card"
              >
                <AccordionTrigger className="text-left font-semibold text-card-foreground hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
