import { Menu, Search, Code2 } from "lucide-react";

interface NavbarProps {
  onMenuToggle: () => void;
}

export default function Navbar({ onMenuToggle }: NavbarProps) {
  return (
    <header className="h-[60px] bg-[hsl(187,100%,38%)] text-white flex items-center px-4 gap-4 sticky top-0 z-40 shadow-md">
      {/* Hamburger - mobile */}
      <button
        data-testid="button-menu-toggle"
        onClick={onMenuToggle}
        className="lg:hidden p-2 rounded-lg hover:bg-white/20 transition-colors"
        aria-label="Toggle sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Logo */}
      <a href="/" className="flex items-center gap-2 flex-shrink-0" data-testid="link-home">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
          <Code2 className="w-5 h-5 text-[hsl(187,100%,35%)]" />
        </div>
        <div className="hidden sm:block">
          <span className="font-bold text-lg tracking-tight">W3Schools</span>
          <span className="text-white/70 text-sm ml-2">React Tutorial</span>
        </div>
        <div className="sm:hidden">
          <span className="font-bold text-base">W3Schools</span>
        </div>
      </a>

      {/* Nav links - desktop */}
      <nav className="hidden lg:flex items-center gap-1 ml-4">
        {["Tutorials", "References", "Exercises", "Certificates"].map((item) => (
          <a
            key={item}
            href="#"
            data-testid={`link-nav-${item.toLowerCase()}`}
            className="px-3 py-1.5 rounded-md text-sm font-medium text-white/90 hover:text-white hover:bg-white/20 transition-colors"
          >
            {item}
          </a>
        ))}
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      <div className="hidden sm:flex items-center gap-2 bg-white/20 hover:bg-white/25 rounded-lg px-3 py-2 transition-colors cursor-text w-48 xl:w-64">
        <Search className="w-4 h-4 text-white/70 flex-shrink-0" />
        <span className="text-sm text-white/70">Search tutorials...</span>
      </div>

      {/* CTA buttons */}
      <div className="flex items-center gap-2">
        <button
          data-testid="button-get-certified"
          className="hidden md:flex items-center gap-1.5 px-4 py-2 bg-[hsl(0,80%,50%)] hover:bg-[hsl(0,80%,44%)] text-white text-sm font-semibold rounded-lg transition-colors"
        >
          Get Certified
        </button>
      </div>
    </header>
  );
}
