"use client"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>

        <div className="space-y-8 text-foreground">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
            <p>
              Welcome to BlogHub. These Terms & Conditions govern your use of our website and services. By accessing and
              using this site, you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. User Responsibilities</h2>
            <p>
              You agree to use this site only for lawful purposes and in a way that does not infringe upon the rights of
              others or restrict their use and enjoyment of the website. Prohibited behavior includes harassing or
              causing distress or inconvenience to any person, transmitting obscene or offensive content, or disrupting
              the normal flow of dialogue.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Intellectual Property Rights</h2>
            <p>
              All content on BlogHub, including articles, tutorials, and other materials, is protected by copyright and
              other intellectual property laws. You may not reproduce, distribute, or transmit any content without prior
              written permission from BlogHub.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Disclaimer of Warranties</h2>
            <p>
              This site is provided on an "as-is" basis. BlogHub makes no representations or warranties of any kind,
              express or implied, as to the operation of this site or the information, content, or materials included on
              this site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Limitation of Liability</h2>
            <p>
              BlogHub will not be liable for any damages or losses, including but not limited to, direct, indirect,
              incidental, punitive, and consequential damages, arising from your use of or inability to use the
              materials on this site.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
