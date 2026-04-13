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

const getDigits = (value: string): string => value.replace(/\D/g, "");

const isFullAddress = (address: string): boolean => {
  const trimmed = address.trim();
  const words = trimmed.split(/[\s,]+/).filter((w) => w.length > 0);
  if (words.length < 4) return false;
  const hasStreetNumber = /\d/.test(trimmed);
  const letterWords = words.filter((w) => /^[a-zA-Z]{2,}$/.test(w));
  const hasStreetAndCity = letterWords.length >= 2;
  return hasStreetNumber && hasStreetAndCity;
};

interface AddressSuggestion {
  display_name: string;
  place_id: string;
}

type PropertyType = "single_family" | "condo_townhouse" | "multi_family" | "mobile_home" | "land" | "";
type Bedrooms = "1" | "2" | "3" | "4" | "5+" | "";
type Condition = "move_in_ready" | "minor_repairs" | "major_repairs" | "major_renovation" | "";
type SellReason = "inherited" | "foreclosure" | "divorce" | "downsizing" | "need_cash" | "other" | "";
type Timeline = "asap" | "1_3_months" | "3_6_months" | "just_exploring" | "";
type MortgageStatus = "no_mortgage" | "current" | "behind" | "";

const PROPERTY_TYPES: { value: PropertyType; label: string }[] = [
  { value: "single_family", label: "Single Family" },
  { value: "condo_townhouse", label: "Condo / Townhouse" },
  { value: "multi_family", label: "Multi-Family" },
  { value: "mobile_home", label: "Mobile Home" },
  { value: "land", label: "Land / Lot" },
];

const BEDROOM_OPTIONS: { value: Bedrooms; label: string }[] = [
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4", label: "4" },
  { value: "5+", label: "5+" },
];

const CONDITIONS: { value: Condition; label: string; sub: string }[] = [
  { value: "move_in_ready", label: "Move-in Ready", sub: "No repairs needed" },
  { value: "minor_repairs", label: "Minor Repairs", sub: "Cosmetic issues" },
  { value: "major_repairs", label: "Major Repairs", sub: "Significant work needed" },
  { value: "major_renovation", label: "Full Renovation", sub: "Gut job / fire / flood damage" },
];

const SELL_REASONS: { value: SellReason; label: string }[] = [
  { value: "inherited", label: "Inherited Property" },
  { value: "foreclosure", label: "Behind on Payments / Foreclosure" },
  { value: "divorce", label: "Divorce" },
  { value: "downsizing", label: "Downsizing / Relocating" },
  { value: "need_cash", label: "Need Cash Fast" },
  { value: "other", label: "Other" },
];

const TIMELINES: { value: Timeline; label: string; sub: string }[] = [
  { value: "asap", label: "ASAP", sub: "Within 30 days" },
  { value: "1_3_months", label: "1–3 Months", sub: "" },
  { value: "3_6_months", label: "3–6 Months", sub: "" },
  { value: "just_exploring", label: "Just Exploring", sub: "No rush" },
];

const MORTGAGE_OPTIONS: { value: MortgageStatus; label: string }[] = [
  { value: "no_mortgage", label: "No mortgage (free & clear)" },
  { value: "current", label: "Yes, and I'm current on payments" },
  { value: "behind", label: "Yes, and I'm behind on payments" },
];

function StepIndicator({ step, total }: { step: number; total: number }) {
  const labels = ["Contact", "Property", "Timeline"];
  return (
    <div className="flex items-center justify-center gap-0 mb-6">
      {Array.from({ length: total }).map((_, i) => {
        const num = i + 1;
        const isActive = num === step;
        const isDone = num < step;
        return (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all
                  ${isDone ? "bg-green-500 text-white" : isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
              >
                {isDone ? "✓" : num}
              </div>
              <span className={`text-xs mt-1 font-medium ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                {labels[i]}
              </span>
            </div>
            {i < total - 1 && (
              <div className={`w-12 h-0.5 mb-4 mx-1 ${isDone ? "bg-green-500" : "bg-muted"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function RadioCard({
  selected,
  onClick,
  label,
  sub,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  sub?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left px-3 py-2.5 rounded-lg border text-sm transition-all
        ${selected
          ? "border-primary bg-primary/10 text-foreground font-medium"
          : "border-border bg-muted/40 text-muted-foreground hover:border-primary/50 hover:bg-muted/60"
        }`}
    >
      <span className="font-medium text-inherit">{label}</span>
      {sub && <span className="block text-xs text-muted-foreground mt-0.5">{sub}</span>}
    </button>
  );
}

const LeadForm = () => {
  const [step, setStep] = useState(1);

  // Step 1
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [addressVerified, setAddressVerified] = useState(false);
  const [touched, setTouched] = useState({ name: false, phone: false, address: false });
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addressWrapperRef = useRef<HTMLDivElement>(null);

  // Step 2
  const [propertyType, setPropertyType] = useState<PropertyType>("");
  const [bedrooms, setBedrooms] = useState<Bedrooms>("");
  const [condition, setCondition] = useState<Condition>("");
  const [step2Touched, setStep2Touched] = useState(false);

  // Step 3
  const [sellReason, setSellReason] = useState<SellReason>("");
  const [timeline, setTimeline] = useState<Timeline>("");
  const [mortgage, setMortgage] = useState<MortgageStatus>("");
  const [step3Touched, setStep3Touched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const fetchSuggestions = (query: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.trim().length < 3) { setSuggestions([]); return; }
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&countrycodes=us&addressdetails=1&limit=5&q=${encodeURIComponent(query)}`,
          { headers: { "Accept-Language": "en" } }
        );
        const data = await res.json();
        setSuggestions(data);
        setShowSuggestions(data.length > 0);
      } catch { setSuggestions([]); }
    }, 350);
  };

  const handleAddressSelect = (s: AddressSuggestion) => {
    setAddress(s.display_name);
    setAddressVerified(true);
    setSuggestions([]);
    setShowSuggestions(false);
    setTouched((prev) => ({ ...prev, address: true }));
  };

  // Step 1 validation
  const nameValid = name.trim().length >= 2;
  const phoneDigits = getDigits(phone);
  const phoneValid = phoneDigits.length === 10;
  const addressValid = addressVerified || isFullAddress(address);
  const step1Valid = nameValid && phoneValid && addressValid;

  const nameError = touched.name && !nameValid ? "Please enter your full name" : "";
  const phoneError = touched.phone && !phoneValid
    ? phoneDigits.length === 0 ? "Phone number is required" : `Enter a 10-digit phone number (${phoneDigits.length}/10)`
    : "";
  const addressError = touched.address && !addressValid
    ? address.trim().length === 0 ? "Property address is required" : "Include street number, street name, and city"
    : "";

  // Step 2 validation
  const step2Valid = propertyType !== "" && bedrooms !== "" && condition !== "";

  // Step 3 validation
  const step3Valid = sellReason !== "" && timeline !== "" && mortgage !== "";

  const handleNextStep1 = () => {
    setTouched({ name: true, phone: true, address: true });
    if (step1Valid) setStep(2);
  };

  const handleNextStep2 = () => {
    setStep2Touched(true);
    if (step2Valid) setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep3Touched(true);
    if (!step3Valid) return;

    setIsSubmitting(true);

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
            name,
            phone: phoneDigits,
            address,
            property_type: propertyType,
            bedrooms,
            condition,
            sell_reason: sellReason,
            timeline,
            mortgage,
          }),
        }
      );

      if (!response.ok) throw new Error("Failed to submit");

      toast({
        title: "We received your info!",
        description: "A team member will reach out within 24 hours with your cash offer.",
      });

      // Reset
      setStep(1);
      setName(""); setPhone(""); setAddress(""); setAddressVerified(false);
      setTouched({ name: false, phone: false, address: false });
      setPropertyType(""); setBedrooms(""); setCondition("");
      setSellReason(""); setTimeline(""); setMortgage("");
      setStep2Touched(false); setStep3Touched(false);
    } catch {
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
      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold text-card-foreground">
          Get Your <span className="text-gradient">Cash Offer</span>
        </h2>
        <p className="text-muted-foreground text-sm mt-1">
          No obligation. No hassle. 100% free.
        </p>
      </div>

      <StepIndicator step={step} total={3} />

      <form onSubmit={handleSubmit} autoComplete="on">

        {/* ── Step 1: Contact Info ── */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <Input
                placeholder="Your Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                autoComplete="name"
                className={`h-12 bg-muted/50 border-border ${nameError ? "border-red-500 focus-visible:ring-red-500" : ""}`}
              />
              {nameError && <p className="text-red-500 text-xs mt-1">{nameError}</p>}
            </div>

            <div>
              <Input
                placeholder="(555) 123-4567"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                onBlur={() => setTouched((p) => ({ ...p, phone: true }))}
                autoComplete="tel-national"
                inputMode="numeric"
                className={`h-12 bg-muted/50 border-border ${phoneError ? "border-red-500 focus-visible:ring-red-500" : ""}`}
              />
              {phoneError && <p className="text-red-500 text-xs mt-1">{phoneError}</p>}
            </div>

            <div ref={addressWrapperRef} className="relative">
              <Input
                placeholder="Start typing your property address..."
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setAddressVerified(false);
                  fetchSuggestions(e.target.value);
                }}
                onBlur={() => setTouched((p) => ({ ...p, address: true }))}
                onFocus={() => { if (suggestions.length > 0) setShowSuggestions(true); }}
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
              {addressError && <p className="text-red-500 text-xs mt-1">{addressError}</p>}
            </div>

            <Button
              type="button"
              onClick={handleNextStep1}
              className="w-full h-12 text-base font-bold bg-cta border-0 text-primary-foreground hover:opacity-90 transition-all animate-pulse-glow rounded-xl"
            >
              Next: Property Details →
            </Button>
          </div>
        )}

        {/* ── Step 2: Property Details ── */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">Property Type</p>
              <div className="grid grid-cols-2 gap-2">
                {PROPERTY_TYPES.map((opt) => (
                  <RadioCard
                    key={opt.value}
                    selected={propertyType === opt.value}
                    onClick={() => setPropertyType(opt.value)}
                    label={opt.label}
                  />
                ))}
              </div>
              {step2Touched && !propertyType && (
                <p className="text-red-500 text-xs mt-1">Please select a property type</p>
              )}
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground mb-2">Bedrooms</p>
              <div className="flex gap-2">
                {BEDROOM_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setBedrooms(opt.value)}
                    className={`flex-1 h-10 rounded-lg border text-sm font-medium transition-all
                      ${bedrooms === opt.value
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-muted/40 text-muted-foreground hover:border-primary/50"
                      }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {step2Touched && !bedrooms && (
                <p className="text-red-500 text-xs mt-1">Please select bedrooms</p>
              )}
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground mb-2">Property Condition</p>
              <div className="grid grid-cols-1 gap-2">
                {CONDITIONS.map((opt) => (
                  <RadioCard
                    key={opt.value}
                    selected={condition === opt.value}
                    onClick={() => setCondition(opt.value)}
                    label={opt.label}
                    sub={opt.sub}
                  />
                ))}
              </div>
              {step2Touched && !condition && (
                <p className="text-red-500 text-xs mt-1">Please select a condition</p>
              )}
            </div>

            <div className="flex gap-3 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1 h-12"
              >
                ← Back
              </Button>
              <Button
                type="button"
                onClick={handleNextStep2}
                className="flex-1 h-12 font-bold bg-cta border-0 text-primary-foreground hover:opacity-90 transition-all rounded-xl"
              >
                Next: Timeline →
              </Button>
            </div>
          </div>
        )}

        {/* ── Step 3: Motivation & Timeline ── */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">Why are you selling?</p>
              <div className="grid grid-cols-1 gap-2">
                {SELL_REASONS.map((opt) => (
                  <RadioCard
                    key={opt.value}
                    selected={sellReason === opt.value}
                    onClick={() => setSellReason(opt.value)}
                    label={opt.label}
                  />
                ))}
              </div>
              {step3Touched && !sellReason && (
                <p className="text-red-500 text-xs mt-1">Please select a reason</p>
              )}
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground mb-2">How soon do you need to sell?</p>
              <div className="grid grid-cols-2 gap-2">
                {TIMELINES.map((opt) => (
                  <RadioCard
                    key={opt.value}
                    selected={timeline === opt.value}
                    onClick={() => setTimeline(opt.value)}
                    label={opt.label}
                    sub={opt.sub}
                  />
                ))}
              </div>
              {step3Touched && !timeline && (
                <p className="text-red-500 text-xs mt-1">Please select a timeline</p>
              )}
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground mb-2">Do you have a mortgage?</p>
              <div className="grid grid-cols-1 gap-2">
                {MORTGAGE_OPTIONS.map((opt) => (
                  <RadioCard
                    key={opt.value}
                    selected={mortgage === opt.value}
                    onClick={() => setMortgage(opt.value)}
                    label={opt.label}
                  />
                ))}
              </div>
              {step3Touched && !mortgage && (
                <p className="text-red-500 text-xs mt-1">Please select an option</p>
              )}
            </div>

            <div className="flex gap-3 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(2)}
                className="flex-1 h-12"
              >
                ← Back
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 h-12 font-bold bg-cta border-0 text-primary-foreground hover:opacity-90 transition-all animate-pulse-glow rounded-xl"
              >
                {isSubmitting ? "Sending..." : "Get My Offer →"}
              </Button>
            </div>
          </div>
        )}

        <p className="text-xs text-muted-foreground text-center pt-3">
          🔒 Your information is 100% secure and will never be shared.
        </p>
      </form>
    </div>
  );
};

export default LeadForm;
