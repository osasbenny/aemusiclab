import { Card } from "@/components/ui/card";

export default function Refund() {
  return (
    <div className="container py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Refund Policy</h1>
        <p className="text-muted-foreground mb-8">Last Updated: January 12, 2026</p>

        <Card className="p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Overview</h2>
            <p className="text-muted-foreground leading-relaxed">
              At AE Music Lab, we strive to provide high-quality beats and excellent customer service. Due to the digital nature of our products, all sales are generally final. However, we understand that exceptional circumstances may arise, and we are committed to working with our customers to resolve any issues.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. General Refund Policy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>All sales of digital beats and licenses are final.</strong> Once a beat has been purchased and the download link has been delivered, refunds are generally not available. This policy is in place because:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Digital products cannot be "returned" once downloaded</li>
              <li>You receive immediate access to the full product upon purchase</li>
              <li>Preview snippets are available before purchase to evaluate the beat</li>
              <li>License terms and usage rights are clearly stated before checkout</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Eligible Refund Circumstances</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may consider refund requests in the following exceptional circumstances:
            </p>

            <div className="space-y-4">
              <div className="bg-muted/30 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Technical Issues</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4 text-sm">
                  <li>Corrupted or damaged audio files that cannot be played</li>
                  <li>Incorrect file format delivered (e.g., MP3 instead of WAV when WAV was purchased)</li>
                  <li>Missing stems or track files for Trackout licenses</li>
                  <li>Download link not working or expired before first download</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-2 italic">
                  Note: We will first attempt to resolve technical issues by providing replacement files before issuing a refund.
                </p>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Duplicate Purchase</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4 text-sm">
                  <li>You accidentally purchased the same beat twice</li>
                  <li>You purchased the same license type multiple times for one beat</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-2 italic">
                  Note: Refund will be issued for the duplicate purchase only. Original purchase remains valid.
                </p>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Unauthorized Transaction</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4 text-sm">
                  <li>Your payment method was used without your authorization</li>
                  <li>Fraudulent charge on your account</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-2 italic">
                  Note: You must report unauthorized transactions within 48 hours and provide supporting documentation.
                </p>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Incorrect Product Description</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4 text-sm">
                  <li>Beat significantly differs from the preview (wrong beat delivered)</li>
                  <li>License terms materially misrepresented at time of purchase</li>
                  <li>BPM, key, or genre information grossly inaccurate</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Non-Refundable Circumstances</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Refunds will <strong>NOT</strong> be issued in the following situations:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Change of mind after purchase ("I don't like the beat anymore")</li>
              <li>Buyer's remorse or impulse purchase regret</li>
              <li>Inability to use the beat creatively or write lyrics to it</li>
              <li>Disagreement with license terms after purchase (terms are available before checkout)</li>
              <li>Finding a similar or better beat elsewhere</li>
              <li>Project cancellation or change in creative direction</li>
              <li>Lack of technical skills to use stems or trackout files</li>
              <li>Compatibility issues with your DAW or software (standard file formats are provided)</li>
              <li>Exceeding license distribution limits (you must upgrade your license)</li>
              <li>Beat being exclusively licensed to another artist after your non-exclusive purchase</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Refund Request Process</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To request a refund, you must:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground ml-4">
              <li>Contact us at <strong>info@aemusiclab.com</strong> within <strong>7 days</strong> of purchase</li>
              <li>Include your order number, transaction ID, and purchase date</li>
              <li>Provide a detailed explanation of the issue</li>
              <li>Include screenshots, error messages, or other supporting evidence if applicable</li>
              <li>Allow us 3-5 business days to review your request</li>
            </ol>
            <p className="text-muted-foreground leading-relaxed mt-4">
              We will investigate your claim and respond with our decision. If approved, refunds will be processed within 7-10 business days to the original payment method.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Partial Refunds</h2>
            <p className="text-muted-foreground leading-relaxed">
              In certain cases, we may offer partial refunds or store credit as an alternative to full refunds. This may apply when the issue can be partially resolved or when the beat has already been used or distributed. Partial refund amounts are determined on a case-by-case basis at our sole discretion.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. License Downgrades</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you accidentally purchased a higher-tier license than intended (e.g., Premium instead of Basic), you may request a license downgrade and partial refund within 24 hours of purchase, provided:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>You have not distributed or released any music using the beat</li>
              <li>You have not downloaded the trackout/stems files (for Professional licenses)</li>
              <li>The beat has not been exclusively licensed since your purchase</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              The refund amount will be the difference between the two license types, minus a 10% processing fee.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Chargebacks and Disputes</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Please contact us directly before initiating a chargeback or payment dispute.</strong> Chargebacks are costly and time-consuming for small businesses. We are committed to resolving any issues fairly and promptly.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              If you initiate a chargeback without contacting us first:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Your license will be immediately revoked</li>
              <li>You must cease all use and distribution of the beat</li>
              <li>Your account may be permanently banned from future purchases</li>
              <li>We reserve the right to pursue legal action for unauthorized use</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Refund Processing Time</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Approved refunds are processed as follows:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li><strong>Credit/Debit Cards:</strong> 5-10 business days (depending on your bank)</li>
              <li><strong>PayPal:</strong> 3-5 business days</li>
              <li><strong>Other Payment Methods:</strong> 7-14 business days</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Please note that we process refunds immediately upon approval, but the time it takes for the funds to appear in your account depends on your financial institution.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. License Revocation Upon Refund</h2>
            <p className="text-muted-foreground leading-relaxed">
              If a refund is issued, your license to use the beat is immediately revoked. You must:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Delete all copies of the beat from your devices and storage</li>
              <li>Remove any songs created with the beat from all platforms</li>
              <li>Cease all distribution, performance, and exploitation of works using the beat</li>
              <li>Destroy any physical copies (CDs, vinyl, etc.) containing the beat</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Continued use of the beat after a refund constitutes copyright infringement and may result in legal action.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Exclusive License Refunds</h2>
            <p className="text-muted-foreground leading-relaxed">
              Exclusive licenses are custom agreements and are non-refundable once the beat has been removed from the marketplace and exclusive rights have been granted. Any refund requests for exclusive licenses must be negotiated directly with the producer and AE Music Lab management.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">12. Customer Support</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Before requesting a refund, please reach out to our support team. Many issues can be quickly resolved through:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Re-sending download links</li>
              <li>Providing replacement files</li>
              <li>Clarifying license terms</li>
              <li>Offering technical assistance</li>
              <li>Suggesting alternative beats</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              We're here to help and want you to be satisfied with your purchase.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">13. Changes to This Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to modify this Refund Policy at any time. Changes will be effective immediately upon posting to our website. Your purchase constitutes acceptance of the Refund Policy in effect at the time of purchase.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">14. Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For refund requests, questions, or concerns, please contact us:
            </p>
            <div className="bg-muted/50 p-4 rounded-lg space-y-2">
              <p className="text-foreground"><strong>AE Music Lab</strong></p>
              <p className="text-muted-foreground">A Division of Armhen Entertainment</p>
              <p className="text-muted-foreground">19 Loop Street, Cape Town City Centre</p>
              <p className="text-muted-foreground">Cape Town, South Africa</p>
              <p className="text-muted-foreground">Email: info@aemusiclab.com</p>
              <p className="text-muted-foreground">Phone: +27 69 923 0893</p>
              <p className="text-muted-foreground mt-4 text-sm italic">
                Please include your order number and transaction details when contacting us about refunds.
              </p>
            </div>
          </section>
        </Card>
      </div>
    </div>
  );
}
