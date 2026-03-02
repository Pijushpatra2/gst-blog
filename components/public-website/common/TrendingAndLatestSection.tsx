"use client";

import { useRouter } from "next/navigation";
import {
  TrendingUp,
  TrendingDown,
  ChevronRight,
  CalendarDays,
  Clock,
  Eye,
  Bookmark,
  Share2,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TrendingAndLatestSection() {
  const router = useRouter();

  /* ================= MOCK DATA ================= */

  const trendingTopics = [
    { topic: "GST Returns", posts: 24, trend: "up" as const },
    { topic: "GST Registration", posts: 18, trend: "up" as const },
    { topic: "Input Tax Credit", posts: 15, trend: "down" as const },
    { topic: "E-Invoicing", posts: 12, trend: "up" as const },
    { topic: "GST Compliance", posts: 20, trend: "down" as const },
  ];

  const latestUpdates = [
    {
      id: 1,
      title: "Step-by-Step Guide to Filing GSTR-3B Online",
      excerpt:
        "Learn how to file GSTR-3B correctly with our detailed step-by-step guide, including common mistakes and compliance tips.",
      coverImage:
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c",
      category: "GST Filing",
      premium: false,
      date: "March 12, 2026",
      readTime: 6,
      views: "2.1K",
    },
    {
      id: 2,
      title: "Understanding Input Tax Credit (ITC) Rules in 2026",
      excerpt:
        "Explore the latest ITC eligibility rules, blocked credits, and documentation requirements under updated GST regulations.",
      coverImage:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85",
      category: "Input Tax Credit",
      premium: true,
      date: "March 10, 2026",
      readTime: 8,
      views: "3.4K",
    },
    {
      id: 3,
      title: "GST Registration Process for Small Businesses",
      excerpt:
        "Everything small businesses need to know about GST registration, threshold limits, documents, and approval timelines.",
      coverImage:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
      category: "GST Registration",
      premium: false,
      date: "March 8, 2026",
      readTime: 5,
      views: "1.7K",
    },
    {
      id: 4,
      title: "Latest GST Amendments & Compliance Updates",
      excerpt:
        "Stay updated with the most recent GST notifications, amendments, and compliance changes announced this month.",
      coverImage:
        "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
      category: "GST Updates",
      premium: true,
      date: "March 5, 2026",
      readTime: 7,
      views: "2.8K",
    },
  ];

  /* ================= COMPONENT ================= */

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* ================= LEFT SIDE – TRENDING ================= */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 bg-card border border-border rounded-3xl p-8 shadow-sm">
              
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 rounded-2xl bg-primary/10">
                  <TrendingUp size={22} className="text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Trending GST Topics</h2>
              </div>

              <div className="space-y-5">
                {trendingTopics.map((topic, index) => (
                  <div
                    key={topic.topic}
                    onClick={() =>
                      router.push(
                        `/topic/${topic.topic.toLowerCase().replace(/\s+/g, "-")}`
                      )
                    }
                    className="group flex items-center justify-between p-5 rounded-2xl bg-muted/40 hover:bg-primary/5 transition-all duration-300 cursor-pointer border border-transparent hover:border-primary/20"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-xl font-bold text-muted-foreground group-hover:text-primary transition-colors">
                        #{index + 1}
                      </div>
                      <div>
                        <div className="font-semibold">
                          {topic.topic}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {topic.posts} articles
                        </div>
                      </div>
                    </div>

                    <div
                      className={`flex items-center ${
                        topic.trend === "up"
                          ? "text-emerald-600"
                          : "text-muted-foreground"
                      }`}
                    >
                      {topic.trend === "up" ? (
                        <TrendingUp size={18} />
                      ) : (
                        <TrendingDown size={18} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE – LATEST ================= */}
          <div className="lg:col-span-2">
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10 gap-4">
              <div>
                <h2 className="text-3xl font-bold mb-2">
                  Latest GST Articles
                </h2>
                <p className="text-muted-foreground">
                  Stay updated with recent GST rules and compliance guides
                </p>
              </div>

              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => router.push("/latest")}
              >
                View All <ChevronRight size={16} />
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {latestUpdates.map((blog) => (
                <article
                  key={blog.id}
                  onClick={() => router.push(`/blog/${blog.id}`)}
                  className="group cursor-pointer bg-card rounded-3xl overflow-hidden border border-border hover:shadow-xl hover:border-primary/40 transition-all duration-300"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                        {blog.category}
                      </span>

                      {blog.premium && (
                        <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600">
                          <Lock size={12} />
                          Premium
                        </span>
                      )}

                      <span className="flex items-center gap-1 text-muted-foreground">
                        <CalendarDays size={12} />
                        {blog.date}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors">
                      {blog.title}
                    </h3>

                    <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
                      {blog.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Clock size={14} />
                          {blog.readTime} min
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye size={14} />
                          {blog.views}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Bookmark size={16} className="hover:text-primary transition-colors" />
                        <Share2 size={16} className="hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}