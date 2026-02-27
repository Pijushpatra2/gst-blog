// Mock data for the entire application
export interface Blog {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  fullContent: string
  author: string
  category: string
  tags: string[]
  coverImage: string
  published: string
  readTime: number
  premium: boolean
  likes: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: "user" | "admin"
  subscription: "free" | "pro" | "premium"
  subscriptionEnd?: string
  bookmarkedBlogs: string[]
}

export interface Highlight {
  id: string
  blogId: string
  userId: string
  text: string
  color: string
  createdAt: string
}

export interface Bookmark {
  blogId: string
  userId: string
  createdAt: string
  readingPosition: number // Percentage of blog read (0-100)
  readingPositionText?: string // Last few words to help identify position
}

export interface ConfusionMark {
  id: string
  blogId: string
  blogTitle: string
  userId: string
  userName: string
  message: string
  createdAt: string
}

export interface Message {
  id: string
  fromId: string
  toId: string
  blogId?: string
  content: string
  timestamp: string
  read: boolean
}

export interface PaidCall {
  id: string
  userId: string
  userName: string
  duration: 15 | 30 | 60
  scheduledDate: string
  scheduledTime: string
  status: "booked" | "completed" | "cancelled"
  amount: number
}

export interface SubscriptionPlan {
  id: string
  name: string
  price: number
  features: string[]
  popular?: boolean
}

// Mock Blogs - GST/GSTR-9 Content
export const mockBlogs: Blog[] = [
  {
    id: "1",
    title: "When Will GSTR 9/9C Be Enabled for FY 2024-25?",
    slug: "gstr-9-9c-enabled-fy-2024-25",
    excerpt: "Understand when your GSTR-9/9C for FY 2024-25 will be enabled and what conditions must be met.",
    content:
      "Once all due returns in Form GSTR 1 and GSTR 3B for FY 2024-25 are filed, GSTR 9/9C will be automatically enabled in the system...",
    fullContent:
      "Once all due returns in Form GSTR 1 and GSTR 3B for FY 2024-25 are filed, GSTR 9/9C will be automatically enabled in the system. GSTR-9/9C is a compilation of GSTR-3B and GSTR-1. If any GSTR-1 or GSTR-3B is pending, then GSTR-9/9C will not be enabled on the portal. It is important to ensure all relevant returns are filed timely to avoid delays in GSTR-9 filing. Once enabled, the system will auto-populate relevant tables based on your filed returns.",
    author: "FCA Kapil Jain",
    category: "GSTR-9",
    tags: ["gstr9", "gst", "compliance", "fy2024-25"],
    coverImage: "/performance-metrics-dashboard.jpg",
    published: "2025-02-15",
    readTime: 5,
    premium: false,
    likes: 128,
  },
  {
    id: "2",
    title: "Complete Guide to GSTR-9 Table 8A and ITC Reconciliation",
    slug: "gstr-9-table-8a-itc-guide",
    excerpt: "Master the intricacies of GSTR-9 Table 8A and how it handles inward supplies and ITC auto-population.",
    content:
      "Table 8A of GSTR 9 for FY 2024-25 captures details of documents pertaining to FY 2024-25 appearing in GSTR 2B...",
    fullContent:
      "Table 8A of GSTR 9 for FY 2024-25 captures the details of documents/records pertaining to FY 2024-25 appearing in GSTR 2B. Therefore, Table 8A of GSTR 9 will include all inward supplies pertaining to FY 2024-25 appearing in GSTR 2B of FY 2024-25 and will also include invoices pertaining to FY 2024-25 appearing in GSTR 2B of next year 2025-26 between April 2025 to October 2025. Importantly, it will exclude invoices pertaining to previous FY 2023-24 appearing in GSTR 2B between April 2024 to October 2024. Example: If Mr. Mohan purchased goods from Mr. Deepak on 10/03/2025 but Deepak filed his GSTR-1 for March 2025 late (on 15/04/2025), this invoice won't appear in Mohan's GSTR-2B for FY 2024-25. However, it will still be reflected in Table 8A of GSTR-9 for FY 2024-25, allowing Mr. Mohan to rely on Table 8A instead of GSTR-2B for determining eligible ITC for that year.",
    author: "FCA Manish Kumar",
    category: "GSTR-9",
    tags: ["gstr9", "table8a", "itc", "gst-compliance"],
    coverImage: "/css-grid-layout-design.jpg",
    published: "2025-02-16",
    readTime: 12,
    premium: true,
    likes: 287,
  },
  {
    id: "3",
    title: "ITC Reversal and Reclaim Rules: Complete Scenario Analysis",
    slug: "itc-reversal-reclaim-rules",
    excerpt: "Learn how to properly report ITC that has been claimed, reversed, and reclaimed across different financial years.",
    content:
      "When ITC pertaining to FY 2024-25 is claimed, reversed and reclaimed within the same FY, the reporting must follow specific guidelines...",
    fullContent:
      "When ITC pertaining to FY 2024-25 is claimed, reversed and reclaimed within the same FY, the reporting must follow specific guidelines. Table 6A of GSTR 9 is auto-populated from Table 4A (1 to 5) of GSTR 3B for entire FY from April 2024 to March 2025. In such cases, the claim should be reported in Table 6B, reversal in Table 7 (Tables 7A to 7H), and reclaimed amount in Table 6H. Example: Mr A claimed Rs 100 (IGST) in April 2024 and reversed it in October 2024 due to non-payment within 180 days. The same was reclaimed in March 2025 after payment. The reporting is as follows: 1) Original claim in Table 6B, 2) Reversal in Table 7A, 3) Reclaim in Table 6H. By following this treatment, all tables will be properly reconciled. The ITC will appear in Table 8A only once, ensuring that 6B = 8B = 8A.",
    author: "FCA Kapil Jain",
    category: "GSTR-9",
    tags: ["itc", "reversal", "rule37", "gst-compliance"],
    coverImage: "/react-code-screen.png",
    published: "2025-02-17",
    readTime: 14,
    premium: true,
    likes: 356,
  },
  {
    id: "4",
    title: "Table 6A1 Explained: Handling Previous Year ITC in Current FY",
    slug: "table-6a1-previous-year-itc",
    excerpt: "Understanding Table 6A1 of GSTR-9 and how it handles ITC from previous financial years claimed in current year.",
    content:
      "Table 6A1 of GSTR 9 for FY 2024-25 captures the ITC of preceding FY (2023-24) claimed by the recipient in the current FY (2024-25)...",
    fullContent:
      "Table 6A1 of GSTR 9 for FY 2024-25 captures the ITC of preceding FY (2023-24) claimed by the recipient in the current FY (2024-25) till the specified time period and is also included in Table 6A of GSTR 9 for FY 2024-25. However, any ITC pertaining to FY 2023-24 or any other preceding financial years which has been reclaimed during current FY (2024-25) on account of Rule 37/37A will not be reported in Table 6A1 of GSTR 9. The amount calculated in Table 6A2 (6A minus 6A1) is the ITC pertaining to current FY (2024-25) which needs to be bifurcated between 6B to 6H. As the ITC of preceding FY (2023-24) has been excluded through Table 6A1, it will not create a difference in Table 6J of GSTR 9. This new table design ensures proper segregation of previous year and current year ITC for accurate reporting and reconciliation.",
    author: "FCA Manish Kumar",
    category: "GSTR-9",
    tags: ["table6a1", "itc", "previous-year", "gstr9"],
    coverImage: "/typescript-code-typing.jpg",
    published: "2025-02-18",
    readTime: 10,
    premium: false,
    likes: 192,
  },
  {
    id: "5",
    title: "GSTR-1A Amendments and Their Impact on GSTR-9 Table 4 & 5",
    slug: "gstr-1a-amendments-gstr9",
    excerpt: "Discover how supplies added or amended through GSTR-1A are considered in GSTR-9 auto-population.",
    content:
      "From FY 2024-25, supplies added or amended through GSTR 1A will also be considered along with GSTR 1 and IFF...",
    fullContent:
      "From FY 2024-25, supplies added or amended through GSTR 1A will also be considered along with GSTR 1 and IFF for the purpose of auto-population in Table 4 and Table 5 of GSTR 9. GSTR-1A serves as an updation or correction statement to GSTR-1. Any amendments made through GSTR-1A will automatically form part of Table 4 and Table 5 of GSTR-9. For example, suppose Mr. X files his GSTR-1 for March 2025 on 11th April 2025, and subsequently files GSTR-1A for the same month on 17th April 2025 to make certain corrections or amendments. In such a case, Tables 4 and 5 of GSTR-9 for FY 2024-25 will include the data from GSTR-1, duly updated with the amendments made in GSTR-1A of March 2025. Thus, GSTR-9 will capture the final, updated figures of outward supplies after incorporating all GSTR-1A adjustments for the relevant financial year.",
    author: "FCA Kapil Jain",
    category: "GSTR-9",
    tags: ["gstr1a", "amendments", "table4", "table5"],
    coverImage: "/node-js-server-architecture-diagram.jpg",
    published: "2025-02-19",
    readTime: 8,
    premium: false,
    likes: 215,
  },
  {
    id: "6",
    title: "IMS Dashboard Impact on GSTR-9: Clarified",
    slug: "ims-dashboard-gstr9-impact",
    excerpt: "Understanding whether IMS Dashboard actions have any direct impact on your GSTR-9 filing.",
    content:
      "IMS does not have direct impact on GSTR 9. The documents/records which are accepted or deemed accepted would have appeared...",
    fullContent:
      "IMS does not have direct impact on GSTR 9. The documents/records which are accepted or deemed accepted would have appeared in GSTR 2B and hence will form part of Table 8A of GSTR 9 for FY 2024-25. As GSTR 9 will take the data from GSTR 2B where GSTR 3B has already been filed. There is no linkage between IMS and GSTR-9. GSTR-9 is a compilation of GSTR-3B and GSTR-1. If any invoices which are pending in IMS will not impact GSTR-9 in any manner. The key point is that GSTR-9 relies on the data that has already been reported in GSTR-3B and GSTR-1, not on the status of documents in the IMS Dashboard. Therefore, you should focus on timely filing of GSTR-1 and GSTR-3B rather than worrying about IMS status for GSTR-9 purposes.",
    author: "FCA Manish Kumar",
    category: "GSTR-9",
    tags: ["ims", "gstr9", "compliance", "clarity"],
    coverImage: "/profile-avatar.jpg",
    published: "2025-02-20",
    readTime: 6,
    premium: false,
    likes: 143,
  },
]

// Mock current user (simulating logged-in user)
export const mockCurrentUser: User = {
  id: "user-1",
  name: "John Doe",
  email: "john@example.com",
  avatar: "/profile-avatar.jpg",
  role: "user",
  subscription: "premium",
  subscriptionEnd: "2024-12-31",
  bookmarkedBlogs: ["1", "4"],
}

// Mock admin user
export const mockAdminUser: User = {
  id: "admin-1",
  name: "Admin User",
  email: "admin@example.com",
  avatar: "/admin-avatar.png",
  role: "admin",
  subscription: "premium",
}

// Mock subscription plans
export const mockSubscriptionPlans: SubscriptionPlan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    features: ["Access to free blogs", "Basic features", "1 highlight per blog"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 9.99,
    popular: true,
    features: ["All premium blogs", "Unlimited highlights", "Bookmark articles", "Message admin", "30-min calls"],
  },
  {
    id: "premium",
    name: "Premium",
    price: 19.99,
    features: ["Everything in Pro", "Priority support", "60-min calls", "Advanced analytics", "Ad-free experience"],
  },
]

// Mock categories
export const mockCategories = ["All", "GSTR-9", "GST Compliance", "ITC Management", "Taxation"]
