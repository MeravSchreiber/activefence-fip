export interface Vendor {
  id: string
  name: string
  region: string
  skills: string[]
  performanceScore: number
  totalProjects: number
  completionRate: number
  recentFeedback: Feedback[]
  avatar?: string
  joinedDate: Date
  status: 'active' | 'inactive' | 'pending'
  specialties: VendorSpecialty[]
  languages: string[]
  timezone: string
  activeProject?: ActiveProject
}

export interface Feedback {
  id: string
  vendorId: string
  source: 'slack' | 'email' | 'monday' | 'manual'
  content: string
  sentiment: 'positive' | 'neutral' | 'negative'
  timestamp: Date
  projectId?: string
  analysis: {
    topics: string[]
    urgency: 'low' | 'medium' | 'high'
    actionRequired: boolean
    confidence: number
  }
  authorName?: string
  projectName?: string
}

export interface VendorSpecialty {
  name: string
  level: 'beginner' | 'intermediate' | 'expert'
  verified: boolean
}

export interface Project {
  id: string
  name: string
  type: 'translation' | 'webint' | 'content-review' | 'malware-analysis' | 'osint'
  status: 'active' | 'completed' | 'paused' | 'cancelled'
  vendorIds: string[]
  startDate: Date
  endDate?: Date
  urgency: 'low' | 'medium' | 'high'
  region: string
}

export interface ActiveProject {
  id: string
  name: string
  type: 'Translation' | 'OSINT' | 'Malware Analysis' | 'Content Review' | 'WEBINT' | 'Cryptocurrency Analysis' | 'Social Media Investigation' | 'Child Safety Research'
  status: 'In Progress' | 'Review' | 'Pending' | 'Nearly Complete'
  progress: number // percentage 0-100
  scope: string
  timeline: string
  dueDate: Date
  budget: number
  estimatedHours: number
  actualHours: number
}

export interface Communication {
  id: string
  source: 'slack' | 'email' | 'monday'
  vendorName: string
  message: string
  timestamp: Date
  priority: 'high' | 'medium' | 'low' // high = negative/urgent, medium = neutral, low = positive
  type: 'update' | 'question' | 'concern' | 'completion' | 'task_status'
  projectName?: string
  boardName?: string // for Monday.com
  taskStatus?: string // for Monday.com
}

export interface DashboardMetrics {
  totalVendors: number
  averagePerformance: number
  activeAlerts: number
  feedbackAnalyzedThisWeek: number
  trends: {
    totalVendors: number
    averagePerformance: number
    activeAlerts: number
    feedbackAnalyzedThisWeek: number
  }
}

export interface PerformanceData {
  date: string
  performance: number
  feedback: number
  projects: number
}

export interface AlertPattern {
  id: string
  type: 'performance-decline' | 'negative-feedback-spike' | 'missed-deadline' | 'skill-gap'
  title: string
  description: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  affectedVendors: string[]
  firstDetected: Date
  status: 'active' | 'investigating' | 'resolved'
  recommendations: string[]
}

export interface ExecutiveSummary {
  period: string
  overview: {
    totalVendors: number
    averagePerformance: number
    completedProjects: number
    feedbackVolume: number
  }
  topIssues: Array<{
    title: string
    impact: 'high' | 'medium' | 'low'
    affectedVendors: number
    description: string
  }>
  recommendations: Array<{
    priority: 'high' | 'medium' | 'low'
    action: string
    expectedImpact: string
    timeline: string
  }>
  performanceHeatmap: Array<{
    region: string
    skill: string
    score: number
    trend: 'improving' | 'stable' | 'declining'
  }>
}

export interface FilterOptions {
  regions: string[]
  skills: string[]
  performanceTiers: string[]
  sentiments: string[]
  urgencyLevels: string[]
  dateRange: {
    start: Date
    end: Date
  }
}