import { Card } from "@/components/ui/card";

export default function Terms() {
  return (
    <div className="container py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last Updated: January 12, 2026</p>

        <Card className="p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing and using AE Music Lab ("the Service"), operated by Armhen Entertainment, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              AE Music Lab provides a platform for purchasing, licensing, and collaborating on music beats and instrumentals. Our services include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Beat marketplace for purchasing and licensing music</li>
              <li>Collaboration tools for artists and producers</li>
              <li>Music submission and review services</li>
              <li>Digital download delivery of purchased content</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. User Accounts and Registration</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              When creating an account with us, you must provide accurate, complete, and current information. You are responsible for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Maintaining the confidentiality of your account credentials</li>
              <li>All activities that occur under your account</li>
              <li>Notifying us immediately of any unauthorized use</li>
              <li>Ensuring your contact information remains current</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Purchases and Payments</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              All purchases made through AE Music Lab are subject to the following terms:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Prices are listed in USD and may change without notice</li>
              <li>Payment processing is handled securely through Stripe</li>
              <li>You must provide valid payment information</li>
              <li>Digital downloads are delivered immediately upon successful payment</li>
              <li>All sales are final unless otherwise stated in our Refund Policy</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Intellectual Property Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The Service and its original content, features, and functionality are owned by Armhen Entertainment and are protected by international copyright, trademark, and other intellectual property laws. When you purchase a beat:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>You receive a license to use the beat as specified in the Licensing Agreement</li>
              <li>Ownership of the underlying composition remains with the producer</li>
              <li>You may not resell, redistribute, or sublicense beats without explicit permission</li>
              <li>Producer credit must be given as specified in the license</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. User-Generated Content</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              When you submit music, vocals, or other content to AE Music Lab:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>You retain ownership of your original content</li>
              <li>You grant us a non-exclusive license to review, store, and process your submissions</li>
              <li>You confirm that you have all necessary rights to submit the content</li>
              <li>You agree not to submit content that infringes on third-party rights</li>
              <li>We reserve the right to remove any content that violates these terms</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Prohibited Uses</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You agree not to use the Service for any unlawful purpose or in any way that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Violates any applicable law or regulation</li>
              <li>Infringes on intellectual property rights of others</li>
              <li>Transmits harmful code, viruses, or malware</li>
              <li>Attempts to gain unauthorized access to our systems</li>
              <li>Harasses, abuses, or harms other users</li>
              <li>Impersonates any person or entity</li>
              <li>Engages in fraudulent activity or payment disputes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Collaboration Services</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              When using our collaboration features:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>We facilitate connections between artists and producers but are not party to any agreements made</li>
              <li>You are responsible for negotiating and documenting collaboration terms</li>
              <li>We are not liable for disputes arising from collaborations</li>
              <li>All collaboration agreements should be documented in writing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              To the maximum extent permitted by law, Armhen Entertainment and AE Music Lab shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or other intangible losses resulting from your use of the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Disclaimer of Warranties</h2>
            <p className="text-muted-foreground leading-relaxed">
              The Service is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, secure, or error-free.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Termination</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to terminate or suspend your account and access to the Service immediately, without prior notice, for conduct that we believe violates these Terms of Service or is harmful to other users, us, or third parties, or for any other reason at our sole discretion.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">12. Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to modify these Terms of Service at any time. We will notify users of any material changes by updating the "Last Updated" date. Your continued use of the Service after such modifications constitutes acceptance of the updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">13. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of South Africa, without regard to its conflict of law provisions. Any disputes shall be resolved in the courts of Cape Town, South Africa.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">14. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="bg-muted/50 p-4 rounded-lg space-y-2">
              <p className="text-foreground"><strong>AE Music Lab</strong></p>
              <p className="text-muted-foreground">A Division of Armhen Entertainment</p>
              <p className="text-muted-foreground">19 Loop Street, Cape Town City Centre</p>
              <p className="text-muted-foreground">Cape Town, South Africa</p>
              <p className="text-muted-foreground">Email: info@aemusiclab.com</p>
              <p className="text-muted-foreground">Phone: +27 69 923 0893</p>
            </div>
          </section>
        </Card>
      </div>
    </div>
  );
}
