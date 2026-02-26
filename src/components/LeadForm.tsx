import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Fire Meta Pixel Lead event
    if (typeof window.fbq === "function") {
      window.fbq("track", "Lead", {
        content_name: "Cash Offer Form",
        content_category: "Home Sale Lead",
      });
    }

    try {
      const response = await fetch(
        "https://vrwdrchiaanttwjwncmp.supabase.co/functions/v1/capture-lead",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit");
      }

      toast({
        title: "We received your info!",
        description: "A team member will reach out within 24 hours with your cash offer.",
      });
      setFormData({ name: "", phone: "", address: "" });
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        title: "Something went wrong",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card rounded-2xl p-5 sm:p-8 shadow-card border border-border">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-card-foreground">
          Get Your <span className="text-gradient">Cash Offer</span>
        </h2>
        <p className="text-muted-foreground text-sm mt-1">
          No obligation. No hassle. 100% free.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="Your Full Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          className="h-12 bg-muted/50 border-border"
        />
        <Input
          placeholder="Phone Number"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          required
          className="h-12 bg-muted/50 border-border"
        />
        <Input
          placeholder="Property Address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          required
          className="h-12 bg-muted/50 border-border"
        />

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-12 sm:h-14 text-base sm:text-lg font-bold bg-cta border-0 text-primary-foreground hover:opacity-90 transition-all animate-pulse-glow rounded-xl"
        >
          {isSubmitting ? "Sending..." : "Get My Cash Offer →"}
        </Button>

        <p className="text-xs text-muted-foreground text-center pt-1">
          🔒 Your information is 100% secure and will never be shared.
        </p>
      </form>
    </div>
  );
};

export default LeadForm;
