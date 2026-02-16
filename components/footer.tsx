export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-slate-800 bg-slate-950 py-8" role="contentinfo">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div>
            <p className="text-slate-400">
              &copy; {currentYear} <span className="text-purple-400">Mehmet Gülhan</span>. Tüm hakları saklıdır.
            </p>
          </div>
          <div>
            <p className="text-slate-500">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                Modern ve Yaratıcı Web Çözümleri
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
