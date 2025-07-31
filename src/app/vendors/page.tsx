"use client"

import * as React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Input } from "../../components/ui/input"
import { Badge } from "../../components/ui/badge"
import { Button } from "../../components/ui/button"
import { VendorAvatar } from "../../components/ui/avatar"
import { mockVendors } from "../../data/mock-vendors"
import { formatDate } from "../../lib/utils"
import type { ActiveProject } from "../../types"

interface FilterState {
  search: string
  region: string
  performanceTier: string
  skill: string
}

function ActiveProjectSection({ project }: { project: ActiveProject }) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-100 text-blue-800'
      case 'Review': return 'bg-yellow-100 text-yellow-800'
      case 'Nearly Complete': return 'bg-green-100 text-green-800'
      case 'Pending': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const isOverdue = new Date() > project.dueDate
  const daysUntilDue = Math.ceil((project.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  return (
    <div className="border-t pt-4">
      <div 
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-2">
          <h4 className="text-sm font-medium">Active Project</h4>
          {project && (
            <Badge variant="outline" className="text-xs">
              1
            </Badge>
          )}
        </div>
        <span className="text-sm">{isExpanded ? '▼' : '▶'}</span>
      </div>
      
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-3 space-y-3"
        >
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-medium text-sm">{project.name}</h5>
              <Badge className={getStatusColor(project.status)} variant="outline">
                {project.status} ({project.progress}%)
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-xs mb-2">
              <div>
                <span className="text-muted-foreground">Type:</span> {project.type}
              </div>
              <div className={isOverdue ? 'text-red-600' : ''}>
                <span className="text-muted-foreground">Due:</span> {formatDate(project.dueDate)}
              </div>
            </div>
            
            <p className="text-xs text-muted-foreground mb-2">{project.scope}</p>
            
            <div className="grid grid-cols-2 gap-2 text-xs mb-3">
              <div>
                <span className="text-muted-foreground">Timeline:</span> {project.timeline}
              </div>
              <div>
                <span className="text-muted-foreground">Budget:</span> ${project.budget}
              </div>
              <div>
                <span className="text-muted-foreground">Hours:</span> {project.actualHours}/{project.estimatedHours}
              </div>
              <div className={daysUntilDue < 0 ? 'text-red-600' : daysUntilDue < 3 ? 'text-yellow-600' : ''}>
                {daysUntilDue < 0 ? `${Math.abs(daysUntilDue)} days overdue` : 
                 daysUntilDue === 0 ? 'Due today' :
                 `${daysUntilDue} days left`}
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-muted-foreground">Progress</span>
                <span className="text-xs font-medium">{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300" 
                  style={{width: `${project.progress}%`}}
                ></div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="text-xs flex-1">
                📄 Show Contract
              </Button>
              <Button variant="outline" size="sm" className="text-xs flex-1">
                💬 Recent Chats
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default function VendorsPage() {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    region: "",
    performanceTier: "",
    skill: ""
  })

  const filteredVendors = mockVendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                         vendor.skills.some(skill => skill.toLowerCase().includes(filters.search.toLowerCase()))
    const matchesRegion = !filters.region || vendor.region === filters.region
    const matchesPerformance = !filters.performanceTier || 
      (filters.performanceTier === 'high' && vendor.performanceScore >= 90) ||
      (filters.performanceTier === 'medium' && vendor.performanceScore >= 70 && vendor.performanceScore < 90) ||
      (filters.performanceTier === 'low' && vendor.performanceScore < 70)
    const matchesSkill = !filters.skill || vendor.skills.some(skill => 
      skill.toLowerCase().includes(filters.skill.toLowerCase())
    )

    return matchesSearch && matchesRegion && matchesPerformance && matchesSkill
  })

  const regions = [...new Set(mockVendors.map(v => v.region))]
  const skills = [...new Set(mockVendors.flatMap(v => v.skills))]

  const getPerformanceBadge = (score: number) => {
    if (score >= 90) return { variant: "success" as const, label: "Excellent" }
    if (score >= 80) return { variant: "default" as const, label: "Good" }
    if (score >= 70) return { variant: "warning" as const, label: "Fair" }
    return { variant: "error" as const, label: "Poor" }
  }

  const getTrendIcon = () => {
    const change = Math.random() * 10 - 5 // Simulate trend
    if (change > 2) return "📈"
    if (change < -2) return "📉"
    return "➡️"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Vendor Analytics</h1>
        <p className="text-muted-foreground">
          Performance insights and detailed analytics for all active vendors
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Refine your vendor search and analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">🔍</span>
                <Input
                  placeholder="Search vendors or skills..."
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Region</label>
              <select
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                value={filters.region}
                onChange={(e) => setFilters(prev => ({ ...prev, region: e.target.value }))}
              >
                <option value="">All Regions</option>
                {regions.map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Performance Tier</label>
              <select
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                value={filters.performanceTier}
                onChange={(e) => setFilters(prev => ({ ...prev, performanceTier: e.target.value }))}
              >
                <option value="">All Performance</option>
                <option value="high">Excellent (90+)</option>
                <option value="medium">Good (70-89)</option>
                <option value="low">Needs Improvement (&lt;70)</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Skill</label>
              <select
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                value={filters.skill}
                onChange={(e) => setFilters(prev => ({ ...prev, skill: e.target.value }))}
              >
                <option value="">All Skills</option>
                {skills.slice(0, 10).map(skill => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-4">
            <p className="text-sm text-muted-foreground">
              Showing {filteredVendors.length} of {mockVendors.length} vendors
            </p>
            <Button
              variant="outline"
              onClick={() => setFilters({ search: "", region: "", performanceTier: "", skill: "" })}
            >
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Vendor Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredVendors.map((vendor, index) => {
          const performanceBadge = getPerformanceBadge(vendor.performanceScore)
          const recentFeedback = vendor.recentFeedback.slice(0, 3)
          const avgSentiment = recentFeedback.length > 0 
            ? recentFeedback.filter(f => f.sentiment === 'positive').length / recentFeedback.length 
            : 0.5

          return (
            <motion.div
              key={vendor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <VendorAvatar name={vendor.name} />
                      <div>
                        <CardTitle className="text-lg">{vendor.name}</CardTitle>
                        <CardDescription>{vendor.region}</CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1">
                        <span className="text-2xl font-bold text-primary">
                          {vendor.performanceScore}
                        </span>
                        <span className="text-lg">{getTrendIcon()}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Performance Score</p>
                      <Badge variant={performanceBadge.variant} className="text-xs">
                        {performanceBadge.label}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Skills */}
                  <div>
                    <p className="text-sm font-medium mb-2">Skills</p>
                    <div className="flex flex-wrap gap-1">
                      {vendor.skills.slice(0, 3).map(skill => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {vendor.skills.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{vendor.skills.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Projects</p>
                      <p className="font-semibold">{vendor.totalProjects}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Completion</p>
                      <p className="font-semibold">{vendor.completionRate}%</p>
                    </div>
                  </div>

                  {/* Recent Feedback Sentiment */}
                  <div>
                    <p className="text-sm font-medium mb-2">Recent Feedback</p>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                          style={{width: `${avgSentiment * 100}%`}}
                        ></div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {Math.round(avgSentiment * 100)}% positive
                      </span>
                    </div>
                  </div>

                  {/* Languages */}
                  <div>
                    <p className="text-sm font-medium mb-1">Languages</p>
                    <p className="text-xs text-muted-foreground">
                      {vendor.languages.join(", ")}
                    </p>
                  </div>

                  {/* Active Project */}
                  {vendor.activeProject && (
                    <ActiveProjectSection project={vendor.activeProject} />
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {filteredVendors.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold mb-2">No vendors found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters to see more results
            </p>
            <Button 
              onClick={() => setFilters({ search: "", region: "", performanceTier: "", skill: "" })}
            >
              Clear All Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}