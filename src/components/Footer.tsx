export function Footer() {
  return (
    <footer className="w-full py-12 px-8 md:px-28 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="text-muted-foreground text-sm">
        © 2026 Mindloop. Todos os direitos reservados.
      </div>
      <div className="flex items-center gap-8 text-sm text-muted-foreground">
        <a href="#" className="hover:text-foreground transition-colors">Privacidade</a>
        <a href="#" className="hover:text-foreground transition-colors">Termos</a>
        <a href="#" className="hover:text-foreground transition-colors">Contato</a>
      </div>
    </footer>
  );
}
