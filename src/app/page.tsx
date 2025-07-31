"use client"

import Link from "next/link"
import { MetricCard } from "../components/ui/metric-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { PerformanceChart } from "../components/performance-chart"
import { dashboardMetrics, allFeedback } from "../data/mock-data"
import { mockVendors } from "../data/mock-vendors"

export default function Dashboard() {
  // Get unique recent feedback (no duplicate vendor names)
  const getUniqueRecentFeedback = () => {
    const seenVendors = new Set<string>()
    const uniqueFeedback = []
    
    for (const feedback of allFeedback) {
      if (!seenVendors.has(feedback.vendorId) && uniqueFeedback.length < 6) {
        seenVendors.add(feedback.vendorId)
        uniqueFeedback.push(feedback)
      }
    }
    return uniqueFeedback
  }
  
  const recentFeedback = getUniqueRecentFeedback()
  
  // Helper function to get vendor name by ID
  const getVendorName = (vendorId: string) => {
    const vendor = mockVendors.find(v => v.id === vendorId)
    return vendor ? vendor.name : `Vendor ${vendorId.replace('v', '')}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Comprehensive overview of vendor feedback and performance metrics
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/vendors">
          <MetricCard
            title="Total Vendors"
            value={dashboardMetrics.totalVendors}
            iconName="users"
            trend={{ value: dashboardMetrics.trends.totalVendors, direction: "up" }}
            className="cursor-pointer hover:shadow-md transition-shadow"
          />
        </Link>
        
        <Link href="/vendors">
          <MetricCard
            title="Avg Performance"
            value={`${dashboardMetrics.averagePerformance}%`}
            iconName="chart"
            trend={{ value: Math.abs(dashboardMetrics.trends.averagePerformance), direction: "down" }}
            formatValue={false}
            className="cursor-pointer hover:shadow-md transition-shadow"
          />
        </Link>
        
        <Link href="/patterns">
          <MetricCard
            title="Active Alerts"
            value={dashboardMetrics.activeAlerts}
            iconName="alert"
            trend={{ value: Math.abs(dashboardMetrics.trends.activeAlerts), direction: "down" }}
            className="cursor-pointer hover:shadow-md transition-shadow"
          />
        </Link>
        
        <Link href="/feedback">
          <MetricCard
            title="Feedback This Week"
            value={dashboardMetrics.feedbackAnalyzedThisWeek}
            iconName="message"
            trend={{ value: dashboardMetrics.trends.feedbackAnalyzedThisWeek, direction: "up" }}
            className="cursor-pointer hover:shadow-md transition-shadow"
          />
        </Link>
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
            <CardDescription>Vendor performance trends over time</CardDescription>
          </CardHeader>
          <CardContent>
            <PerformanceChart />
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Feedback</CardTitle>
            <CardDescription>Latest vendor feedback and analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentFeedback.map((feedback) => (
                <div key={feedback.id} className="flex items-center space-x-3">
                  <div className={`h-2 w-2 rounded-full ${
                    feedback.sentiment === 'positive' ? 'bg-green-500' :
                    feedback.sentiment === 'negative' ? 'bg-red-500' : 'bg-yellow-500'
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {getVendorName(feedback.vendorId)}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {feedback.content.substring(0, 40)}...
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Performers */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Performers</CardTitle>
            <CardDescription>Highest performing vendors this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Elena Popescu</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '94%'}}></div>
                  </div>
                  <span className="text-xs text-muted-foreground">94%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Maria Santos</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '97%'}}></div>
                  </div>
                  <span className="text-xs text-muted-foreground">97%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Sarah Mitchell</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '96%'}}></div>
                  </div>
                  <span className="text-xs text-muted-foreground">96%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Action Required</CardTitle>
            <CardDescription>Vendors needing attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Viktor Kowalski</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{width: '78%'}}></div>
                  </div>
                  <span className="text-xs text-muted-foreground">78%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Carlos Rodriguez</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{width: '83%'}}></div>
                  </div>
                  <span className="text-xs text-muted-foreground">83%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Miguel Silva</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{width: '84%'}}></div>
                  </div>
                  <span className="text-xs text-muted-foreground">84%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
