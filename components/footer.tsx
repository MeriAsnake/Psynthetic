import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <img src="/logo.png" alt="Psynthetic" className="h-6 w-auto" loading="lazy" />
            <span className="font-semibold">Psynthetic</span>
          </div>

          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <Link
              href="/datasets"
              className="hover:text-foreground transition-colors"
            >
              Datasets
            </Link>
            <span>team@psynthetic.com</span>
          </div>

          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Psynthetic
          </p>
        </div>
      </div>
    </footer>
  );
}
