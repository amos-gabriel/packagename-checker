"use client"

import { Github, Linkedin, Mail, Facebook, Instagram } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"

const socialLinks = {
  github: "https://github.com/amos-gabriel",
  linkedin: "https://www.linkedin.com/in/amos-gabrieldev/",
  gmail: "mailto:kksivitra@gmail.com",
  gitlab: "https://gitlab.com/killian-debug",
  facebook: "https://www.facebook.com/amosgabriel.dev",
  instagram: "https://www.instagram.com/amosgabriel.dev/",
}

export function AnimatedFooter() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <footer
      className={`border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Profile Image */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/10 rounded-full blur opacity-0 group-hover:opacity-100 transition duration-500" />
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-border/40 group-hover:border-primary/50 transition-all duration-300 group-hover:scale-105">
              <Image src="/profile.png" alt="Amos Gabriel" fill className="object-cover" />
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-4 py-2 rounded-lg border border-border/40 bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <Github className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                GitHub
              </span>
            </a>

            <a
              href={socialLinks.gitlab}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-4 py-2 rounded-lg border border-border/40 bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <svg
                className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M23.955 13.587l-1.342-4.135-2.664-8.189a.455.455 0 0 0-.867 0L16.418 9.45H7.582L4.919 1.263a.455.455 0 0 0-.867 0L1.388 9.452.045 13.587a.924.924 0 0 0 .331 1.023L12 23.054l11.624-8.443a.92.92 0 0 0 .331-1.024" />
              </svg>
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                GitLab
              </span>
            </a>

            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-4 py-2 rounded-lg border border-border/40 bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                LinkedIn
              </span>
            </a>

            <a
              href={socialLinks.gmail}
              className="group flex items-center gap-2 px-4 py-2 rounded-lg border border-border/40 bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <Mail className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">Email</span>
            </a>

            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-4 py-2 rounded-lg border border-border/40 bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <Facebook className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                Facebook
              </span>
            </a>

            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-4 py-2 rounded-lg border border-border/40 bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <Instagram className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                Instagram
              </span>
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-muted-foreground">
            <p>Built with Next.js by Amos Gabriel</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
