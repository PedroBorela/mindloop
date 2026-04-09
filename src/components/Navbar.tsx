export function Navbar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-8 md:px-28 py-4 bg-transparent mix-blend-difference">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="relative w-7 h-7 rounded-full border-2 border-foreground/60 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full border border-foreground/60" />
        </div>
        <span className="font-bold text-lg tracking-tight">Mindloop</span>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center space-x-6 text-sm text-muted-foreground font-medium">
        <a href="#" className="hover:text-foreground transition-colors">Início</a>
        <span className="text-zinc-700">•</span>
        <a href="#" className="hover:text-foreground transition-colors">Como Funciona</a>
        <span className="text-zinc-700">•</span>
        <a href="#" className="hover:text-foreground transition-colors">Filosofia</a>
        <span className="text-zinc-700">•</span>
        <a href="#" className="hover:text-foreground transition-colors">Casos de Uso</a>
      </div>

      {/* Social Icons */}
      <div className="flex items-center gap-3 stroke-foreground fill-transparent">
        <a href="#" className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center hover:scale-105 transition-transform" aria-label="Instagram">
          <svg className="w-4 h-4 text-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
        </a>
        <a href="#" className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center hover:scale-105 transition-transform" aria-label="LinkedIn">
          <svg className="w-4 h-4 text-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
        </a>
        <a href="#" className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center hover:scale-105 transition-transform" aria-label="Twitter">
           <svg className="w-4 h-4 text-foreground fill-foreground stroke-none" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        </a>
      </div>
    </nav>
  );
}
