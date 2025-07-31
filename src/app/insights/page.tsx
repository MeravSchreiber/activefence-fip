"use client"

import * as React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Badge } from "../../components/ui/badge"
import { executiveSummary } from "../../data/mock-data"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

export default function InsightsPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [showSummary, setShowSummary] = useState(false)
  const [selectedExport, setSelectedExport] = useState<'pdf' | 'email' | 'slack' | null>(null)

  const handleGenerate = async () => {
    setIsGenerating(true)
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 3000))
    setIsGenerating(false)
    setShowSummary(true)
  }

  const handleExport = (format: 'pdf' | 'email' | 'slack') => {
    setSelectedExport(format)
    setTimeout(() => {
      alert(`✅ Executive summary would be exported to ${format.toUpperCase()} in full implementation.\n\nFeatures ready:\n📄 PDF Generation\n📧 Email Distribution\n💬 Slack Integration`)
      setSelectedExport(null)
    }, 1000)
  }

  const heatmapData = executiveSummary.performanceHeatmap.map(item => ({
    name: `${item.region} - ${item.skill}`,
    score: item.score,
    region: item.region,
    skill: item.skill,
    trend: item.trend
  }))

  const getHeatmapColor = (score: number) => {
    if (score >= 90) return '#10b981' // Green
    if (score >= 80) return '#f59e0b' // Yellow
    if (score >= 70) return '#f97316' // Orange
    return '#ef4444' // Red
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">C-Level Insights Generator</h1>
        <p className="text-muted-foreground">
          AI-powered executive summaries and strategic insights for leadership teams
        </p>
      </div>

      {/* Generate Button - Make this prominent */}
      {!showSummary && (
        <Card className="border-2 border-primary/20 shadow-lg">
          <CardContent className="text-center py-16">
            <div className="text-8xl mb-8">🧠</div>
            <h2 className="text-3xl font-bold mb-6 text-primary">Generate Executive Summary</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
              Create a comprehensive <strong>one-page executive summary</strong> with AI-powered insights, 
              performance analytics, strategic recommendations, and actionable items for C-level decision making.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 max-w-4xl mx-auto">
              <div className="p-4 border rounded-lg bg-primary/5">
                <div className="text-2xl mb-2">📊</div>
                <h4 className="font-semibold">Performance Analytics</h4>
                <p className="text-sm text-muted-foreground">Regional & skill-based heatmaps</p>
              </div>
              <div className="p-4 border rounded-lg bg-primary/5">
                <div className="text-2xl mb-2">🚨</div>
                <h4 className="font-semibold">Critical Issues</h4>
                <p className="text-sm text-muted-foreground">Top 3 issues requiring attention</p>
              </div>
              <div className="p-4 border rounded-lg bg-primary/5">
                <div className="text-2xl mb-2">💡</div>
                <h4 className="font-semibold">Strategic Actions</h4>
                <p className="text-sm text-muted-foreground">Prioritized recommendations</p>
              </div>
              <div className="p-4 border rounded-lg bg-primary/5">
                <div className="text-2xl mb-2">📈</div>
                <h4 className="font-semibold">Trend Analysis</h4>
                <p className="text-sm text-muted-foreground">Month-over-month insights</p>
              </div>
            </div>

            <Button 
              onClick={handleGenerate}
              disabled={isGenerating}
              size="lg"
              className="px-12 py-4 text-xl font-semibold"
            >
              {isGenerating ? (
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating Executive Summary...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <span>🚀</span>
                  <span>Generate One-Page Executive Summary</span>
                </div>
              )}
            </Button>
            
            {isGenerating && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-8 text-sm text-muted-foreground"
              >
                <div className="space-y-2">
                  <p>🔍 Analyzing vendor performance data across 15 active vendors...</p>
                  <p>📊 Processing 100+ feedback entries and sentiment trends...</p>
                  <p>🎯 Identifying critical issues and performance patterns...</p>
                  <p>💡 Generating strategic recommendations and action items...</p>
                  <p>📈 Creating executive-ready visualizations and insights...</p>
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Executive Summary */}
      {showSummary && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Export Actions */}
          <Card className="border-primary/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl text-primary">Executive Summary - {executiveSummary.period}</CardTitle>
                  <CardDescription className="text-lg">Generated at {new Date().toLocaleString()}</CardDescription>
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handleExport('pdf')}
                    disabled={selectedExport === 'pdf'}
                    size="lg"
                  >
                    {selectedExport === 'pdf' ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                        <span>Exporting...</span>
                      </div>
                    ) : (
                      <>📄 Export PDF</>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleExport('email')}
                    disabled={selectedExport === 'email'}
                    size="lg"
                  >
                    {selectedExport === 'email' ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </div>
                    ) : (
                      <>📧 Send Email</>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleExport('slack')}
                    disabled={selectedExport === 'slack'}
                    size="lg"
                  >
                    {selectedExport === 'slack' ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                        <span>Posting...</span>
                      </div>
                    ) : (
                      <>💬 Post to Slack</>
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Overview Metrics */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card className="text-center p-6">
              <div className="text-4xl font-bold text-primary mb-2">
                {executiveSummary.overview.totalVendors}
              </div>
              <p className="text-muted-foreground">Active Vendors</p>
            </Card>
            <Card className="text-center p-6">
              <div className="text-4xl font-bold text-primary mb-2">
                {executiveSummary.overview.averagePerformance}%
              </div>
              <p className="text-muted-foreground">Avg Performance</p>
            </Card>
            <Card className="text-center p-6">
              <div className="text-4xl font-bold text-primary mb-2">
                {executiveSummary.overview.completedProjects}
              </div>
              <p className="text-muted-foreground">Projects Completed</p>
            </Card>
            <Card className="text-center p-6">
              <div className="text-4xl font-bold text-primary mb-2">
                {executiveSummary.overview.feedbackVolume}
              </div>
              <p className="text-muted-foreground">Feedback Analyzed</p>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Top 3 Critical Issues */}
            <Card>
              <CardHeader>
                <CardTitle>🚨 Top 3 Critical Issues</CardTitle>
                <CardDescription>Issues requiring immediate leadership attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {executiveSummary.topIssues.map((issue, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-sm">{issue.title}</h4>
                      <div className="flex items-center space-x-2">
                        <Badge className={getImpactColor(issue.impact)}>
                          {issue.impact.toUpperCase()}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {issue.affectedVendors} vendors affected
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{issue.description}</p>
                  </motion.div>
                ))}
              </CardContent>
            </Card>

            {/* Strategic Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle>💡 Strategic Recommendations</CardTitle>
                <CardDescription>Prioritized actions for leadership consideration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {executiveSummary.recommendations.map((rec, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border rounded-lg p-4"
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getPriorityColor(rec.priority)} mt-1`}></div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm mb-1">{rec.action}</h4>
                        <p className="text-xs text-muted-foreground mb-2">{rec.expectedImpact}</p>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-xs">
                            {rec.priority.toUpperCase()} PRIORITY
                          </Badge>
                          <span className="text-xs text-muted-foreground">{rec.timeline}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Performance Heatmap */}
          <Card>
            <CardHeader>
              <CardTitle>🌡️ Vendor Performance Heatmap</CardTitle>
              <CardDescription>Regional and skill-based performance analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={heatmapData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis 
                      dataKey="name" 
                      angle={-45}
                      textAnchor="end"
                      height={100}
                      className="text-xs"
                    />
                    <YAxis className="text-xs" />
                    <Tooltip 
                      formatter={(value: number) => [
                        `${value}%`,
                        'Performance Score'
                      ]}
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      labelFormatter={(label: string, payload: readonly any[]) => {
                        const data = payload?.[0]?.payload
                        return data ? `${data.region} - ${data.skill}` : label
                      }}
                      contentStyle={{
                        background: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Bar dataKey="score">
                      {heatmapData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={getHeatmapColor(entry.score)} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              {/* Legend */}
              <div className="flex items-center justify-center space-x-6 mt-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span>Excellent (90+)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                  <span>Good (80-89)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span>Fair (70-79)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span>Poor (&lt;70)</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trend Analysis */}
          <Card>
            <CardHeader>
              <CardTitle>📊 Month-over-Month Trend Analysis</CardTitle>
              <CardDescription>Key performance indicators and their monthly changes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="text-center p-6 border rounded-lg bg-green-50">
                  <div className="text-3xl mb-2">📈</div>
                  <h4 className="font-semibold mb-1">Vendor Onboarding</h4>
                  <div className="text-3xl font-bold text-green-600 mb-1">+12%</div>
                  <p className="text-sm text-muted-foreground">3 new vendors this month</p>
                </div>
                
                <div className="text-center p-6 border rounded-lg bg-green-50">
                  <div className="text-3xl mb-2">⚡</div>
                  <h4 className="font-semibold mb-1">Response Time</h4>
                  <div className="text-3xl font-bold text-green-600 mb-1">-15%</div>
                  <p className="text-sm text-muted-foreground">Faster project delivery</p>
                </div>
                
                <div className="text-center p-6 border rounded-lg bg-green-50">
                  <div className="text-3xl mb-2">💬</div>
                  <h4 className="font-semibold mb-1">Satisfaction Score</h4>
                  <div className="text-3xl font-bold text-green-600 mb-1">+8%</div>
                  <p className="text-sm text-muted-foreground">Improved client feedback</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Items */}
          <Card>
            <CardHeader>
              <CardTitle>✅ Immediate Action Items</CardTitle>
              <CardDescription>Leadership decisions required within 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-4 border rounded-lg bg-red-50">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Schedule vendor performance review meetings</p>
                    <p className="text-xs text-muted-foreground">2 vendors require immediate attention</p>
                  </div>
                  <Badge variant="outline" className="text-xs">7 days</Badge>
                </div>
                
                <div className="flex items-center space-x-3 p-4 border rounded-lg bg-yellow-50">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Implement enhanced quality assurance process</p>
                    <p className="text-xs text-muted-foreground">For translation and content review projects</p>
                  </div>
                  <Badge variant="outline" className="text-xs">14 days</Badge>
                </div>
                
                <div className="flex items-center space-x-3 p-4 border rounded-lg bg-green-50">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Expand OSINT specialist recruitment</p>
                    <p className="text-xs text-muted-foreground">High demand outpacing current capacity</p>
                  </div>
                  <Badge variant="outline" className="text-xs">30 days</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Regenerate Button */}
          <div className="text-center">
            <Button 
              onClick={() => {
                setShowSummary(false)
                setTimeout(() => handleGenerate(), 100)
              }}
              variant="outline"
              size="lg"
            >
              🔄 Regenerate with Latest Data
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  )
}