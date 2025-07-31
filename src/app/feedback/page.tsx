"use client"

import * as React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Input } from "../../components/ui/input"
import { Button } from "../../components/ui/button"
import { Badge } from "../../components/ui/badge"
import { analyzeFeedback, mockCommunications } from "../../data/mock-data"
import { getSentimentColor, getUrgencyColor, formatDateTime } from "../../lib/utils"

interface FeedbackInput {
  source: 'slack' | 'email' | 'monday' | 'manual'
  content: string
  projectId?: string
  vendorName?: string
}

interface AnalysisResult {
  sentiment: 'positive' | 'neutral' | 'negative'
  topics: string[]
  urgency: 'low' | 'medium' | 'high'
  vendorMentions: string[]
  actionableInsights: string[]
  confidence: number
}

export default function FeedbackPage() {
  const [activeTab, setActiveTab] = useState<'slack' | 'email' | 'monday' | 'manual'>('manual')
  const [feedbackInput, setFeedbackInput] = useState<FeedbackInput>({
    source: 'manual',
    content: '',
    projectId: '',
    vendorName: ''
  })
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [csvFile, setCsvFile] = useState<File | null>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleAnalyze = async () => {
    if (!feedbackInput.content.trim()) return
    
    setIsAnalyzing(true)
    try {
      const result = await analyzeFeedback(feedbackInput.content)
      setAnalysis(result)
    } catch (error) {
      console.error('Analysis failed:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
        setCsvFile(file)
      }
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCsvFile(e.target.files[0])
    }
  }

  const tabs = [
    { id: 'slack', name: 'Slack', icon: '💬', description: 'Import from Slack channels' },
    { id: 'email', name: 'Email', icon: '📧', description: 'Email integration' },
    { id: 'monday', name: 'Monday.com', icon: '📊', description: 'Monday.com boards' },
    { id: 'manual', name: 'Manual', icon: '✍️', description: 'Direct text input' }
  ] as const

  const sampleTexts = {
    slack: "Elena did an outstanding job on the OSINT analysis for the European case. Very thorough research and quick turnaround time. @elena.popescu",
    email: "Hi team, I wanted to provide feedback on Viktor's recent work. There were some communication delays that impacted our timeline. We should discuss better coordination for future projects.",
    monday: "Project: Operation Shield | Vendor: Ahmed Hassan | Status: Completed | Quality: Excellent work on terrorism research analysis. Clear documentation and actionable insights provided.",
    manual: ""
  }

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab)
    setFeedbackInput(prev => ({
      ...prev,
      source: tab,
      content: sampleTexts[tab]
    }))
    setAnalysis(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Feedback Ingestion</h1>
        <p className="text-muted-foreground">
          Import and analyze vendor feedback from multiple sources
        </p>
      </div>

      {/* Source Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Select Input Source</CardTitle>
          <CardDescription>Choose how you want to input feedback data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`p-4 rounded-lg border text-left transition-all ${
                  activeTab === tab.id
                    ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                    : 'border-border hover:border-primary/50'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-2xl">{tab.icon}</span>
                  <span className="font-semibold">{tab.name}</span>
                </div>
                <p className="text-sm text-muted-foreground">{tab.description}</p>
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span className="text-2xl">{tabs.find(t => t.id === activeTab)?.icon}</span>
              <span>{tabs.find(t => t.id === activeTab)?.name} Input</span>
            </CardTitle>
            <CardDescription>
              Enter or import feedback for analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {(activeTab === 'slack' || activeTab === 'monday') && (
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    <span className="font-semibold">✅ Integrated:</span> Live communication data from {tabs.find(t => t.id === activeTab)?.name}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3">Recent Communications</h4>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {mockCommunications
                      .filter(comm => comm.source === activeTab)
                      .map((comm) => {
                        const getPriorityColor = (priority: string) => {
                          switch (priority) {
                            case 'high': return 'border-red-200 bg-red-50'
                            case 'medium': return 'border-yellow-200 bg-yellow-50'
                            case 'low': return 'border-green-200 bg-green-50'
                            default: return 'border-gray-200 bg-gray-50'
                          }
                        }
                        
                        const getPriorityIcon = (priority: string, type: string) => {
                          if (priority === 'high') return '🚨'
                          if (type === 'completion') return '✅'
                          if (type === 'concern') return '⚠️'
                          if (type === 'question') return '❓'
                          return '💬'
                        }

                        return (
                          <div key={comm.id} className={`p-3 border rounded-lg ${getPriorityColor(comm.priority)}`}>
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <span className="text-lg">{getPriorityIcon(comm.priority, comm.type)}</span>
                                <div>
                                  <p className="font-medium text-sm">{comm.vendorName}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {formatDateTime(comm.timestamp)}
                                    {comm.projectName && ` • ${comm.projectName}`}
                                    {comm.boardName && ` • ${comm.boardName}`}
                                    {comm.taskStatus && ` • Status: ${comm.taskStatus}`}
                                  </p>
                                </div>
                              </div>
                              <Badge variant="outline" className={`text-xs ${
                                comm.priority === 'high' ? 'border-red-300 text-red-700' :
                                comm.priority === 'medium' ? 'border-yellow-300 text-yellow-700' :
                                'border-green-300 text-green-700'
                              }`}>
                                {comm.priority.toUpperCase()}
                              </Badge>
                            </div>
                            <p className="text-sm">{comm.message}</p>
                          </div>
                        )
                      })}
                  </div>
                  
                  <div className="mt-4 pt-3 border-t">
                    <Button variant="outline" size="sm" className="w-full">
                      📋 View Full History
                    </Button>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'email' && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <span className="font-semibold">Demo Mode:</span> Sample Email data loaded below
                </p>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium">Feedback Content</label>
              <textarea
                className="w-full min-h-[150px] p-3 border border-input rounded-lg resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder={`Enter ${activeTab} feedback content here...`}
                value={feedbackInput.content}
                onChange={(e) => setFeedbackInput(prev => ({ ...prev, content: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Project ID (Optional)</label>
                <Input
                  placeholder="e.g., PROJ-2024-001"
                  value={feedbackInput.projectId}
                  onChange={(e) => setFeedbackInput(prev => ({ ...prev, projectId: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Vendor Name (Optional)</label>
                <Input
                  placeholder="e.g., Elena Popescu"
                  value={feedbackInput.vendorName}
                  onChange={(e) => setFeedbackInput(prev => ({ ...prev, vendorName: e.target.value }))}
                />
              </div>
            </div>

            <Button 
              onClick={handleAnalyze}
              disabled={!feedbackInput.content.trim() || isAnalyzing}
              className="w-full"
            >
              {isAnalyzing ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Analyzing...</span>
                </div>
              ) : (
                "🔍 Analyze Feedback"
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Analysis Results */}
        <Card>
          <CardHeader>
            <CardTitle>AI Analysis Results</CardTitle>
            <CardDescription>
              Intelligent insights and sentiment analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!analysis && !isAnalyzing && (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="text-lg font-semibold mb-2">Ready to Analyze</h3>
                <p className="text-muted-foreground">
                  Enter feedback content and click analyze to see AI insights
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="text-center py-12">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <h3 className="text-lg font-semibold mb-2">Analyzing Feedback...</h3>
                <p className="text-muted-foreground">
                  Our AI is processing the content for insights
                </p>
              </div>
            )}

            {analysis && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {/* Sentiment & Urgency */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Sentiment</p>
                    <Badge className={getSentimentColor(analysis.sentiment)}>
                      {analysis.sentiment.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Urgency</p>
                    <Badge className={getUrgencyColor(analysis.urgency)}>
                      {analysis.urgency.toUpperCase()}
                    </Badge>
                  </div>
                </div>

                {/* Topics */}
                <div>
                  <p className="text-sm font-medium mb-2">Key Topics</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.topics.map((topic) => (
                      <Badge key={topic} variant="outline">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Vendor Mentions */}
                {analysis.vendorMentions.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Vendor Mentions</p>
                    <div className="flex flex-wrap gap-2">
                      {analysis.vendorMentions.map((vendor) => (
                        <Badge key={vendor} variant="secondary">
                          👤 {vendor}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actionable Insights */}
                {analysis.actionableInsights.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Recommended Actions</p>
                    <ul className="space-y-2">
                      {analysis.actionableInsights.map((insight, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-primary mt-1">•</span>
                          <span className="text-sm">{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Confidence */}
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Analysis Confidence</span>
                    <span className="font-semibold">{Math.round(analysis.confidence * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500" 
                      style={{width: `${analysis.confidence * 100}%`}}
                    ></div>
                  </div>
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Bulk CSV Import */}
      <Card>
        <CardHeader>
          <CardTitle>Bulk Import from CSV</CardTitle>
          <CardDescription>
            Upload a CSV file with multiple feedback entries for batch processing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive 
                ? 'border-primary bg-primary/5' 
                : 'border-gray-300 hover:border-primary/50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="text-4xl mb-4">📁</div>
            <h3 className="text-lg font-semibold mb-2">
              {csvFile ? `Selected: ${csvFile.name}` : 'Drop CSV file here'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {csvFile 
                ? `File size: ${(csvFile.size / 1024).toFixed(1)} KB`
                : 'or click to browse files'
              }
            </p>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileSelect}
              className="hidden"
              id="csv-upload"
            />
            <div className="space-x-2">
              <Button asChild variant="outline">
                <label htmlFor="csv-upload" className="cursor-pointer">
                  📎 Browse Files
                </label>
              </Button>
              {csvFile && (
                <Button onClick={() => alert('CSV processing would start here in full implementation')}>
                  🚀 Process CSV
                </Button>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Expected format: feedback_text, vendor_name, project_id, source
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}