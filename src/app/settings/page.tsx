"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Configure your ActiveFence FIP dashboard preferences and integrations
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle>General Settings</CardTitle>
            <CardDescription>Basic dashboard configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Dashboard Refresh Rate</label>
              <select className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
                <option>Real-time</option>
                <option>Every 5 minutes</option>
                <option>Every 15 minutes</option>
                <option>Every hour</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Time Zone</label>
              <select className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
                <option value="UTC">UTC</option>
                <option value="EST">Eastern Time</option>
                <option value="PST">Pacific Time</option>
                <option value="CET">Central European Time</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Default Date Range</label>
              <select className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>Custom</option>
              </select>
            </div>

            <Button className="w-full">💾 Save Settings</Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Alert and notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email Notifications</label>
              <Input placeholder="manager@activefence.com" />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium">Alert Types</label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Performance alerts</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Critical issues</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Daily summaries</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Weekly reports</span>
                </label>
              </div>
            </div>

            <Button className="w-full">🔔 Update Notifications</Button>
          </CardContent>
        </Card>

        {/* API Integration */}
        <Card>
          <CardHeader>
            <CardTitle>API Integration</CardTitle>
            <CardDescription>External service connections</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Slack Webhook URL</label>
              <Input placeholder="https://hooks.slack.com/..." />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Monday.com API Key</label>
              <Input type="password" placeholder="••••••••••••••••" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">OpenAI API Key</label>
              <Input type="password" placeholder="••••••••••••••••" />
            </div>

            <Button className="w-full">🔗 Save Integrations</Button>
          </CardContent>
        </Card>

        {/* Team Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Team & Access</CardTitle>
            <CardDescription>User management and permissions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Team Name</label>
              <Input defaultValue="ActiveFence Regional Team" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Department</label>
              <Input defaultValue="Vendor Management" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Access Level</label>
              <select className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
                <option>Administrator</option>
                <option>Manager</option>
                <option>Analyst</option>
                <option>Viewer</option>
              </select>
            </div>

            <Button className="w-full">👥 Update Team Settings</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}