// "use client"
// import { useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { mockBlogs } from "@/lib/mock-data"
// import { ArrowRight, BookOpen, Lock } from "lucide-react"

// export default function HomePage() {
//   const router = useRouter()

//   const featuredBlogs = mockBlogs.slice(0, 3)

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <section className="bg-gradient-to-b from-primary/10 to-background py-20 px-4">
//         <div className="max-w-6xl mx-auto text-center">
//           <h1 className="text-5xl md:text-6xl font-bold mb-6 text-pretty">Read the Best Tech Articles Online</h1>
//           <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
//             Deep dive into React, TypeScript, Node.js, and more with expert-written articles and tutorials.
//           </p>
//           <div className="flex gap-4 justify-center">
//             <Button size="lg" onClick={() => router.push("/blogs")} className="gap-2">
//               Start Reading <ArrowRight size={20} />
//             </Button>
//             <Button size="lg" variant="outline" onClick={() => router.push("/pricing")}>
//               View Plans
//             </Button>
//           </div>
//         </div>
//       </section>

//       {/* Featured Articles */}
//       <section className="py-16 px-4">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-3xl font-bold mb-12">Featured Articles</h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {featuredBlogs.map((blog) => (
//               <div
//                 key={blog.id}
//                 className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
//                 onClick={() => {
//                   router.push(`/blog/${blog.id}`)
//                 }}
//               >
//                 <div className="aspect-video bg-muted overflow-hidden">
//                   <img
//                     src={blog.coverImage || "/placeholder.svg?height=200&width=400"}
//                     alt={blog.title}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <div className="p-4">
//                   <div className="flex items-center gap-2 mb-2">
//                     <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">{blog.category}</span>
//                     {blog.premium && <Lock size={16} className="text-primary" />}
//                   </div>
//                   <h3 className="font-bold mb-2 line-clamp-2">{blog.title}</h3>
//                   <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{blog.excerpt}</p>
//                   <div className="flex justify-between text-xs text-muted-foreground">
//                     <span>{blog.author}</span>
//                     <span>{blog.readTime} min read</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="bg-primary/5 py-16 px-4">
//         <div className="max-w-2xl mx-auto text-center">
//           <BookOpen size={40} className="mx-auto mb-4 text-primary" />
//           <h2 className="text-3xl font-bold mb-4">Premium Content Awaits</h2>
//           <p className="text-lg text-muted-foreground mb-6">
//             Get unlimited access to premium articles, advanced tutorials, and exclusive content.
//           </p>
//           <Button size="lg" onClick={() => router.push("/pricing")}>
//             Explore Pricing Plans
//           </Button>
//         </div>
//       </section>
//     </div>
//   )
// }



"use client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { mockBlogs } from "@/lib/mock-data"
import { 
  ArrowRight, 
  BookOpen, 
  Lock, 
  TrendingUp, 
  Users, 
  Shield, 
  FileText, 
  Globe, 
  Star, 
  Headphones,
  Mic,
  Play,
  Download,
  Calendar,
  Clock,
  ChevronRight,
  Sparkles,
  CheckCircle,
  Award,
  Target,
  Zap,
  BarChart,
  Briefcase,
  Calculator,
  FileCheck,
  Search,
  Bell,
  FolderOpen,
  TrendingDown,
  HelpCircle,
  ExternalLink,
  Tag,
  BarChart3,
  PieChart,
  LineChart,
  ArrowUpRight,
  Eye,
  ThumbsUp,
  MessageSquare,
  Share2,
  Bookmark,
  Coffee,
  Rocket,
  Target as TargetIcon,
  Lightbulb,
  Users as UsersIcon,
  Clock as ClockIcon,
  CalendarDays,
  BadgeCheck
} from "lucide-react"
import { useState } from "react"
import BlogAboutSection from "../common/BlogAboutSection"
import BlogCategoriesSection from "../common/BlogCategoriesSection"
import TrendingAndLatestSection from "../common/TrendingAndLatestSection"
import CallToActionSection from "../common/CallToActionSection"

export default function HomePage() {
  const router = useRouter()
  const [activePlatform, setActivePlatform] = useState("all")
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  // Static content data
  const featuredBlogs = mockBlogs.slice(0, 3)
  const trendingBlogs = mockBlogs.slice(3, 6)
  const popularBlogs = mockBlogs.slice(0, 4)
  const latestUpdates = mockBlogs.slice(6, 9)
  const mustReads = mockBlogs.slice(2, 5)
  
  const platforms = [
    { id: "all", name: "All Platforms", icon: Globe, count: 156 },
    { id: "gst", name: "GST Portal", icon: Shield, count: 42 },
    { id: "tax", name: "Tax Updates", icon: TrendingUp, count: 38 },
    { id: "legal", name: "Legal Corner", icon: FileText, count: 27 },
    { id: "business", name: "Business Guide", icon: Briefcase, count: 35 },
    { id: "calculator", name: "Tax Calculator", icon: Calculator, count: 14 },
  ]

  const categories = [
    { 
      name: "GST Basics", 
      count: 28, 
      icon: BookOpen,
      description: "Fundamental concepts for beginners",
      color: "from-blue-500/20 to-blue-600/20"
    },
    { 
      name: "Compliance", 
      count: 42, 
      icon: Shield,
      description: "Stay compliant with regulations",
      color: "from-emerald-500/20 to-emerald-600/20"
    },
    { 
      name: "Tax Filing", 
      count: 56, 
      icon: FileText,
      description: "Step-by-step filing guides",
      color: "from-purple-500/20 to-purple-600/20"
    },
    { 
      name: "Case Studies", 
      count: 23, 
      icon: Users,
      description: "Real-world business examples",
      color: "from-amber-500/20 to-amber-600/20"
    },
    { 
      name: "Latest Updates", 
      count: 19, 
      icon: Bell,
      description: "Recent changes and notifications",
      color: "from-rose-500/20 to-rose-600/20"
    },
    { 
      name: "FAQs", 
      count: 67, 
      icon: HelpCircle,
      description: "Common questions answered",
      color: "from-indigo-500/20 to-indigo-600/20"
    },
  ]

  const stats = [
    { label: "Expert Articles", value: "850+", icon: FileText, change: "+12%", trend: "up" },
    { label: "Active Readers", value: "45K+", icon: Users, change: "+25%", trend: "up" },
    { label: "Monthly Updates", value: "50+", icon: Bell, change: "+8%", trend: "up" },
    { label: "Success Cases", value: "2.3K+", icon: Award, change: "+18%", trend: "up" },
  ]

  const testimonials = [
    {
      text: "This platform revolutionized our GST compliance process. The step-by-step guides saved us countless hours and potential penalties.",
      author: "Arjun Mehta",
      role: "Finance Director, Retail Chain",
      rating: 5,
      avatar: "AM",
      company: "RetailPro India"
    },
    {
      text: "As a tax consultant with 15 years experience, I find the analysis here more accurate and timely than any other resource available.",
      author: "Priya Sharma",
      role: "Senior Tax Consultant",
      rating: 5,
      avatar: "PS",
      company: "Sharma & Associates"
    },
    {
      text: "The case studies section helped us save ₹8.7 lakhs in potential fines. This platform pays for itself many times over.",
      author: "Rohan Kapoor",
      role: "CFO, Manufacturing Co.",
      rating: 5,
      avatar: "RK",
      company: "Precision Manufacturing"
    }
  ]

  const quickLinks = [
    { title: "GST Return Filing Guide", time: "8 min", icon: FileCheck, premium: false },
    { title: "Input Tax Credit Rules 2024", time: "12 min", icon: TargetIcon, premium: true },
    { title: "Latest GST Rate Changes", time: "6 min", icon: TrendingUp, premium: false },
    { title: "E-invoicing Compliance", time: "10 min", icon: CheckCircle, premium: false },
  ]

  const tools = [
    { name: "GST Calculator", icon: Calculator, description: "Calculate tax liabilities", color: "bg-blue-500/10" },
    { name: "Compliance Check", icon: Shield, description: "Verify your compliance status", color: "bg-emerald-500/10" },
    { name: "Document Generator", icon: FileText, description: "Create GST documents", color: "bg-purple-500/10" },
    { name: "Case Analyzer", icon: BarChart3, description: "Analyze similar cases", color: "bg-amber-500/10" },
  ]

  const trendingTopics = [
    { topic: "GST E-invoicing 2024", posts: 42, trend: "up" },
    { topic: "Input Tax Credit Rules", posts: 38, trend: "up" },
    { topic: "GST Rate Changes", posts: 56, trend: "up" },
    { topic: "Compliance Deadlines", posts: 29, trend: "neutral" },
    { topic: "Tax Saving Strategies", posts: 47, trend: "up" },
  ]



  



  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - DIVE INTO OUR GST UNIVERSE */}
      <section className="relative overflow-hidden py-28 px-4 bg-gradient-to-br from-primary/20 via-primary/5 to-background">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        </div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-background/80 backdrop-blur-sm border border-primary/20 shadow-lg mb-8">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-semibold text-primary">LIVE UPDATES • TRENDING NOW</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
                  Master GST
                </span>
                <br />
                <span className="text-foreground">Like Never Before</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
                Join 45,000+ professionals who trust our platform for accurate GST insights, 
                compliance guides, and expert analysis. Stay updated with real-time notifications.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-10">
                <Button 
                  size="lg" 
                  onClick={() => router.push("/blogs")} 
                  className="gap-3 px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                  <Play size={20} />
                  Explore Articles
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => router.push("/pricing")}
                  className="gap-3 px-8 py-6 text-lg rounded-full border-2 hover:bg-primary/5"
                >
                  <Sparkles size={20} />
                  Go Premium
                </Button>
                <Button 
                  size="lg" 
                  variant="ghost"
                  onClick={() => router.push("/tools")}
                  className="gap-3 px-6 py-6 text-lg"
                >
                  <Calculator size={20} />
                  Use Tools
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6">
                {stats.slice(0, 3).map((stat, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <stat.icon size={20} className="text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Right Side - Featured Card */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/5 rounded-3xl blur-xl opacity-50" />
              <div 
                className="relative bg-card border-2 border-primary/20 rounded-3xl p-8 shadow-2xl cursor-pointer group hover:border-primary/40 transition-all duration-500"
                onClick={() => router.push(`/blog/${featuredBlogs[0].id}`)}
                onMouseEnter={() => setHoveredCard(0)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center gap-2">
                    <Zap size={14} />
                    FEATURED
                  </span>
                </div>
                
                <div className="aspect-video rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-primary/10 to-primary/5">
                  <img
                    src={featuredBlogs[0].coverImage || "/placeholder.svg"}
                    alt={featuredBlogs[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                      {featuredBlogs[0].category}
                    </span>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock size={14} className="mr-1" />
                      {featuredBlogs[0].readTime} min read
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                    {featuredBlogs[0].title}
                  </h3>
                  
                  <p className="text-muted-foreground line-clamp-3">
                    {featuredBlogs[0].excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users size={18} className="text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">{featuredBlogs[0].author}</div>
                        <div className="text-xs text-muted-foreground">Expert Analyst</div>
                      </div>
                    </div>
                    <ArrowRight className={`text-primary transition-transform ${hoveredCard === 0 ? 'translate-x-2' : ''}`} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <BlogAboutSection/>

      {/* New Section: Quick Access Tools */}
      <BlogCategoriesSection/>

      {/* New Section: Trending Topics */}
      <TrendingAndLatestSection
      trendingTopics={trendingTopics}
      latestUpdates={latestUpdates}
    />

      {/* New Section: Categories Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 text-primary mb-4">
              <FolderOpen size={20} />
              <span className="font-semibold">EXPLORE BY CATEGORY</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">Comprehensive GST Resource Center</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to know about GST, organized for easy navigation
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <div
                  key={category.name}
                  className="group cursor-pointer"
                  onClick={() => {
                    router.push(`/category/${category.name.toLowerCase().replace(' ', '-')}`)
                  }}
                >
                  <div className={`bg-gradient-to-br ${category.color} border-2 border-border rounded-2xl p-8 hover:shadow-2xl hover:border-primary/50 transition-all duration-500 h-full`}>
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-16 h-16 rounded-xl bg-background/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon size={28} className="text-primary" />
                      </div>
                      <span className="text-2xl font-bold text-primary">{category.count}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{category.name}</h3>
                    <p className="text-muted-foreground mb-6">{category.description}</p>
                    <div className="flex items-center text-primary font-medium">
                      Browse Category
                      <ChevronRight size={18} className="ml-2 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* New Section: Expert Insights */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/5 via-background to-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 text-primary mb-4">
              <BadgeCheck size={20} />
              <span className="font-semibold">EXPERT INSIGHTS</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">Must-Read Guides</h2>
            <p className="text-xl text-muted-foreground">Essential reading for every GST professional</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mustReads.map((blog) => (
              <div
                key={blog.id}
                className="group cursor-pointer"
                onClick={() => router.push(`/blog/${blog.id}`)}
              >
                <div className="bg-card border-2 border-border rounded-2xl overflow-hidden hover:shadow-2xl hover:border-primary/50 transition-all duration-500 h-full flex flex-col">
                  <div className="aspect-[16/9] bg-gradient-to-br from-primary/10 to-secondary overflow-hidden">
                    <img
                      src={blog.coverImage || "/placeholder.svg"}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 rounded-full bg-background/90 backdrop-blur-sm text-sm font-semibold flex items-center gap-2">
                        <Target size={12} />
                        Must Read
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                        {blog.category}
                      </span>
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock size={14} />
                        {blog.readTime} min
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors flex-1">
                      {blog.title}
                    </h3>
                    <div className="mt-auto pt-4 border-t border-border">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <UsersIcon size={18} className="text-primary" />
                          </div>
                          <div>
                            <div className="font-medium">{blog.author}</div>
                            <div className="text-xs text-muted-foreground">Expert Contributor</div>
                          </div>
                        </div>
                        <ArrowRight className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section Enhanced */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 text-primary mb-4">
              <Star size={20} />
              <span className="font-semibold">TRUSTED BY PROFESSIONALS</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">What Our Community Says</h2>
            <p className="text-xl text-muted-foreground">Join 45,000+ satisfied professionals</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group bg-card border-2 border-border rounded-2xl p-8 hover:shadow-2xl hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < testimonial.rating ? "text-amber-500 fill-amber-500" : "text-muted"}
                    />
                  ))}
                </div>
                <p className="text-lg italic text-muted-foreground mb-8 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-lg">{testimonial.author}</div>
                    <div className="text-muted-foreground text-sm">{testimonial.role}</div>
                    <div className="text-primary text-sm font-medium mt-1">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
<CallToActionSection/>
    </div>
  )
}