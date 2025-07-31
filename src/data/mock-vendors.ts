import { Vendor, Feedback } from "../types"

// Mock vendor data with realistic ActiveFence scenarios
export const mockVendors: Vendor[] = [
  {
    id: "v001",
    name: "Elena Popescu",
    region: "Eastern Europe",
    skills: ["Romanian", "Russian", "OSINT", "Social Media Investigation"],
    performanceScore: 94,
    totalProjects: 47,
    completionRate: 96,
    recentFeedback: [],
    joinedDate: new Date("2023-02-15"),
    status: "active",
    specialties: [
      { name: "OSINT Research", level: "expert", verified: true },
      { name: "Romanian Linguistics", level: "expert", verified: true },
      { name: "Social Media Analysis", level: "intermediate", verified: true }
    ],
    languages: ["Romanian", "Russian", "English"],
    timezone: "Europe/Bucharest",
    activeProject: {
      id: "proj-001",
      name: "Romanian Social Media Intelligence",
      type: "OSINT",
      status: "In Progress",
      progress: 75,
      scope: "Investigate coordinated inauthentic behavior across Romanian social platforms",
      timeline: "2 weeks",
      dueDate: new Date("2025-03-15"),
      budget: 1200,
      estimatedHours: 40,
      actualHours: 28
    }
  },
  {
    id: "v002",
    name: "Dmitri Volkov",
    region: "Eastern Europe",
    skills: ["Malware Analysis", "Reverse Engineering", "Python", "C++"],
    performanceScore: 89,
    totalProjects: 23,
    completionRate: 91,
    recentFeedback: [],
    joinedDate: new Date("2023-01-20"),
    status: "active",
    specialties: [
      { name: "Malware Analysis", level: "expert", verified: true },
      { name: "Reverse Engineering", level: "expert", verified: true },
      { name: "Python Development", level: "intermediate", verified: false }
    ],
    languages: ["Russian", "Ukrainian", "English"],
    timezone: "Europe/Kiev",
    activeProject: {
      id: "proj-002",
      name: "Banking Trojan Analysis",
      type: "Malware Analysis", 
      status: "Review",
      progress: 85,
      scope: "Reverse engineer new variant of Zeus banking malware targeting Ukrainian banks",
      timeline: "10 days",
      dueDate: new Date("2025-02-28"),
      budget: 2500,
      estimatedHours: 60,
      actualHours: 48
    }
  },
  {
    id: "v003",
    name: "Maria Santos",
    region: "South America",
    skills: ["Spanish", "Portuguese", "Content Moderation", "Child Safety"],
    performanceScore: 97,
    totalProjects: 62,
    completionRate: 98,
    recentFeedback: [],
    joinedDate: new Date("2022-08-10"),
    status: "active",
    specialties: [
      { name: "Content Moderation", level: "expert", verified: true },
      { name: "Child Safety Analysis", level: "expert", verified: true },
      { name: "Spanish Translation", level: "expert", verified: true }
    ],
    languages: ["Spanish", "Portuguese", "English"],
    timezone: "America/Sao_Paulo",
    activeProject: {
      id: "proj-003",
      name: "Child Exploitation Content Review",
      type: "Child Safety Research",
      status: "In Progress",
      progress: 45,
      scope: "Review and categorize 500 reported images for CSAM classification",
      timeline: "5 days",
      dueDate: new Date("2025-03-05"),
      budget: 800,
      estimatedHours: 25,
      actualHours: 12
    }
  },
  {
    id: "v004",
    name: "Ahmed Hassan",
    region: "Middle East",
    skills: ["Arabic", "Terrorism Research", "OSINT", "Geopolitical Analysis"],
    performanceScore: 85,
    totalProjects: 34,
    completionRate: 88,
    recentFeedback: [],
    joinedDate: new Date("2023-03-05"),
    status: "active",
    specialties: [
      { name: "Arabic Linguistics", level: "expert", verified: true },
      { name: "Terrorism Research", level: "expert", verified: true },
      { name: "OSINT Research", level: "intermediate", verified: true }
    ],
    languages: ["Arabic", "English", "French"],
    timezone: "Asia/Dubai",
    activeProject: {
      id: "proj-004",
      name: "ISIS Propaganda Network Analysis",
      type: "OSINT",
      status: "Nearly Complete",
      progress: 92,
      scope: "Map terrorist communication networks across Telegram and encrypted channels",
      timeline: "3 weeks",
      dueDate: new Date("2025-03-10"),
      budget: 3200,
      estimatedHours: 80,
      actualHours: 76
    }
  },
  {
    id: "v005",
    name: "Lisa Chen",
    region: "Asia Pacific",
    skills: ["Mandarin", "Cantonese", "Financial Crime", "Cryptocurrency Analysis"],
    performanceScore: 92,
    totalProjects: 39,
    completionRate: 94,
    recentFeedback: [],
    joinedDate: new Date("2022-11-12"),
    status: "active",
    specialties: [
      { name: "Mandarin Translation", level: "expert", verified: true },
      { name: "Financial Crime Analysis", level: "expert", verified: true },
      { name: "Cryptocurrency Investigation", level: "intermediate", verified: false }
    ],
    languages: ["Mandarin", "Cantonese", "English"],
    timezone: "Asia/Hong_Kong",
    activeProject: {
      id: "proj-005",
      name: "Cryptocurrency Laundering Investigation",
      type: "Cryptocurrency Analysis",
      status: "In Progress",
      progress: 68,
      scope: "Track Bitcoin transactions linked to darknet marketplace operators",
      timeline: "4 weeks",
      dueDate: new Date("2025-02-25"),
      budget: 4500,
      estimatedHours: 120,
      actualHours: 82
    }
  },
  {
    id: "v006",
    name: "Viktor Kowalski",
    region: "Eastern Europe",
    skills: ["Polish", "German", "Data Mining", "Network Analysis"],
    performanceScore: 78,
    totalProjects: 28,
    completionRate: 82,
    recentFeedback: [],
    joinedDate: new Date("2023-04-18"),
    status: "active",
    specialties: [
      { name: "Data Mining", level: "intermediate", verified: true },
      { name: "Polish Translation", level: "expert", verified: true },
      { name: "Network Analysis", level: "beginner", verified: false }
    ],
    languages: ["Polish", "German", "English"],
    timezone: "Europe/Warsaw",
    activeProject: {
      id: "proj-006",
      name: "Polish Market Data Mining",
      type: "WEBINT",
      status: "Pending",
      progress: 25,
      scope: "Extract and analyze data from Polish e-commerce platforms for fraud detection",
      timeline: "6 weeks",
      dueDate: new Date("2025-03-15"),
      budget: 1800,
      estimatedHours: 90,
      actualHours: 18
    }
  },
  {
    id: "v007",
    name: "Sarah Mitchell",
    region: "North America",
    skills: ["Content Analysis", "Machine Learning", "Python", "Data Science"],
    performanceScore: 96,
    totalProjects: 51,
    completionRate: 97,
    recentFeedback: [],
    joinedDate: new Date("2022-06-30"),
    status: "active",
    specialties: [
      { name: "Content Analysis", level: "expert", verified: true },
      { name: "Machine Learning", level: "expert", verified: true },
      { name: "Data Science", level: "expert", verified: true }
    ],
    languages: ["English"],
    timezone: "America/New_York",
    activeProject: {
      id: "proj-007",
      name: "AI Content Moderation Model",
      type: "Content Review",
      status: "In Progress",
      progress: 88,
      scope: "Train machine learning model for automated content classification",
      timeline: "8 weeks",
      dueDate: new Date("2025-02-25"),
      budget: 5000,
      estimatedHours: 200,
      actualHours: 176
    }
  },
  {
    id: "v008",
    name: "Yuki Tanaka",
    region: "Asia Pacific",
    skills: ["Japanese", "Korean", "Image Analysis", "Deep Web Research"],
    performanceScore: 88,
    totalProjects: 42,
    completionRate: 90,
    recentFeedback: [],
    joinedDate: new Date("2022-09-22"),
    status: "active",
    specialties: [
      { name: "Japanese Translation", level: "expert", verified: true },
      { name: "Image Analysis", level: "intermediate", verified: true },
      { name: "Deep Web Research", level: "expert", verified: true }
    ],
    languages: ["Japanese", "Korean", "English"],
    timezone: "Asia/Tokyo",
    activeProject: {
      id: "proj-008",
      name: "Japanese Gaming Platform Analysis",
      type: "Social Media Investigation",
      status: "In Progress",
      progress: 60,
      scope: "Investigate illegal gambling operations on Japanese gaming platforms",
      timeline: "4 weeks",
      dueDate: new Date("2025-02-28"),
      budget: 2200,
      estimatedHours: 55,
      actualHours: 33
    }
  },
  {
    id: "v009",
    name: "Thomas Weber",
    region: "Europe",
    skills: ["German", "French", "Cybersecurity", "Threat Intelligence"],
    performanceScore: 91,
    totalProjects: 36,
    completionRate: 93,
    recentFeedback: [],
    joinedDate: new Date("2023-01-08"),
    status: "active",
    specialties: [
      { name: "Cybersecurity", level: "expert", verified: true },
      { name: "Threat Intelligence", level: "expert", verified: true },
      { name: "German Translation", level: "expert", verified: true }
    ],
    languages: ["German", "French", "English"],
    timezone: "Europe/Berlin",
    activeProject: {
      id: "proj-009",
      name: "European Cybercrime Network Mapping",
      type: "OSINT",
      status: "Nearly Complete",
      progress: 95,
      scope: "Map cybercriminal networks operating across EU borders",
      timeline: "5 weeks",
      dueDate: new Date("2025-01-15"),
      budget: 3500,
      estimatedHours: 87,
      actualHours: 83
    }
  },
  {
    id: "v010",
    name: "Priya Sharma",
    region: "Asia Pacific",
    skills: ["Hindi", "Bengali", "Social Media Analysis", "Content Moderation"],
    performanceScore: 86,
    totalProjects: 45,
    completionRate: 89,
    recentFeedback: [],
    joinedDate: new Date("2022-12-03"),
    status: "active",
    specialties: [
      { name: "Hindi Translation", level: "expert", verified: true },
      { name: "Social Media Analysis", level: "intermediate", verified: true },
      { name: "Content Moderation", level: "expert", verified: true }
    ],
    languages: ["Hindi", "Bengali", "English"],
    timezone: "Asia/Kolkata"
  },
  {
    id: "v011",
    name: "Carlos Rodriguez",
    region: "South America",
    skills: ["Spanish", "Drug Trafficking Research", "OSINT", "Border Security"],
    performanceScore: 83,
    totalProjects: 29,
    completionRate: 86,
    recentFeedback: [],
    joinedDate: new Date("2023-02-28"),
    status: "active",
    specialties: [
      { name: "Drug Trafficking Research", level: "expert", verified: true },
      { name: "OSINT Research", level: "intermediate", verified: true },
      { name: "Spanish Translation", level: "expert", verified: true }
    ],
    languages: ["Spanish", "English"],
    timezone: "America/Mexico_City"
  },
  {
    id: "v012",
    name: "Anna Petrov",
    region: "Eastern Europe",
    skills: ["Russian", "Ukrainian", "Human Trafficking Research", "Legal Analysis"],
    performanceScore: 95,
    totalProjects: 38,
    completionRate: 97,
    recentFeedback: [],
    joinedDate: new Date("2022-10-15"),
    status: "active",
    specialties: [
      { name: "Human Trafficking Research", level: "expert", verified: true },
      { name: "Legal Analysis", level: "expert", verified: true },
      { name: "Russian Translation", level: "expert", verified: true }
    ],
    languages: ["Russian", "Ukrainian", "English"],
    timezone: "Europe/Moscow"
  },
  {
    id: "v013",
    name: "David Kim",
    region: "Asia Pacific",
    skills: ["Korean", "Gaming Industry Analysis", "Virtual Assets", "Blockchain"],
    performanceScore: 90,
    totalProjects: 33,
    completionRate: 91,
    recentFeedback: [],
    joinedDate: new Date("2023-03-20"),
    status: "active",
    specialties: [
      { name: "Gaming Industry Analysis", level: "expert", verified: true },
      { name: "Virtual Assets Analysis", level: "intermediate", verified: true },
      { name: "Korean Translation", level: "expert", verified: true }
    ],
    languages: ["Korean", "English"],
    timezone: "Asia/Seoul",
    activeProject: {
      id: "proj-010",
      name: "Cryptocurrency Exchange Investigation",
      type: "Cryptocurrency Analysis",
      status: "Review",
      progress: 78,
      scope: "Investigate suspicious transactions on Korean crypto exchanges",
      timeline: "3 weeks",
      dueDate: new Date("2025-02-20"),
      budget: 2800,
      estimatedHours: 70,
      actualHours: 55
    }
  },
  {
    id: "v014",
    name: "Fatima Al-Zahra",
    region: "Middle East",
    skills: ["Arabic", "Persian", "Extremism Research", "Radicalization Analysis"],
    performanceScore: 87,
    totalProjects: 31,
    completionRate: 90,
    recentFeedback: [],
    joinedDate: new Date("2022-07-14"),
    status: "active",
    specialties: [
      { name: "Extremism Research", level: "expert", verified: true },
      { name: "Radicalization Analysis", level: "expert", verified: true },
      { name: "Arabic Translation", level: "expert", verified: true }
    ],
    languages: ["Arabic", "Persian", "English"],
    timezone: "Asia/Tehran"
  },
  {
    id: "v015",
    name: "Miguel Silva",
    region: "South America",
    skills: ["Portuguese", "Environmental Crime", "Satellite Analysis", "GIS"],
    performanceScore: 84,
    totalProjects: 26,
    completionRate: 88,
    recentFeedback: [],
    joinedDate: new Date("2023-05-10"),
    status: "active",
    specialties: [
      { name: "Environmental Crime Analysis", level: "expert", verified: true },
      { name: "Satellite Analysis", level: "intermediate", verified: true },
      { name: "Portuguese Translation", level: "expert", verified: true }
    ],
    languages: ["Portuguese", "Spanish", "English"],
    timezone: "America/Sao_Paulo",
    activeProject: {
      id: "proj-011",
      name: "Amazon Deforestation Monitoring",
      type: "Content Review",
      status: "In Progress",
      progress: 42,
      scope: "Analyze satellite imagery for illegal deforestation activities",
      timeline: "7 weeks",
      dueDate: new Date("2025-03-15"),
      budget: 3800,
      estimatedHours: 95,
      actualHours: 40
    }
  }
]

// Helper function to generate feedback with realistic scenarios
function generateFeedback(vendorId: string, count: number): Feedback[] {
  const feedbackTemplates = [
    {
      sentiment: "positive" as const,
      templates: [
        "Excellent work on the {project} analysis. Very thorough research and accurate translations.",
        "Outstanding performance in identifying {threat} patterns. Quick turnaround time.",
        "Exceptional quality in the {region} investigation. Clear and detailed reporting.",
        "Great collaboration on the {skill} project. Professional communication throughout.",
        "Impressive accuracy in {language} content analysis. Exceeded expectations."
      ]
    },
    {
      sentiment: "neutral" as const,
      templates: [
        "Good work on {project}. Some minor formatting issues to address for next time.",
        "Delivered on time for {project}. Quality meets standards with room for improvement.",
        "Adequate performance on {skill} analysis. Consider additional context in future reports.",
        "Completed {project} requirements. Standard quality delivery.",
        "Met project deadlines. Technical accuracy is good, presentation could be enhanced."
      ]
    },
    {
      sentiment: "negative" as const,
      templates: [
        "Delays in {project} delivery impacted timeline. Need better communication next time.",
        "Quality issues identified in {language} translation. Requires revision.",
        "Missed key insights in {threat} analysis. More thorough investigation needed.",
        "Communication gaps during {project}. Slow response to clarification requests.",
        "Technical accuracy concerns in {skill} work. Additional training recommended."
      ]
    }
  ]

  const sources = ["slack", "email", "monday", "manual"] as const
  const projects = ["Operation Shield", "Project Lighthouse", "Initiative Safeguard", "Mission Clarity", "Task Phoenix"]
  const threats = ["malware", "extremist content", "child exploitation", "financial fraud", "terrorism"]
  const regions = ["Eastern European", "Middle Eastern", "Asian", "South American", "European"]
  const skills = ["OSINT", "linguistics", "content analysis", "threat intelligence", "technical analysis"]
  const languages = ["Russian", "Arabic", "Mandarin", "Spanish", "German", "Portuguese", "Korean", "Japanese"]

  const feedback: Feedback[] = []
  
  for (let i = 0; i < count; i++) {
    const sentimentCategory = feedbackTemplates[Math.floor(Math.random() * feedbackTemplates.length)]
    const template = sentimentCategory.templates[Math.floor(Math.random() * sentimentCategory.templates.length)]
    
    const content = template
      .replace("{project}", projects[Math.floor(Math.random() * projects.length)])
      .replace("{threat}", threats[Math.floor(Math.random() * threats.length)])
      .replace("{region}", regions[Math.floor(Math.random() * regions.length)])
      .replace("{skill}", skills[Math.floor(Math.random() * skills.length)])
      .replace("{language}", languages[Math.floor(Math.random() * languages.length)])

    feedback.push({
      id: `f${vendorId}_${i}`,
      vendorId,
      source: sources[Math.floor(Math.random() * sources.length)],
      content,
      sentiment: sentimentCategory.sentiment,
      timestamp: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000), // Last 90 days
      projectId: `proj_${Math.floor(Math.random() * 20)}`,
      analysis: {
        topics: [skills[Math.floor(Math.random() * skills.length)], threats[Math.floor(Math.random() * threats.length)]],
        urgency: Math.random() > 0.7 ? "high" : Math.random() > 0.4 ? "medium" : "low",
        actionRequired: Math.random() > 0.8,
        confidence: 0.7 + Math.random() * 0.3
      },
      authorName: "Project Manager",
      projectName: projects[Math.floor(Math.random() * projects.length)]
    })
  }

  return feedback.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
}

// Add feedback to vendors
mockVendors.forEach(vendor => {
  const feedbackCount = Math.floor(Math.random() * 8) + 2 // 2-9 feedback items per vendor
  vendor.recentFeedback = generateFeedback(vendor.id, feedbackCount)
})

export const allFeedback: Feedback[] = mockVendors.flatMap(vendor => vendor.recentFeedback)