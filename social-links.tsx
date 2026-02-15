import { Send, Instagram, Youtube, Music } from "lucide-react"

const socials = [
  { name: "Telegram", icon: Send, href: "#", color: "hover:text-sky-500" },
  { name: "Instagram", icon: Instagram, href: "#", color: "hover:text-pink-500" },
  { name: "YouTube", icon: Youtube, href: "#", color: "hover:text-red-500" },
  { name: "TikTok", icon: Music, href: "#", color: "hover:text-foreground" },
]

export function SocialLinks() {
  return (
    <div className="flex flex-col items-center gap-4 animate-slide-up" style={{ animationDelay: "0.3s", animationFillMode: "both" }}>
      <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
        Bizni kuzating
      </p>
      <div className="flex items-center gap-6">
        {socials.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all duration-200 ${s.color} hover:scale-110 hover:shadow-md`}
            aria-label={s.name}
          >
            <s.icon className="h-5 w-5" />
          </a>
        ))}
      </div>
    </div>
  )
}
