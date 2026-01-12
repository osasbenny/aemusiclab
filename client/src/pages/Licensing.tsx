import { Card } from "@/components/ui/card";

export default function Licensing() {
  return (
    <div className="container py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Licensing Agreement</h1>
        <p className="text-muted-foreground mb-8">Last Updated: January 12, 2026</p>

        <Card className="p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              This Licensing Agreement ("Agreement") governs the use of music beats and instrumentals ("Beats") purchased from AE Music Lab, operated by Armhen Entertainment. By purchasing a Beat, you ("Licensee") agree to be bound by the terms of this Agreement with the beat producer ("Licensor").
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. License Types</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              AE Music Lab offers the following license types. The specific license purchased will be indicated on your invoice and download receipt.
            </p>

            <div className="space-y-6 mt-6">
              <div className="bg-muted/30 p-6 rounded-lg border border-border">
                <h3 className="text-xl font-semibold mb-3">Basic License (MP3 Lease)</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>Non-exclusive rights to use the Beat</li>
                  <li>Up to 5,000 audio streams (Spotify, Apple Music, etc.)</li>
                  <li>Up to 2,000 music video streams (YouTube, Vimeo, etc.)</li>
                  <li>MP3 format delivery</li>
                  <li>Producer credit required in title: "(prod. by [Producer Name])"</li>
                  <li>No radio broadcasting rights</li>
                  <li>No performance rights</li>
                  <li>Cannot be used in TV, film, or commercials</li>
                </ul>
              </div>

              <div className="bg-muted/30 p-6 rounded-lg border border-border">
                <h3 className="text-xl font-semibold mb-3">Premium License (WAV Lease)</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>Non-exclusive rights to use the Beat</li>
                  <li>Up to 50,000 audio streams</li>
                  <li>Up to 100,000 music video streams</li>
                  <li>WAV and MP3 format delivery</li>
                  <li>Up to 2,000 physical copies (CDs, vinyl)</li>
                  <li>Radio broadcasting up to 2 stations</li>
                  <li>Up to 5 live performances</li>
                  <li>Producer credit required in title and liner notes</li>
                  <li>Cannot be used in TV, film, or commercials without additional licensing</li>
                </ul>
              </div>

              <div className="bg-muted/30 p-6 rounded-lg border border-border">
                <h3 className="text-xl font-semibold mb-3">Professional License (Trackout/Stems)</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>Non-exclusive rights to use the Beat</li>
                  <li>Unlimited audio and video streams</li>
                  <li>Up to 10,000 physical copies</li>
                  <li>WAV, MP3, and individual track stems delivery</li>
                  <li>Unlimited radio broadcasting</li>
                  <li>Unlimited live performances</li>
                  <li>One (1) music video monetization allowed</li>
                  <li>Producer credit required in title and liner notes</li>
                  <li>Limited synchronization rights for online content (YouTube, social media)</li>
                  <li>TV, film, and commercial use requires additional licensing</li>
                </ul>
              </div>

              <div className="bg-muted/30 p-6 rounded-lg border border-primary/50">
                <h3 className="text-xl font-semibold mb-3">Exclusive License</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>Exclusive rights to use the Beat (Beat removed from marketplace)</li>
                  <li>Unlimited distribution in all formats</li>
                  <li>Unlimited streams, downloads, and physical copies</li>
                  <li>WAV, MP3, and individual track stems delivery</li>
                  <li>Full synchronization rights (TV, film, commercials, video games)</li>
                  <li>Unlimited radio broadcasting and performances</li>
                  <li>Producer credit required (negotiable)</li>
                  <li>Ownership of master recording (underlying composition remains with producer)</li>
                  <li>Custom pricing - contact us for quote</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Grant of Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Upon successful payment and subject to the terms of this Agreement, Licensor grants Licensee:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>The right to record vocal and/or instrumental synchronization to the Beat</li>
              <li>The right to create a new song or musical work using the Beat</li>
              <li>The right to distribute and exploit the resulting work according to the purchased license type</li>
              <li>The right to perform the resulting work publicly (subject to license limitations)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Restrictions and Prohibited Uses</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Licensee agrees NOT to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Resell, lease, or sublicense the Beat to any third party</li>
              <li>Claim ownership or authorship of the Beat</li>
              <li>Register the Beat with any content ID system (YouTube, SoundCloud, etc.)</li>
              <li>Use the Beat in any unlawful manner or for illegal purposes</li>
              <li>Use the Beat in a way that defames, harasses, or promotes hate speech</li>
              <li>Remove or alter any producer tags, watermarks, or metadata</li>
              <li>Exceed the distribution limits specified in the purchased license</li>
              <li>Transfer or assign the license to another party without written consent</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Producer Credit Requirements</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Licensee must provide proper credit to the producer in the following manner:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li><strong>Song Title:</strong> Include "(prod. by [Producer Name])" or "(prod. [Producer Name])"</li>
              <li><strong>Streaming Platforms:</strong> Credit in song metadata and description</li>
              <li><strong>Physical Releases:</strong> Credit in liner notes and packaging</li>
              <li><strong>Music Videos:</strong> Credit in video description and on-screen credits</li>
              <li><strong>Social Media:</strong> Tag producer's social media accounts when applicable</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Failure to provide proper credit may result in license termination and legal action.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Ownership and Copyright</h2>
            <p className="text-muted-foreground leading-relaxed">
              The Beat and all underlying compositions, melodies, and musical elements remain the exclusive property and copyright of the Licensor. Licensee owns the copyright to any original lyrics, vocal performances, and arrangements added to the Beat, but not the Beat itself. This is a license agreement, not a transfer of ownership.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Royalties and Revenue Sharing</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For non-exclusive licenses:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Licensee retains 100% of recording revenue (sales, streams, downloads)</li>
              <li>Producer retains 100% of publishing/composition rights</li>
              <li>Licensee must register the song with their PRO (ASCAP, BMI, SESAC, etc.) and list the producer as a writer</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              For exclusive licenses, royalty splits are negotiable and will be specified in a separate agreement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Warranty and Liability</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Licensor warrants that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>They are the sole owner and creator of the Beat</li>
              <li>The Beat does not infringe on any third-party copyrights or intellectual property</li>
              <li>They have the full right and authority to grant this license</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Licensor's liability is limited to the amount paid for the license. Licensor is not liable for any indirect, incidental, or consequential damages arising from the use of the Beat.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. License Upgrades</h2>
            <p className="text-muted-foreground leading-relaxed">
              Licensee may upgrade their license at any time by paying the difference between the current license and the upgraded license. Contact us at info@aemusiclab.com to request an upgrade. Upgrades are subject to Beat availability (if Beat has been exclusively licensed, upgrades are not possible).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Term and Termination</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Non-exclusive licenses are perpetual and do not expire, provided Licensee complies with all terms. This Agreement may be terminated if:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Licensee breaches any term of this Agreement</li>
              <li>Licensee exceeds the distribution limits without upgrading</li>
              <li>Licensee fails to provide proper producer credit</li>
              <li>Licensee uses the Beat for prohibited purposes</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Upon termination, Licensee must cease all use and distribution of the Beat and destroy all copies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Governing Law and Disputes</h2>
            <p className="text-muted-foreground leading-relaxed">
              This Agreement shall be governed by the laws of South Africa. Any disputes arising from this Agreement shall be resolved through mediation or arbitration in Cape Town, South Africa, before resorting to litigation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">12. Entire Agreement</h2>
            <p className="text-muted-foreground leading-relaxed">
              This Agreement constitutes the entire agreement between Licensor and Licensee regarding the use of the Beat and supersedes all prior agreements or understandings. Any modifications must be made in writing and signed by both parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">13. Contact for Licensing Questions</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For questions about licensing, custom licenses, or exclusive deals, please contact us:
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
