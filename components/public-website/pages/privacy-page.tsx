"use client"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

        <div className="space-y-8 text-foreground">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
            <p>
              We collect information you provide to us directly, including your name, email address, and subscription
              preferences. We also collect information about how you interact with our site through analytics and
              cookies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
            <p>
              We use your information to provide and improve our services, communicate with you, and personalize your
              experience. We may also use your information to send you marketing communications if you have opted in.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Data Security</h2>
            <p>
              We implement appropriate security measures to protect your personal information. However, no security
              system is impenetrable, and we cannot guarantee the complete security of your data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Third-Party Services</h2>
            <p>
              Our website may include links to third-party websites and services that are not operated by BlogHub. We
              are not responsible for the privacy practices of these external sites.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page, and we will
              notify you if the changes are significant.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
