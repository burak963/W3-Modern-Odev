import { ChevronLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold text-[hsl(187,100%,38%)] mb-4">404</div>
        <h1 className="text-2xl font-bold text-foreground mb-3">Page Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <a
          href="/"
          data-testid="link-go-home"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[hsl(187,100%,38%)] text-white rounded-lg font-medium hover:bg-[hsl(187,100%,32%)] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Tutorial
        </a>
      </div>
    </div>
  );
}
