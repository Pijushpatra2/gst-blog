// "use client"
// import { useApp } from "../../app-provider"
// import { useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { mockSubscriptionPlans } from "@/lib/mock-data"
// import { Check } from "lucide-react"

// export default function PricingPage() {
//   const { state } = useApp()
//   const router = useRouter()

//   const handleSelectPlan = (planId: string) => {
//     if (!state.isLoggedIn) {
//       router.push("/register")
//     } else {
//       alert(`Selected ${planId} plan. In a real app, this would redirect to payment.`)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       <div className="max-w-6xl mx-auto px-4 py-12">
//         <div className="text-center mb-12">
//           <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
//           <p className="text-xl text-muted-foreground">Choose the perfect plan for your reading needs</p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-6">
//           {mockSubscriptionPlans.map((plan) => (
//             <div
//               key={plan.id}
//               className={`border rounded-lg p-8 relative ${
//                 plan.popular ? "border-primary shadow-lg scale-105" : "border-border"
//               }`}
//             >
//               {plan.popular && (
//                 <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
//                   Most Popular
//                 </div>
//               )}

//               <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
//               <div className="mb-6">
//                 <span className="text-4xl font-bold">${plan.price}</span>
//                 <span className="text-muted-foreground">/month</span>
//               </div>

//               <Button
//                 className="w-full mb-8"
//                 onClick={() => handleSelectPlan(plan.id)}
//                 variant={plan.popular ? "default" : "outline"}
//               >
//                 Get Started
//               </Button>

//               <div className="space-y-4">
//                 {plan.features.map((feature, idx) => (
//                   <div key={idx} className="flex items-center gap-3">
//                     <Check size={20} className="text-primary flex-shrink-0" />
//                     <span className="text-sm">{feature}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* FAQ Section */}
//         <div className="mt-16 max-w-2xl mx-auto">
//           <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
//           <div className="space-y-4">
//             {[
//               {
//                 q: "Can I cancel anytime?",
//                 a: "Yes, you can cancel your subscription at any time with no penalties.",
//               },
//               {
//                 q: "Do you offer refunds?",
//                 a: "We offer a 7-day money-back guarantee for new subscriptions.",
//               },
//               {
//                 q: "Can I upgrade my plan?",
//                 a: "Yes, you can upgrade or downgrade your plan at any time.",
//               },
//             ].map((item, idx) => (
//               <div key={idx} className="border border-border rounded-lg p-4">
//                 <h4 className="font-semibold mb-2">{item.q}</h4>
//                 <p className="text-muted-foreground text-sm">{item.a}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }




"use client"
import { useApp } from "../../app-provider"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { mockSubscriptionPlans } from "@/lib/mock-data"
import { 
  Check, 
  Sparkles, 
  Shield, 
  Zap, 
  Star, 
  Award, 
  Users, 
  HelpCircle, 
  X, 
  ChevronRight,
  TrendingUp,
  Globe,
  FileText,
  BookOpen,
  Headphones,
  Clock,
  Target,
  Rocket,
  BadgeCheck,
  Crown
} from "lucide-react"
import { useState } from "react"

export default function PricingPage() {
  const { state } = useApp()
  const router = useRouter()
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly")
  const [selectedPlan, setSelectedPlan] = useState<string>("pro")

  const handleSelectPlan = (planId: string) => {
    if (!state.isLoggedIn) {
      router.push("/register")
    } else {
      // Simulate payment process
      alert(`Selected ${planId} plan. Redirecting to payment...`)
    }
  }

  const features = [
    { icon: BookOpen, text: "Unlimited Article Access" },
    { icon: FileText, text: "Premium Content Library" },
    { icon: Shield, text: "Advanced Compliance Guides" },
    { icon: Users, text: "Expert Community Access" },
    { icon: Headphones, text: "Priority Support" },
    { icon: Clock, text: "Live Webinars & Updates" },
    { icon: Target, text: "Customized Recommendations" },
    { icon: Globe, text: "Multi-Platform Access" },
  ]

  const faqs = [
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period.",
      expanded: false
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 14-day money-back guarantee on all annual plans. Monthly plans can be cancelled with a 7-day pro-rated refund.",
      expanded: false
    },
    {
      question: "Can I upgrade or downgrade my plan?",
      answer: "Yes, you can change your plan at any time. Upgrades are immediate, downgrades take effect at the end of your billing cycle.",
      expanded: false
    },
    {
      question: "Is there a free trial?",
      answer: "We offer a 7-day free trial for all premium plans. No credit card required to start your trial.",
      expanded: false
    },
    {
      question: "Do you offer team or enterprise plans?",
      answer: "Yes! We offer custom enterprise solutions for teams of 10+. Contact our sales team for a personalized quote.",
      expanded: false
    },
    {
      question: "How often is content updated?",
      answer: "We update our content database daily with the latest GST regulations, compliance updates, and expert analysis.",
      expanded: false
    },
  ]

  const testimonials = [
    {
      text: "The premium content saved our business from a major compliance issue. Worth every penny!",
      author: "Rajesh Kumar",
      role: "CFO, TechCorp India",
      plan: "Pro",
      avatar: "RK"
    },
    {
      text: "As a tax consultant, the advanced guides have become an essential part of my toolkit.",
      author: "Priya Sharma",
      role: "Senior Tax Consultant",
      plan: "Business",
      avatar: "PS"
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden py-16 px-4 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/15 text-primary mb-6 border border-primary/20 backdrop-blur-sm">
              <Crown size={20} />
              <span className="font-semibold">PREMIUM ACCESS</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
                Unlock Premium
              </span>
              <br />
              <span className="text-foreground">GST Expertise</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Access comprehensive GST guides, advanced compliance tools, and expert insights designed for professionals.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-4 p-2 bg-secondary rounded-full mb-8">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                  billingCycle === "monthly"
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all relative ${
                  billingCycle === "yearly"
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Yearly Billing
                <span className="absolute -top-2 -right-2 px-2 py-1 bg-emerald-500 text-emerald-50 text-xs rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {mockSubscriptionPlans.map((plan) => {
            const isPopular = plan.popular
            const isSelected = selectedPlan === plan.id
            
            return (
              <div
                key={plan.id}
                className={`relative transition-all duration-300 ${
                  isSelected ? "scale-105 z-10" : "hover:scale-[1.02]"
                }`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <div className="px-6 py-2 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-sm font-semibold shadow-lg flex items-center gap-2">
                      <Star size={14} />
                      MOST POPULAR
                    </div>
                  </div>
                )}

                {/* Card */}
                <div className={`h-full rounded-2xl border-2 overflow-hidden transition-all ${
                  isSelected 
                    ? "border-primary shadow-2xl" 
                    : isPopular 
                      ? "border-primary/50 shadow-xl" 
                      : "border-border hover:border-primary/30"
                }`}>
                  {/* Header */}
                  <div className={`p-8 ${isPopular ? 'bg-gradient-to-r from-primary/10 to-primary/5' : 'bg-card'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold">{plan.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                      </div>
                      {isPopular && (
                        <Crown size={24} className="text-primary" />
                      )}
                    </div>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-bold">
                          ${billingCycle === "yearly" ? Math.round(plan.price * 12 * 0.8) / 12 : plan.price}
                        </span>
                        <div className="flex flex-col">
                          <span className="text-muted-foreground">per month</span>
                          {billingCycle === "yearly" && (
                            <span className="text-sm text-emerald-600 font-semibold">
                              Billed annually (${Math.round(plan.price * 12 * 0.8)}/year)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <Button
                      className={`w-full mb-6 rounded-full py-6 text-lg font-semibold ${
                        isSelected ? 'shadow-lg' : ''
                      }`}
                      onClick={() => handleSelectPlan(plan.id)}
                      variant={isPopular ? "default" : "outline"}
                      size="lg"
                    >
                      {state.isLoggedIn ? 'Get Started' : 'Start Free Trial'}
                      <ChevronRight size={20} className="ml-2" />
                    </Button>
                  </div>

                  {/* Features */}
                  <div className="p-8 bg-card">
                    <div className="space-y-4">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            isPopular ? 'bg-primary/20' : 'bg-secondary'
                          }`}>
                            <Check size={14} className={isPopular ? 'text-primary' : 'text-muted-foreground'} />
                          </div>
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Additional Benefits */}
                    <div className="mt-8 pt-8 border-t border-border">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary mb-1">
                            {plan.name === "Basic" ? "50+" : plan.name === "Pro" ? "200+" : "500+"}
                          </div>
                          <div className="text-xs text-muted-foreground">Premium Articles</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary mb-1">
                            {plan.name === "Basic" ? "24h" : plan.name === "Pro" ? "4h" : "1h"}
                          </div>
                          <div className="text-xs text-muted-foreground">Support Response</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Features Comparison */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Compare Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See how our plans stack up against each other
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="grid grid-cols-4 border-b border-border">
              <div className="p-6 border-r border-border font-semibold">Feature</div>
              {mockSubscriptionPlans.map((plan) => (
                <div key={plan.id} className="p-6 text-center font-semibold border-r border-border last:border-r-0">
                  {plan.name}
                </div>
              ))}
            </div>
            
            {features.slice(0, 6).map((feature, idx) => (
              <div key={idx} className="grid grid-cols-4 border-b border-border last:border-b-0">
                <div className="p-6 border-r border-border flex items-center gap-3">
                  <feature.icon size={20} className="text-primary" />
                  <span>{feature.text}</span>
                </div>
                {mockSubscriptionPlans.map((plan) => (
                  <div key={plan.id} className="p-6 text-center border-r border-border last:border-r-0">
                    {plan.features.includes(feature.text.split(" ")[0] + " " + feature.text.split(" ")[1]) ? (
                      <Check size={20} className="text-emerald-500 mx-auto" />
                    ) : (
                      <X size={20} className="text-muted-foreground/50 mx-auto" />
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Trusted by Professionals</h2>
            <p className="text-xl text-muted-foreground">See what our premium members are saying</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-card border-2 border-border rounded-2xl p-8 hover:border-primary/30 hover:shadow-xl transition-all">
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="text-amber-500 fill-amber-500" />
                  ))}
                </div>
                <p className="text-lg italic text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-lg">{testimonial.author}</div>
                    <div className="text-muted-foreground text-sm">{testimonial.role}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <BadgeCheck size={14} className="text-primary" />
                      <span className="text-primary text-sm font-medium">{testimonial.plan} Plan User</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enterprise CTA */}
        <div className="mb-20">
          <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-2xl border-2 border-primary/20 p-12 text-center">
            <div className="max-w-3xl mx-auto">
              <Rocket size={64} className="mx-auto mb-8 text-primary" />
              <h2 className="text-4xl font-bold mb-6">Need Custom Solutions?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                We offer custom enterprise plans for teams, educational institutions, and large organizations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="gap-3 px-8 py-6 text-lg rounded-full">
                  <Users size={20} />
                  Contact Sales
                </Button>
                <Button size="lg" variant="outline" className="gap-3 px-8 py-6 text-lg rounded-full">
                  <Headphones size={20} />
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">Find answers to common questions about our plans</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-card border-2 border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-all"
              >
                <button
                  className="w-full p-6 text-left flex items-center justify-between"
                  onClick={() => {
                    // Toggle FAQ expansion
                    faq.expanded = !faq.expanded
                  }}
                >
                  <div className="flex items-center gap-4">
                    <HelpCircle size={24} className="text-primary" />
                    <h4 className="text-lg font-semibold">{faq.question}</h4>
                  </div>
                  <ChevronRight size={20} className="text-muted-foreground" />
                </button>
                
                {faq.expanded && (
                  <div className="px-6 pb-6 pl-14">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 text-primary mb-6">
            <Shield size={20} />
            <span className="font-semibold">30-DAY MONEY-BACK GUARANTEE</span>
          </div>
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your GST Knowledge?</h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who trust our platform for accurate GST guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-3 px-8 py-6 text-lg rounded-full">
              <Sparkles size={20} />
              Start 7-Day Free Trial
            </Button>
            <Button size="lg" variant="outline" className="gap-3 px-8 py-6 text-lg rounded-full">
              <Zap size={20} />
              View All Features
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            No credit card required • Cancel anytime • 24/7 Support
          </p>
        </div>
      </div>
    </div>
  )
}