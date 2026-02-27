"use client"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      q: "What topics does BlogHub cover?",
      a: "We cover modern web development topics including React, TypeScript, Node.js, performance optimization, CSS, and more.",
    },
    {
      q: "How often is new content published?",
      a: "We publish new articles weekly, covering the latest trends and best practices in web development.",
    },
    {
      q: "Can I download articles for offline reading?",
      a: "Premium subscribers can download articles as PDF files for offline access.",
    },
    {
      q: "How do highlights and bookmarks work?",
      a: "As a subscriber, you can highlight text within articles and bookmark articles for later reading. These are saved in your personal library.",
    },
    {
      q: "What is the paid call feature?",
      a: "Premium subscribers can book paid calls with our experts for one-on-one guidance and mentoring.",
    },
    {
      q: "Is there a free trial?",
      a: "Yes, you get 7 days free access to all premium features when you sign up for a subscription.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Frequently Asked Questions</h1>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary transition-colors"
              >
                <span className="font-semibold text-left">{faq.q}</span>
                <ChevronDown
                  size={20}
                  className={`transition-transform flex-shrink-0 ${openIndex === idx ? "rotate-180" : ""}`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-6 py-4 border-t border-border bg-secondary/30">
                  <p className="text-foreground">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
