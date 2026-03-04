import { Link } from "react-router-dom";

const TermsOfService = () => {
    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="bg-hero">
                <div className="bg-hero-overlay">
                    <div className="container mx-auto px-4 py-16 sm:py-20">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm mb-8"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M19 12H5M12 19l-7-7 7-7" />
                            </svg>
                            Back to Home
                        </Link>
                        <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground">
                            Terms of <span className="text-gradient">Service</span>
                        </h1>
                        <p className="text-primary-foreground/60 mt-2 text-sm">
                            Effective Date: March 3, 2026
                        </p>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12 sm:py-16 max-w-3xl">
                <div className="bg-card rounded-2xl p-6 sm:p-10 shadow-card border border-border space-y-8">

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">1. Acceptance of Terms</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Welcome to JM Home Buyers. By accessing or using our website at{" "}
                            <a href="https://jmhomebuyers.us" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                                jmhomebuyers.us
                            </a>{" "}
                            (the "Site"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Site.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">2. Description of Services</h2>
                        <p className="text-muted-foreground leading-relaxed mb-3">
                            JM Home Buyers is a Florida-based real estate company that purchases residential properties through cash offers and creative financing solutions. Our services include but are not limited to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Purchasing homes for cash directly from homeowners</li>
                            <li>Offering creative financing options such as seller financing, subject-to agreements, and lease-option arrangements</li>
                            <li>Providing free, no-obligation property evaluations</li>
                            <li>Facilitating quick closings with flexible timelines</li>
                        </ul>
                        <p className="text-muted-foreground leading-relaxed mt-3">
                            All offers are subject to internal review and are non-binding until a formal purchase agreement has been executed by all parties.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">3. Eligibility</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            You must be at least 18 years of age and legally capable of entering into binding contracts under Florida law to use our services. By using this Site, you represent and warrant that you meet these requirements.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">4. User Responsibilities</h2>
                        <p className="text-muted-foreground leading-relaxed mb-3">
                            When using our Site or submitting information to us, you agree to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Provide accurate and truthful information, including your name, phone number, and property details</li>
                            <li>Not use the Site for any unlawful or unauthorized purpose</li>
                            <li>Not attempt to interfere with or disrupt the Site's functionality or security</li>
                            <li>Not submit false, misleading, or fraudulent property information</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">5. No Guaranteed Offers</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Submitting your information through the Site does not guarantee an offer or obligation from JM Home Buyers to purchase your property. All transactions are subject to due diligence, property inspections, and mutual agreement between the parties.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">6. Intellectual Property</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            All content on this Site — including text, graphics, logos, images, and software — is the property of JM Home Buyers or its licensors and is protected under applicable intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content without our prior written consent.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">7. Third-Party Links</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Our Site may contain links to third-party websites or services that are not owned or controlled by JM Home Buyers. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party sites.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">8. Disclaimer of Warranties</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            The Site and all services are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied. JM Home Buyers does not warrant that the Site will be uninterrupted, error-free, or free from viruses or other harmful components.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">9. Limitation of Liability</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            To the fullest extent permitted by Florida law, JM Home Buyers and its owners, officers, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Site or our services, including but not limited to loss of profits, data, or other intangible losses.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">10. Indemnification</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            You agree to defend, indemnify, and hold harmless JM Home Buyers and its affiliates from and against any claims, liabilities, damages, losses, and expenses arising from your use of the Site or violation of these Terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">11. Governing Law</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            These Terms shall be governed by and construed in accordance with the laws of the State of Florida, without regard to its conflict of law provisions. Any legal disputes arising under these Terms shall be resolved exclusively in the state or federal courts located in the State of Florida.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">12. Changes to These Terms</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We reserve the right to update or modify these Terms at any time without prior notice. Changes will be effective immediately upon posting on the Site. Your continued use of the Site after any changes constitutes acceptance of the updated Terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">13. Contact Us</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If you have any questions about these Terms of Service, please contact us at:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-3">
                            <li>
                                <strong className="text-card-foreground">Email:</strong>{" "}
                                <a href="mailto:Michael@jmhomebuyers.com" className="text-primary hover:underline">
                                    Michael@jmhomebuyers.com
                                </a>
                            </li>
                            <li>
                                <strong className="text-card-foreground">Website:</strong>{" "}
                                <a href="https://jmhomebuyers.us" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                                    jmhomebuyers.us
                                </a>
                            </li>
                        </ul>
                    </section>

                </div>
            </div>
        </div>
    );
};

export default TermsOfService;
