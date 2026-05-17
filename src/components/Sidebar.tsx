import { useLocation } from "wouter";

interface SidebarProps {
  onItemClick?: () => void;
}

const sections = [
  {
    title: "React Tutorial",
    items: [
      { label: "React HOME", href: "/" },
      { label: "React Intro", href: "/intro" },
      { label: "React Get Started", href: "/get-started" },
      { label: "React Upgrade", href: "/upgrade" },
      { label: "React ES6", href: "/es6" },
      { label: "React Render HTML", href: "/render" },
      { label: "React JSX", href: "/jsx" },
      { label: "React Components", href: "/components" },
      { label: "React Class", href: "/class" },
      { label: "React Events", href: "/events" },
    ],
  },
];

export default function Sidebar({ onItemClick }: SidebarProps) {
  const [location] = useLocation();

  return (
    <div className="py-4">
      {sections.map((section) => (
        <div key={section.title} className="mb-6">
          <div className="px-4 py-2">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {section.title}
            </p>
          </div>
          <ul>
            {section.items.map((item) => {
              const isActive =
                item.href !== "#" && location === item.href;
              return (
                <li key={item.label}>
                  <a
                    href={item.href === "#" ? "#" : item.href}
                    data-testid={`link-sidebar-${item.label.replace(/\s+/g, "-").toLowerCase()}`}
                    onClick={(e) => {
                      if (item.href === "#") {
                        e.preventDefault();
                      } else {
                        onItemClick?.();
                      }
                    }}
                    className={`
                      flex items-center justify-between px-4 py-2.5 text-sm transition-colors
                      ${
                        isActive
                          ? "bg-[hsl(187,100%,38%)] text-white font-semibold"
                          : "text-foreground hover:bg-[hsl(187,60%,92%)] hover:text-[hsl(187,100%,25%)] cursor-pointer"
                      }
                    `}
                  >
                    {item.label}
                    {item.badge && (
                      <span className="ml-2 text-[10px] font-bold bg-[hsl(0,80%,50%)] text-white px-1.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      {/* CTA at bottom of sidebar */}
      <div className="mx-4 mt-4 p-4 rounded-xl bg-gradient-to-br from-[hsl(187,100%,38%)] to-[hsl(187,100%,28%)] text-white">
        <p className="text-xs font-bold uppercase tracking-wide mb-1">Pro Tip</p>
        <p className="text-sm leading-snug mb-3 text-white/90">
          Get certified and boost your React skills with exercises and quizzes.
        </p>
        <a
          href="#"
          data-testid="link-get-certified"
          className="inline-block text-xs font-semibold bg-white text-[hsl(187,100%,30%)] px-3 py-1.5 rounded-lg hover:bg-white/90 transition-colors"
        >
          Get Certified →
        </a>
      </div>
    </div>
  );
}
