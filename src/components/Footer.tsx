export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.08] px-8 py-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="text-white/25 text-[10px] tracking-[0.18em] uppercase">
          ©2026 Divine Jets. All rights reserved.
        </span>
        <a href="#" className="text-white/25 hover:text-white/50 text-[10px] tracking-[0.18em] uppercase transition-colors">
          Privacy Policy
        </a>
        <span className="text-white/25 text-[10px] tracking-[0.18em] uppercase">
          Made By
        </span>
        <div className="flex items-center gap-2">
          <span className="text-white/25 text-[10px] tracking-[0.18em] uppercase">
            The First The Last
          </span>
          <div className="w-4 h-4 rounded-full border border-white/20" />
        </div>
      </div>
    </footer>
  )
}
