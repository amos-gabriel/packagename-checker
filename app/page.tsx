import { PackageChecker } from "@/components/package-checker"
import { AnimatedFooter } from "@/components/animated-footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4 text-balance">
              Package Name Checker
            </h1>
            <p className="text-lg text-muted-foreground text-balance">
              Verify if your package name is available on the App Store and Play Store
            </p>
          </div>

          <PackageChecker />
        </div>
      </main>

      <AnimatedFooter />
    </div>
  )
}
