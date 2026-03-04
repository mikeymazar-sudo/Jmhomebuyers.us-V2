import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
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
                            Privacy <span className="text-gradient">Policy</span>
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
                        <h2 className="text-xl font-bold text-card-foreground mb-3">1. Introduction</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            JM Home Buyers ("we," "us," or "our") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at{" "}
                            <a href="https://jmhomebuyers.us" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                                jmhomebuyers.us
                            </a>{" "}
                            (the "Site").
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">2. Information We Collect</h2>

                        <h3 className="text-lg font-semibold text-card-foreground mt-4 mb-2">Personal Information You Provide</h3>
                        <p className="text-muted-foreground leading-relaxed mb-3">
                            When you interact with our Site — such as submitting a contact form, requesting a cash offer, or reaching out to us — we may collect the following information:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Full name</li>
                            <li>Phone number</li>
                            <li>Property address and details</li>
                            <li>Any additional information you voluntarily provide</li>
                        </ul>

                        <h3 className="text-lg font-semibold text-card-foreground mt-4 mb-2">Automatically Collected Information</h3>
                        <p className="text-muted-foreground leading-relaxed mb-3">
                            When you visit our Site, we may automatically collect certain information about your device and usage, including:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>IP address and approximate geographic location</li>
                            <li>Browser type and version</li>
                            <li>Operating system</li>
                            <li>Pages visited and time spent on each page</li>
                            <li>Referring website or source</li>
                            <li>Device identifiers and other diagnostic data</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">3. How We Use Your Information</h2>
                        <p className="text-muted-foreground leading-relaxed mb-3">
                            We use the information we collect for the following purposes:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>To respond to your inquiries and provide property evaluations</li>
                            <li>To communicate with you about potential offers on your property</li>
                            <li>To improve our Site, services, and user experience</li>
                            <li>To send follow-up communications related to your inquiry (you may opt out at any time)</li>
                            <li>To comply with legal obligations and protect our rights</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">4. Cookies and Tracking Technologies</h2>
                        <p className="text-muted-foreground leading-relaxed mb-3">
                            Our Site may use cookies, web beacons, tracking pixels (including Meta/Facebook Pixel), and similar tracking technologies to enhance your browsing experience, measure advertising effectiveness, and gather analytics data. These technologies help us understand how visitors interact with our Site so we can improve it.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            You can control cookie preferences through your browser settings. Disabling cookies may affect certain features of the Site.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">5. How We Share Your Information</h2>
                        <p className="text-muted-foreground leading-relaxed mb-3">
                            We do not sell, rent, or trade your personal information to third parties. We may share your information in the following limited circumstances:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>
                                <strong className="text-card-foreground">Service Providers:</strong> We may share information with trusted third-party vendors who assist us in operating the Site, conducting our business, or servicing you (e.g., CRM tools, analytics platforms, advertising platforms)
                            </li>
                            <li>
                                <strong className="text-card-foreground">Legal Compliance:</strong> We may disclose information if required by law, regulation, subpoena, or legal process
                            </li>
                            <li>
                                <strong className="text-card-foreground">Business Transfers:</strong> In the event of a merger, sale, or acquisition, your information may be transferred as part of the business assets
                            </li>
                            <li>
                                <strong className="text-card-foreground">With Your Consent:</strong> We may share information for other purposes if you provide explicit consent
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">6. Data Security</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We implement reasonable administrative, technical, and physical security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">7. Data Retention</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When your information is no longer needed, we will securely delete or anonymize it.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">8. Your Rights</h2>
                        <p className="text-muted-foreground leading-relaxed mb-3">
                            Depending on your jurisdiction, you may have certain rights regarding your personal information, including:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>The right to access the personal information we hold about you</li>
                            <li>The right to request correction of inaccurate information</li>
                            <li>The right to request deletion of your personal information</li>
                            <li>The right to opt out of marketing communications</li>
                        </ul>
                        <p className="text-muted-foreground leading-relaxed mt-3">
                            To exercise any of these rights, please contact us at{" "}
                            <a href="mailto:Michael@jmhomebuyers.com" className="text-primary hover:underline">
                                Michael@jmhomebuyers.com
                            </a>
                            . We will respond to your request within a reasonable timeframe.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">9. Children's Privacy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Our Site is not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected personal information from a child under 18, we will take steps to delete that information promptly.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">10. Third-Party Links</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Our Site may contain links to third-party websites that are not operated by us. We have no control over and are not responsible for the privacy practices of those sites. We encourage you to review the privacy policies of any third-party sites you visit.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">11. Changes to This Privacy Policy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date. We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-card-foreground mb-3">12. Contact Us</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:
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

export default PrivacyPolicy;
