import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { packageName } = await request.json()

    if (!packageName) {
      return NextResponse.json({ error: "Package name is required" }, { status: 400 })
    }

    // Check Play Store
    const playStoreResult = await checkPlayStore(packageName)

    // Check App Store
    const appStoreResult = await checkAppStore(packageName)

    return NextResponse.json({
      playStore: playStoreResult,
      appStore: appStoreResult,
    })
  } catch (error) {
    console.error("[v0] Error in check-package API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

async function checkPlayStore(packageName: string) {
  try {
    const url = `https://play.google.com/store/apps/details?id=${packageName}`
    const response = await fetch(url, {
      method: "HEAD",
      redirect: "manual",
    })

    console.log("[v0] Play Store response status:", response.status)

    // If 404, package is available
    if (response.status === 404) {
      return { available: true }
    }

    // If 200, package is taken - fetch details
    if (response.status === 200) {
      try {
        const detailsResponse = await fetch(url)
        const html = await detailsResponse.text()

        // Extract app name from meta tags or title
        const nameMatch =
          html.match(/<meta name="twitter:title" content="([^"]+)"/) || html.match(/<title>([^<]+)<\/title>/)
        const appName = nameMatch ? nameMatch[1].replace(" - Apps on Google Play", "").trim() : "Unknown App"

        // Extract developer name
        const devMatch =
          html.match(/<meta name="twitter:creator" content="([^"]+)"/) ||
          html.match(/<a[^>]*itemprop="author"[^>]*>([^<]+)<\/a>/)
        const developer = devMatch ? devMatch[1].trim() : undefined

        return {
          available: false,
          appName,
          developer,
        }
      } catch (parseError) {
        console.error("[v0] Error parsing Play Store details:", parseError)
        return { available: false }
      }
    }

    return { available: false, error: "Unable to determine availability" }
  } catch (error) {
    console.error("[v0] Error checking Play Store:", error)
    return { available: false, error: "Failed to check Play Store" }
  }
}

async function checkAppStore(bundleId: string) {
  try {
    const url = `https://itunes.apple.com/lookup?bundleId=${bundleId}`
    const response = await fetch(url)

    if (!response.ok) {
      return { available: false, error: "Failed to check App Store" }
    }

    const data = await response.json()

    console.log("[v0] App Store response:", data)

    // If resultCount is 0, bundle ID is available
    if (data.resultCount === 0) {
      return { available: true }
    }

    // If resultCount > 0, bundle ID is taken
    const appData = data.results[0]
    return {
      available: false,
      appName: appData.trackName,
      developer: appData.sellerName || appData.artistName,
    }
  } catch (error) {
    console.error("[v0] Error checking App Store:", error)
    return { available: false, error: "Failed to check App Store" }
  }
}
