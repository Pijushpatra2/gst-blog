"use client"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">About BlogHub</h1>

        <div className="space-y-8 text-lg text-foreground">
          <section>
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p>
              BlogHub is dedicated to making high-quality technical content accessible to developers worldwide. We
              believe in sharing knowledge and fostering a community of continuous learners.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Who We Are</h2>
            <p>
              Founded in 2023, BlogHub brings together expert developers, writers, and educators to create comprehensive
              guides, tutorials, and insights on modern web development technologies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">What We Offer</h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>In-depth technical articles on React, TypeScript, Node.js, and more</li>
              <li>Practical tutorials with real-world examples</li>
              <li>Best practices and industry insights</li>
              <li>A supportive community of developers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Our Values</h2>
            <p>
              We value quality, clarity, and accessibility. Our goal is to make complex technical concepts easy to
              understand for developers at all levels.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
