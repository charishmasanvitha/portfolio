export default function Footer() {
  return (
    <footer className="py-10 border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} EPURU CHARISHMA SANVITHA. Built with React & Next.js.
        </p>
      </div>
    </footer>
  );
}
