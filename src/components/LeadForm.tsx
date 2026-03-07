import { useState, useEffect, useRef } from "react";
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

// Validate address has at least a street number, street name, and city
// Works with or without commas: "123 Main St Dallas" or "123 Main St, Dallas, TX"
const isFullAddress = (address: string): boolean => {
  const trimmed = address.trim();
  // Split on commas or spaces to get all meaningful words
  const words = trimmed.split(/[\s,]+/).filter((w) => w.length > 0);
  // Need at least 4 words (e.g. "123 Main St Dallas")
  if (words.length < 4) return false;
  // Must have a street number (at least one digit)
  const hasStreetNumber = /\d/.test(trimmed);
  // Must have at least 2 separate letter-words (street name + city)
  const letterWords = words.filter((w) => /^[a-zA-Z]{2,}$/.test(w));
  const hasStreetAndCity = letterWords.length >= 2;
  return hasStreetNumber && hasStreetAndCity;
};

interface AddressSuggestion {
  display_name: string;
  place_id: string;
}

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
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [addressVerified, setAddressVerified] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addressWrapperRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (addressWrapperRef.current && !addressWrapperRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch address suggestions from Nominatim (OpenStreetMap) — free, no API key
  const fetchSuggestions = (query: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.trim().length < 3) {
      setSuggestions([]);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&countrycodes=us&addressdetails=1&limit=5&q=${encodeURIComponent(query)}`,
          { headers: { "Accept-Language": "en" } }
        );
        const data = await res.json();
        setSuggestions(data);
        setShowSuggestions(data.length > 0);
      } catch {
        setSuggestions([]);
      }
    }, 350);
  };

  const handleAddressSelect = (suggestion: AddressSuggestion) => {
    setFormData((prev) => ({ ...prev, address: suggestion.display_name }));
    setAddressVerified(true);
    setSuggestions([]);
    setShowSuggestions(false);
    setTouched((prev) => ({ ...prev, address: true }));
  };

  // Validation logic
  const nameValid = formData.name.trim().length >= 2;
  const phoneDigits = getDigits(formData.phone);
  const phoneValid = phoneDigits.length === 10;
  const addressValid = addressVerified || isFullAddress(formData.address);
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
      : "Include street number, street name, and city (e.g. 123 Main St Dallas)"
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
      setAddressVerified(false);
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

        {/* Address with autocomplete */}
        <div ref={addressWrapperRef} className="relative">
          <Input
            placeholder="Start typing your property address..."
            value={formData.address}
            onChange={(e) => {
              setFormData({ ...formData, address: e.target.value });
              setAddressVerified(false);
              fetchSuggestions(e.target.value);
            }}
            onBlur={() => handleBlur("address")}
            onFocus={() => {
              if (suggestions.length > 0) setShowSuggestions(true);
            }}
            autoComplete="off"
            className={`h-12 bg-muted/50 border-border ${addressError ? "border-red-500 focus-visible:ring-red-500" : ""}`}
          />
          {showSuggestions && suggestions.length > 0 && (
            <ul className="absolute z-50 w-full mt-1 bg-card border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
              {suggestions.map((s) => (
                <li
                  key={s.place_id}
                  onMouseDown={() => handleAddressSelect(s)}
                  className="px-3 py-2 text-sm cursor-pointer hover:bg-muted transition-colors border-b border-border last:border-b-0"
                >
                  {s.display_name}
                </li>
              ))}
            </ul>
          )}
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
