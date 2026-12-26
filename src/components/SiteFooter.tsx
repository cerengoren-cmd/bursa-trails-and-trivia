import { Link } from "@tanstack/react-router";

import { navLinks } from "./site-nav";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-forest-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-display text-2xl font-semibold">
            BURSA'NIN <span className="text-gold">İZİNDE</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-forest-foreground/70">
            Bursa'nın tarihini, kültürünü, doğasını ve Bursaspor tutkusunu keşfetmek için hazırlanmış
            interaktif bir şehir rehberi. Bir üniversite projesi olarak hazırlanmıştır.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Keşfet</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-forest-foreground/75 transition-colors hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Yarışma</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/yarisma" className="text-forest-foreground/75 transition-colors hover:text-gold">
                Bursa'yı ne kadar tanıyorsun?
              </Link>
            </li>
            <li>
              <Link to="/gorseller" className="text-forest-foreground/75 transition-colors hover:text-gold">
                Görsel kaynakları
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-forest-foreground/10 py-5 text-center text-xs text-forest-foreground/55">
        © {2026} Bursa'nın İzinde · Fotoğraflar Wikimedia Commons katkıcılarına aittir.
      </div>
    </footer>
  );
}
