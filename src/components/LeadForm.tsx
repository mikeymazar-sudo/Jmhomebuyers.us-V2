import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

// Format phone as (XXX) XXX-XXXX
const formatPhone = (value: string): string => {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  if (digits.length === 0) return "";
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
};

// Extract raw digits from formatted phone
const getDigits = (value: string): string => value.replace(/\D/g, "");

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState({
    name: false,
    phone: false,
    address: false,
  });

  // Validation logic
  const nameValid = formData.name.trim().length >= 2;
  const phoneDigits = getDigits(formData.phone);
  const phoneValid = phoneDigits.length === 10;
  const addressValid = formData.address.trim().length >= 5;
  const allValid = nameValid && phoneValid && addressValid;

  // Error messages (only show after field is touched)
  const nameError = touched.name && !nameValid ? "Please enter your full name" : "";
  const phoneError = touched.phone && !phoneValid
    ? phoneDigits.length === 0
      ? "Phone number is required"
      : `Enter a 10-digit phone number (${phoneDigits.length}/10)`
    : "";
  const addressError = touched.address && !addressValid
    ? formData.address.trim().length === 0
      ? "Property address is required"
      : "Please enter a complete address"
    : "";

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setFormData({ ...formData, phone: formatted });
  };

  const handleBlur = (field: "name" | "phone" | "address") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields touched to show any remaining errors
    setTouched({ name: true, phone: true, address: true });

    if (!allValid) return;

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
        "https://vevgcwtruyvdjlcvnuhu.supabase.co/functions/v1/capture-lead",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            phone: phoneDigits,
            address: formData.address,
          }),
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
      setTouched({ name: false, phone: false, address: false });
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

      <form onSubmit={handleSubmit} className="space-y-4" autoComplete="on">
        {/* Name */}
        <div>
          <Input
            placeholder="Your Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            onBlur={() => handleBlur("name")}
            autoComplete="name"
            className={`h-12 bg-muted/50 border-border ${nameError ? "border-red-500 focus-visible:ring-red-500" : ""}`}
          />
          {nameError && (
            <p className="text-red-500 text-xs mt-1">{nameError}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <Input
            placeholder="(555) 123-4567"
            type="tel"
            value={formData.phone}
            onChange={handlePhoneChange}
            onBlur={() => handleBlur("phone")}
            autoComplete="tel-national"
            inputMode="numeric"
            className={`h-12 bg-muted/50 border-border ${phoneError ? "border-red-500 focus-visible:ring-red-500" : ""}`}
          />
          {phoneError && (
            <p className="text-red-500 text-xs mt-1">{phoneError}</p>
          )}
        </div>

        {/* Address */}
        <div>
          <Input
            placeholder="Property Address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            onBlur={() => handleBlur("address")}
            autoComplete="street-address"
            className={`h-12 bg-muted/50 border-border ${addressError ? "border-red-500 focus-visible:ring-red-500" : ""}`}
          />
          {addressError && (
            <p className="text-red-500 text-xs mt-1">{addressError}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={!allValid || isSubmitting}
          className="w-full h-12 sm:h-14 text-base sm:text-lg font-bold bg-cta border-0 text-primary-foreground hover:opacity-90 transition-all animate-pulse-glow rounded-xl"
        >
          {isSubmitting ? "Sending..." : "Get My Cash Offer \u2192"}
        </Button>

        <p className="text-xs text-muted-foreground text-center pt-1">
          \ud83d\udd12 Your information is 100% secure and will never be shared.
        </p>
      </form>
    </div>
  );
};

export default LeadForm;
