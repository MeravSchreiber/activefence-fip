import { DashboardMetrics, PerformanceData, AlertPattern, ExecutiveSummary, Project, Communication } from "../types"
import { mockVendors, allFeedback } from "./mock-vendors"

// Re-export allFeedback for use in other components
export { allFeedback }

// Calculate dashboard metrics from vendor data
export const dashboardMetrics: DashboardMetrics = {
  totalVendors: mockVendors.length,
  averagePerformance: Math.round(mockVendors.reduce((sum, v) => sum + v.performanceScore, 0) / mockVendors.length),
  activeAlerts: 8,
  feedbackAnalyzedThisWeek: allFeedback.filter(f => {
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    return f.timestamp > weekAgo
  }).length,
  trends: {
    totalVendors: 12, // +12% from last month
    averagePerformance: -2, // -2% from last month
    activeAlerts: -25, // -25% from last month
    feedbackAnalyzedThisWeek: 18 // +18% from last week
  }
}

// Performance trend data for charts
export const performanceData: PerformanceData[] = [
  { date: "Jan 2024", performance: 87, feedback: 142, projects: 23 },
  { date: "Feb 2024", performance: 89, feedback: 156, projects: 28 },
  { date: "Mar 2024", performance: 85, feedback: 178, projects: 31 },
  { date: "Apr 2024", performance: 91, feedback: 203, projects: 35 },
  { date: "May 2024", performance: 88, feedback: 189, projects: 29 },
  { date: "Jun 2024", performance: 92, feedback: 167, projects: 33 },
  { date: "Jul 2024", performance: 90, feedback: 195, projects: 38 }
]

// Mock projects data
export const mockProjects: Project[] = [
  {
    id: "proj_001",
    name: "Operation Shield",
    type: "osint",
    status: "active",
    vendorIds: ["v001", "v004", "v009"],
    startDate: new Date("2024-06-01"),
    urgency: "high",
    region: "Eastern Europe"
  },
  {
    id: "proj_002",
    name: "Project Lighthouse",
    type: "content-review",
    status: "active",
    vendorIds: ["v003", "v010"],
    startDate: new Date("2024-06-15"),
    urgency: "medium",
    region: "Global"
  },
  {
    id: "proj_003",
    name: "Initiative Safeguard",
    type: "malware-analysis",
    status: "completed",
    vendorIds: ["v002", "v009"],
    startDate: new Date("2024-05-01"),
    endDate: new Date("2024-06-30"),
    urgency: "high",
    region: "North America"
  },
  {
    id: "proj_004",
    name: "Mission Clarity",
    type: "translation",
    status: "active",
    vendorIds: ["v005", "v008", "v013"],
    startDate: new Date("2024-07-01"),
    urgency: "low",
    region: "Asia Pacific"
  },
  {
    id: "proj_005",
    name: "Task Phoenix",
    type: "webint",
    status: "paused",
    vendorIds: ["v006", "v011"],
    startDate: new Date("2024-05-15"),
    urgency: "medium",
    region: "South America"
  }
]

// Mock alert patterns
export const alertPatterns: AlertPattern[] = [
  {
    id: "alert_001",
    type: "performance-decline",
    title: "Performance Decline: Eastern Europe Region",
    description: "3 vendors in Eastern Europe showing consistent performance decline over the past 2 weeks",
    severity: "medium",
    affectedVendors: ["v006", "v011"],
    firstDetected: new Date("2024-07-15"),
    status: "active",
    recommendations: [
      "Schedule 1:1 feedback sessions with affected vendors",
      "Review recent project complexity and workload distribution",
      "Provide additional training resources for identified skill gaps"
    ]
  },
  {
    id: "alert_002",
    type: "negative-feedback-spike",
    title: "Increased Negative Feedback: Translation Projects",
    description: "40% increase in negative feedback for translation projects in the past week",
    severity: "high",
    affectedVendors: ["v013", "v015"],
    firstDetected: new Date("2024-07-20"),
    status: "investigating",
    recommendations: [
      "Review translation quality standards with vendors",
      "Implement additional QA checkpoints for translation work",
      "Consider pairing junior translators with senior mentors"
    ]
  },
  {
    id: "alert_003",
    type: "missed-deadline",
    title: "Deadline Concerns: OSINT Projects",
    description: "2 OSINT projects experiencing delays, potential impact on client deliverables",
    severity: "high",
    affectedVendors: ["v001", "v004"],
    firstDetected: new Date("2024-07-18"),
    status: "active",
    recommendations: [
      "Reassign additional resources to critical OSINT projects",
      "Establish daily check-ins with project leads",
      "Review scope and timeline feasibility"
    ]
  },
  {
    id: "alert_004",
    type: "skill-gap",
    title: "Skill Gap: Cryptocurrency Analysis",
    description: "Growing demand for cryptocurrency analysis expertise not met by current vendor skills",
    severity: "medium",
    affectedVendors: [],
    firstDetected: new Date("2024-07-10"),
    status: "active",
    recommendations: [
      "Recruit specialists in cryptocurrency and blockchain analysis",
      "Provide cryptocurrency analysis training to existing financial crime experts",
      "Partner with external cryptocurrency investigation services"
    ]
  },
  {
    id: "alert_005",
    type: "performance-decline",
    title: "Communication Issues: Project Coordination",
    description: "Increased reports of communication delays affecting project coordination",
    severity: "low",
    affectedVendors: ["v006", "v012"],
    firstDetected: new Date("2024-07-12"),
    status: "resolved",
    recommendations: [
      "Implement standardized communication protocols",
      "Set up dedicated Slack channels for urgent project updates",
      "Establish clear response time expectations"
    ]
  }
]

// Mock executive summary
export const executiveSummary: ExecutiveSummary = {
  period: "Q2 2024",
  overview: {
    totalVendors: mockVendors.length,
    averagePerformance: dashboardMetrics.averagePerformance,
    completedProjects: 12,
    feedbackVolume: allFeedback.length
  },
  topIssues: [
    {
      title: "Regional Performance Variations",
      impact: "medium",
      affectedVendors: 5,
      description: "Eastern European vendors showing 8% lower performance than global average, primarily in technical analysis projects"
    },
    {
      title: "Translation Quality Concerns",
      impact: "high",
      affectedVendors: 3,
      description: "Increased quality issues in translation projects, affecting client satisfaction and requiring additional review cycles"
    },
    {
      title: "OSINT Capacity Constraints",
      impact: "high",
      affectedVendors: 8,
      description: "High demand for OSINT expertise outpacing vendor capacity, leading to project delays and resource conflicts"
    }
  ],
  recommendations: [
    {
      priority: "high",
      action: "Implement Regional Training Program",
      expectedImpact: "15% improvement in regional performance consistency",
      timeline: "4-6 weeks"
    },
    {
      priority: "high",
      action: "Enhanced Translation QA Process",
      expectedImpact: "Reduce translation revisions by 30%",
      timeline: "2-3 weeks"
    },
    {
      priority: "medium",
      action: "OSINT Vendor Recruitment Drive",
      expectedImpact: "25% increase in OSINT capacity",
      timeline: "8-12 weeks"
    },
    {
      priority: "medium",
      action: "Cross-training Initiative",
      expectedImpact: "Improved flexibility and reduced single points of failure",
      timeline: "6-8 weeks"
    }
  ],
  performanceHeatmap: [
    { region: "Eastern Europe", skill: "OSINT", score: 87, trend: "stable" },
    { region: "Eastern Europe", skill: "Translation", score: 82, trend: "declining" },
    { region: "Eastern Europe", skill: "Technical Analysis", score: 79, trend: "declining" },
    { region: "Asia Pacific", skill: "OSINT", score: 91, trend: "improving" },
    { region: "Asia Pacific", skill: "Translation", score: 94, trend: "stable" },
    { region: "Asia Pacific", skill: "Technical Analysis", score: 88, trend: "improving" },
    { region: "Middle East", skill: "OSINT", score: 89, trend: "stable" },
    { region: "Middle East", skill: "Translation", score: 86, trend: "stable" },
    { region: "Middle East", skill: "Technical Analysis", score: 84, trend: "improving" },
    { region: "South America", skill: "OSINT", score: 85, trend: "stable" },
    { region: "South America", skill: "Translation", score: 96, trend: "improving" },
    { region: "South America", skill: "Technical Analysis", score: 81, trend: "stable" },
    { region: "North America", skill: "OSINT", score: 93, trend: "improving" },
    { region: "North America", skill: "Translation", score: 89, trend: "stable" },
    { region: "North America", skill: "Technical Analysis", score: 95, trend: "improving" }
  ]
}

// Mock AI analysis function
export async function analyzeFeedback(text: string) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))
  
  // Simple sentiment analysis simulation
  const positiveWords = ["excellent", "outstanding", "great", "impressive", "exceptional", "good", "professional"]
  const negativeWords = ["delays", "issues", "concerns", "problems", "missed", "poor", "inadequate"]
  const urgentWords = ["urgent", "critical", "immediate", "asap", "high priority", "escalate"]
  
  const words = text.toLowerCase().split(/\s+/)
  const positiveCount = words.filter(word => positiveWords.some(pw => word.includes(pw))).length
  const negativeCount = words.filter(word => negativeWords.some(nw => word.includes(nw))).length
  const urgentCount = words.filter(word => urgentWords.some(uw => word.includes(uw))).length
  
  let sentiment: "positive" | "neutral" | "negative" = "neutral"
  if (positiveCount > negativeCount) sentiment = "positive"
  else if (negativeCount > positiveCount) sentiment = "negative"
  
  let urgency: "low" | "medium" | "high" = "low"
  if (urgentCount > 0) urgency = "high"
  else if (negativeCount > 0) urgency = "medium"
  
  // Extract topics (simplified)
  const skillKeywords = ["osint", "translation", "analysis", "research", "investigation", "content", "malware", "technical"]
  const topics = skillKeywords.filter(skill => text.toLowerCase().includes(skill))
  
  // Extract vendor mentions (simplified - in real app would use NER)
  const vendorMentions = mockVendors
    .filter(vendor => text.toLowerCase().includes(vendor.name.toLowerCase()))
    .map(vendor => vendor.name)
  
  // Enhanced actionable insights
  const actionableInsights = []
  
  // Risk assessment insights
  if (sentiment === "negative" && urgency === "high") {
    actionableInsights.push("🚨 CRITICAL: Schedule emergency 1:1 with vendor within 24 hours")
    actionableInsights.push("📋 Document issues for vendor performance review")
  } else if (sentiment === "negative") {
    actionableInsights.push("⚠️ Schedule follow-up discussion with vendor within 3 days")
    actionableInsights.push("📊 Monitor vendor's next 2 deliverables closely")
  }
  
  // Project impact analysis
  if (urgency === "high") {
    actionableInsights.push("🎯 Escalate to project manager immediately")
    actionableInsights.push("📝 Update project timeline and risk register")
  }
  
  // Specific domain insights
  if (topics.includes("translation")) {
    if (sentiment === "negative") {
      actionableInsights.push("🌐 Review translation quality standards and provide style guide")
      actionableInsights.push("👥 Consider pairing with senior translator for mentoring")
    } else if (sentiment === "positive") {
      actionableInsights.push("✅ Consider this vendor for future high-priority translation projects")
    }
  }
  
  if (topics.includes("osint") || topics.includes("investigation")) {
    if (sentiment === "negative") {
      actionableInsights.push("🔍 Provide additional OSINT tools and training resources")
      actionableInsights.push("📚 Review investigation methodology with vendor")
    }
  }
  
  if (topics.includes("malware") || topics.includes("technical")) {
    if (sentiment === "negative") {
      actionableInsights.push("🛡️ Update technical documentation and analysis frameworks")
      actionableInsights.push("🤝 Connect vendor with technical specialist for support")
    }
  }
  
  // Vendor relationship recommendations
  if (vendorMentions.length > 0) {
    actionableInsights.push(`👤 Update vendor profile for: ${vendorMentions.join(", ")}`)
  }
  
  // Performance tracking
  if (sentiment === "positive") {
    actionableInsights.push("⭐ Add positive feedback to vendor's performance record")
    actionableInsights.push("🏆 Consider for 'Vendor of the Month' recognition")
  }
  
  // Default helpful action if no specific insights
  if (actionableInsights.length === 0) {
    actionableInsights.push("📈 Log feedback in vendor performance tracking system")
    actionableInsights.push("📧 Send acknowledgment email to stakeholders")
  }
  
  return {
    sentiment,
    topics,
    urgency,
    vendorMentions,
    actionableInsights,
    confidence: 0.7 + Math.random() * 0.3
  }
}

// Mock communications data for Slack and Monday.com integrations
export const mockCommunications: Communication[] = [
  // High priority (negative/urgent) communications first
  {
    id: "comm-001",
    source: "slack",
    vendorName: "Viktor Kowalski",
    message: "I'm having major issues with the data mining project. The servers keep crashing and I've lost 2 days of work.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    priority: "high",
    type: "concern",
    projectName: "Network Analysis"
  },
  {
    id: "comm-002",
    source: "email",
    vendorName: "Ahmed Hassan",
    message: "Need urgent clarification on the terrorist network mapping. Some sources seem outdated and I'm concerned about accuracy.",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    priority: "high",
    type: "question",
    projectName: "ISIS Propaganda Network Analysis"
  },
  {
    id: "comm-003",
    source: "monday",
    vendorName: "Maria Santos",
    message: "Task status changed to 'Blocked' - Need approval for sensitive content review procedures",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    priority: "high",
    type: "task_status",
    projectName: "Child Exploitation Content Review",
    boardName: "Content Review Board",
    taskStatus: "Blocked"
  },
  
  // Medium priority (neutral) communications
  {
    id: "comm-004",
    source: "slack",
    vendorName: "Dmitri Volkov",
    message: "Making progress on the banking trojan analysis. Found some interesting obfuscation techniques. Will have preliminary results by EOD.",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    priority: "medium",
    type: "update",
    projectName: "Banking Trojan Analysis"
  },
  {
    id: "comm-005",
    source: "monday",
    vendorName: "Lisa Chen",
    message: "Task updated: 'Transaction Analysis' moved to In Progress. Found suspicious patterns in Bitcoin wallet cluster.",
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
    priority: "medium",
    type: "task_status",
    projectName: "Cryptocurrency Laundering Investigation",
    boardName: "Financial Crime Board",
    taskStatus: "In Progress"
  },
  {
    id: "comm-006",
    source: "email",
    vendorName: "Elena Popescu",
    message: "Weekly check-in: OSINT research is on track. Identified 15 suspicious accounts so far. Need guidance on next steps for deep investigation.",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
    priority: "medium",
    type: "update",
    projectName: "Romanian Social Media Intelligence"
  },
  
  // Low priority (positive) communications last
  {
    id: "comm-007",
    source: "slack",
    vendorName: "Sarah Mitchell",
    message: "Great news! Completed the content analysis ahead of schedule. Quality metrics are looking excellent - 97% accuracy rate.",
    timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000), // 18 hours ago
    priority: "low",
    type: "completion",
    projectName: "Content Analysis Project"
  },
  {
    id: "comm-008",
    source: "monday",
    vendorName: "Thomas Weber",
    message: "Task completed: 'Threat Intelligence Report' - Ready for review. All deliverables uploaded to secure portal.",
    timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000), // 1.5 days ago
    priority: "low",
    type: "completion",
    projectName: "Cybersecurity Analysis",
    boardName: "Security Board",
    taskStatus: "Ready for Review"
  },
  {
    id: "comm-009",
    source: "email",
    vendorName: "Anna Petrov",
    message: "Thank you for the project assignment. I'm excited to work on the human trafficking research. Will start immediately and provide daily updates.",
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000), // 2 days ago
    priority: "low",
    type: "update",
    projectName: "Human Trafficking Research"
  }
]