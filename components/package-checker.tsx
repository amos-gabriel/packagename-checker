"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, CheckCircle2, XCircle, Smartphone } from "lucide-react"

interface CheckResult {
  playStore: {
    available: boolean
    appName?: string
    developer?: string
    error?: string
  }
  appStore: {
    available: boolean
    appName?: string
    developer?: string
    error?: string
  }
}

export function PackageChecker() {
  const [packageName, setPackageName] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<CheckResult | null>(null)

  const handleCheck = async () => {
    if (!packageName.trim()) return

    setLoading(true)
    setResult(null)

    try {
      const response = await fetch("/api/check-package", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ packageName: packageName.trim() }),
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error("[v0] Error checking package:", error)
      setResult({
        playStore: { available: false, error: "Failed to check Play Store" },
        appStore: { available: false, error: "Failed to check App Store" },
      })
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCheck()
    }
  }

  return (
    <div className="space-y-8">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Enter Package Name</CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter your bundle ID or package name (e.g., com.example.app)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Input
              type="text"
              placeholder="com.example.app"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 bg-background border-border text-foreground placeholder:text-muted-foreground font-mono"
              disabled={loading}
            />
            <Button
              onClick={handleCheck}
              disabled={loading || !packageName.trim()}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Checking
                </>
              ) : (
                "Check Availability"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {result && (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Play Store Result */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                  <Smartphone className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-foreground">Google Play Store</CardTitle>
                  <CardDescription className="text-muted-foreground">Android</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {result.playStore.error ? (
                <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
                  <XCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Error</p>
                    <p className="text-sm text-muted-foreground">{result.playStore.error}</p>
                  </div>
                </div>
              ) : result.playStore.available ? (
                <div className="flex items-start gap-3 rounded-lg bg-success/10 p-4 border border-success/20">
                  <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-success-foreground">Available</p>
                    <p className="text-sm text-muted-foreground">This package name is available on Play Store</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3 rounded-lg bg-destructive/10 p-4 border border-destructive/20">
                  <XCircle className="h-5 w-5 text-destructive mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-destructive-foreground">Not Available</p>
                    <p className="text-sm text-muted-foreground">This package is already in use</p>
                    {result.playStore.appName && (
                      <div className="mt-2 space-y-1">
                        <p className="text-xs text-muted-foreground">
                          <span className="font-medium text-foreground">App:</span> {result.playStore.appName}
                        </p>
                        {result.playStore.developer && (
                          <p className="text-xs text-muted-foreground">
                            <span className="font-medium text-foreground">Developer:</span> {result.playStore.developer}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* App Store Result */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                  <Smartphone className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-foreground">Apple App Store</CardTitle>
                  <CardDescription className="text-muted-foreground">iOS</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {result.appStore.error ? (
                <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
                  <XCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Error</p>
                    <p className="text-sm text-muted-foreground">{result.appStore.error}</p>
                  </div>
                </div>
              ) : result.appStore.available ? (
                <div className="flex items-start gap-3 rounded-lg bg-success/10 p-4 border border-success/20">
                  <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-success-foreground">Available</p>
                    <p className="text-sm text-muted-foreground">This bundle ID is available on App Store</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3 rounded-lg bg-destructive/10 p-4 border border-destructive/20">
                  <XCircle className="h-5 w-5 text-destructive mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-destructive-foreground">Not Available</p>
                    <p className="text-sm text-muted-foreground">This bundle ID is already in use</p>
                    {result.appStore.appName && (
                      <div className="mt-2 space-y-1">
                        <p className="text-xs text-muted-foreground">
                          <span className="font-medium text-foreground">App:</span> {result.appStore.appName}
                        </p>
                        {result.appStore.developer && (
                          <p className="text-xs text-muted-foreground">
                            <span className="font-medium text-foreground">Developer:</span> {result.appStore.developer}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
