"use client"

import * as React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Badge } from "../../components/ui/badge"
import { Input } from "../../components/ui/input"
import { alertPatterns } from "../../data/mock-data"
import { formatDate } from "../../lib/utils"

export default function PatternsPage() {
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null)
  const [alertFilter, setAlertFilter] = useState<'all' | 'active' | 'investigating' | 'resolved'>('all')

  const filteredPatterns = alertPatterns.filter(pattern => 
    alertFilter === 'all' || pattern.status === alertFilter
  )

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800'
      case 'investigating': return 'bg-yellow-100 text-yellow-800'
      case 'resolved': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPatternIcon = (type: string) => {
    switch (type) {
      case 'performance-decline': return '📉'
      case 'negative-feedback-spike': return '😟'
      case 'missed-deadline': return '⏰'
      case 'skill-gap': return '🎯'
      default: return '⚠️'
    }
  }

  const timelineEvents = [
    {
      date: new Date('2024-07-20'),
      title: 'Negative Feedback Spike Detected',
      description: 'Unusual increase in negative feedback for translation projects',
      type: 'alert',
      severity: 'high'
    },
    {
      date: new Date('2024-07-18'),
      title: 'OSINT Project Delays',
      description: 'Multiple OSINT projects showing signs of timeline pressure',
      type: 'warning',
      severity: 'high'
    },
    {
      date: new Date('2024-07-15'),
      title: 'Performance Decline Pattern',
      description: 'Eastern Europe region showing consistent performance decline',
      type: 'trend',
      severity: 'medium'
    },
    {
      date: new Date('2024-07-12'),
      title: 'Communication Issues Resolved',
      description: 'Improved response times after implementing new protocols',
      type: 'resolved',
      severity: 'low'
    },
    {
      date: new Date('2024-07-10'),
      title: 'Skill Gap Identified',
      description: 'Growing demand for cryptocurrency analysis expertise',
      type: 'insight',
      severity: 'medium'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Pattern Recognition</h1>
        <p className="text-muted-foreground">
          AI-powered detection and analysis of vendor performance patterns and anomalies
        </p>
      </div>

      {/* Alert Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="text-center py-6">
            <div className="text-3xl font-bold text-red-600 mb-1">
              {alertPatterns.filter(p => p.status === 'active').length}
            </div>
            <p className="text-sm text-muted-foreground">Active Alerts</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center py-6">
            <div className="text-3xl font-bold text-yellow-600 mb-1">
              {alertPatterns.filter(p => p.status === 'investigating').length}
            </div>
            <p className="text-sm text-muted-foreground">Under Investigation</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center py-6">
            <div className="text-3xl font-bold text-green-600 mb-1">
              {alertPatterns.filter(p => p.status === 'resolved').length}
            </div>
            <p className="text-sm text-muted-foreground">Resolved</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center py-6">
            <div className="text-3xl font-bold text-primary mb-1">
              {alertPatterns.reduce((sum, p) => sum + p.affectedVendors.length, 0)}
            </div>
            <p className="text-sm text-muted-foreground">Vendors Affected</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Alert List */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Alert Patterns</CardTitle>
                <div className="flex space-x-2">
                  {(['all', 'active', 'investigating', 'resolved'] as const).map((filter) => (
                    <Button
                      key={filter}
                      variant={alertFilter === filter ? "default" : "outline"}
                      size="sm"
                      onClick={() => setAlertFilter(filter)}
                    >
                      {filter.charAt(0).toUpperCase() + filter.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {filteredPatterns.map((pattern, index) => (
                <motion.div
                  key={pattern.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedPattern === pattern.id ? 'ring-2 ring-primary' : 'hover:shadow-md'
                  }`}
                  onClick={() => setSelectedPattern(pattern.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getPatternIcon(pattern.type)}</span>
                      <div>
                        <h4 className="font-semibold">{pattern.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          Detected {formatDate(pattern.firstDetected)}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Badge className={getSeverityColor(pattern.severity)}>
                        {pattern.severity.toUpperCase()}
                      </Badge>
                      <Badge className={getStatusColor(pattern.status)}>
                        {pattern.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {pattern.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{pattern.affectedVendors.length} vendors affected</span>
                    <span>{pattern.recommendations.length} recommendations</span>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Pattern Details */}
        <div className="space-y-4">
          {selectedPattern ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {(() => {
                const pattern = alertPatterns.find(p => p.id === selectedPattern)
                if (!pattern) return null

                return (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <span>{getPatternIcon(pattern.type)}</span>
                        <span>Pattern Details</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-1">{pattern.title}</h4>
                        <p className="text-sm text-muted-foreground">{pattern.description}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Severity</p>
                          <Badge className={getSeverityColor(pattern.severity)}>
                            {pattern.severity.toUpperCase()}
                          </Badge>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Status</p>
                          <Badge className={getStatusColor(pattern.status)}>
                            {pattern.status.toUpperCase()}
                          </Badge>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-medium mb-2">Affected Vendors</p>
                        {pattern.affectedVendors.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {pattern.affectedVendors.map(vendorId => (
                              <Badge key={vendorId} variant="outline" className="text-xs">
                                {vendorId.replace('v', 'Vendor ')}
                              </Badge>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">No specific vendors affected</p>
                        )}
                      </div>

                      <div>
                        <p className="text-sm font-medium mb-2">Recommendations</p>
                        <ul className="space-y-2">
                          {pattern.recommendations.map((rec, index) => (
                            <li key={index} className="flex items-start space-x-2 text-sm">
                              <span className="text-primary mt-1">•</span>
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* AI-Powered Next Steps */}
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
                        <div className="flex items-center space-x-2 mb-3">
                          <span className="text-lg">🤖</span>
                          <p className="text-sm font-semibold text-blue-900">AI-Powered Next Steps</p>
                          <Badge variant="outline" className="text-xs bg-blue-100 text-blue-700 border-blue-300">
                            SMART RECOMMENDATIONS
                          </Badge>
                        </div>
                        <ul className="space-y-2">
                          {pattern.type === 'performance-decline' && (
                            <>
                              <li className="flex items-start space-x-2 text-sm">
                                <span className="text-blue-600 mt-1">🎯</span>
                                <span className="text-blue-900">Schedule automated performance check-ins with affected vendors</span>
                              </li>
                              <li className="flex items-start space-x-2 text-sm">
                                <span className="text-blue-600 mt-1">📊</span>
                                <span className="text-blue-900">Deploy predictive analytics to identify at-risk vendors early</span>
                              </li>
                              <li className="flex items-start space-x-2 text-sm">
                                <span className="text-blue-600 mt-1">🔄</span>
                                <span className="text-blue-900">Implement adaptive workload balancing algorithm</span>
                              </li>
                            </>
                          )}
                          {pattern.type === 'negative-feedback-spike' && (
                            <>
                              <li className="flex items-start space-x-2 text-sm">
                                <span className="text-blue-600 mt-1">🔍</span>
                                <span className="text-blue-900">Auto-analyze feedback patterns using sentiment clustering</span>
                              </li>
                              <li className="flex items-start space-x-2 text-sm">
                                <span className="text-blue-600 mt-1">⚡</span>
                                <span className="text-blue-900">Trigger immediate quality assurance protocols</span>
                              </li>
                              <li className="flex items-start space-x-2 text-sm">
                                <span className="text-blue-600 mt-1">📧</span>
                                <span className="text-blue-900">Send personalized improvement recommendations to vendors</span>
                              </li>
                            </>
                          )}
                          {pattern.type === 'missed-deadline' && (
                            <>
                              <li className="flex items-start space-x-2 text-sm">
                                <span className="text-blue-600 mt-1">⏰</span>
                                <span className="text-blue-900">Activate intelligent deadline forecasting system</span>
                              </li>
                              <li className="flex items-start space-x-2 text-sm">
                                <span className="text-blue-600 mt-1">🚨</span>
                                <span className="text-blue-900">Set up proactive risk alerts 48 hours before deadlines</span>
                              </li>
                              <li className="flex items-start space-x-2 text-sm">
                                <span className="text-blue-600 mt-1">📋</span>
                                <span className="text-blue-900">Auto-redistribute workload based on vendor capacity analysis</span>
                              </li>
                            </>
                          )}
                        </ul>
                      </div>

                      <div className="pt-4 border-t">
                        <div className="flex space-x-2">
                          <Button size="sm" className="flex-1">
                            📋 Create Action Plan
                          </Button>
                          <Button size="sm" variant="outline">
                            📊 View Analytics
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })()}
            </motion.div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <div className="text-4xl mb-4">👆</div>
                <h3 className="text-lg font-semibold mb-2">Select a Pattern</h3>
                <p className="text-muted-foreground">
                  Click on any pattern to view detailed analysis and recommendations
                </p>
              </CardContent>
            </Card>
          )}

          {/* Alert Configuration */}
          <Card>
            <CardHeader>
              <CardTitle>Alert Configuration</CardTitle>
              <CardDescription>Customize pattern detection settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Performance Threshold</label>
                <div className="mt-1">
                  <Input type="number" placeholder="85" />
                  <p className="text-xs text-muted-foreground mt-1">
                    Alert when performance drops below this percentage
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Feedback Sensitivity</label>
                <div className="mt-1">
                  <select className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
                    <option>High - Detect minor changes</option>
                    <option>Medium - Standard detection</option>
                    <option>Low - Only major changes</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Notification Recipients</label>
                <div className="mt-1">
                  <Input placeholder="manager@activefence.com" />
                  <p className="text-xs text-muted-foreground mt-1">
                    Email addresses for alert notifications
                  </p>
                </div>
              </div>

              <Button className="w-full">💾 Save Configuration</Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Historical Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Historical Pattern Timeline</CardTitle>
          <CardDescription>Chronological view of detected patterns and their resolution</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-4"
              >
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full ${
                    event.type === 'resolved' ? 'bg-green-500' :
                    event.type === 'alert' ? 'bg-red-500' :
                    event.type === 'warning' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`}></div>
                  {index < timelineEvents.length - 1 && (
                    <div className="w-px h-12 bg-gray-200 mt-2"></div>
                  )}
                </div>
                
                <div className="flex-1 pb-6">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-sm">{event.title}</h4>
                    <div className="flex items-center space-x-2">
                      <Badge className={getSeverityColor(event.severity)} variant="outline">
                        {event.severity.toUpperCase()}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(event.date)}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}