import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        {/* Editorial layout: asymmetric, not a grid */}
        <div className="flex flex-col md:flex-row md:gap-16">
          {/* Main about block — takes more space */}
          <div className="md:w-2/5 mb-8 md:mb-0">
            <h3 className="font-serif font-bold text-xl text-white mb-4">
              Lets Respond Toolkit
            </h3>
            <p className="text-sm leading-relaxed text-white/70 max-w-sm mb-6">
              The Local Government Climate Change Support Program (LGCCSP)
              provides stakeholders with information and tools to respond to
              climate change at the local level in South Africa.
            </p>
            <p className="text-xs text-white/40">
              A partnership between the Department of Environmental Affairs,
              GIZ GmbH, and SALGA.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:w-1/5 mb-8 md:mb-0">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-widest text-white/50 mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/climate-change", label: "Climate Change" },
                { href: "/municipalities", label: "Municipalities" },
                { href: "/sectors", label: "Sectors" },
                { href: "/resources", label: "Resources" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-amber transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Program info column */}
          <div className="md:w-2/5">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-widest text-white/50 mb-4">
              About the Program
            </h4>
            <p className="text-sm leading-relaxed text-white/70 mb-4">
              The LGCCSP is a collaborative initiative between South Africa&apos;s
              Department of Environmental Affairs (DEA) and the Deutsche
              Gesellschaft für Internationale Zusammenarbeit (GIZ) GmbH.
            </p>
            <p className="text-sm leading-relaxed text-white/70">
              Its primary purpose is to provide stakeholders with information
              and tools to respond to climate change at the local government
              level in South Africa.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Lets Respond Toolkit. Local
            Government Climate Change Support Program.
          </p>
          <p className="text-xs text-white/30">
            Department of Environmental Affairs, Republic of South Africa
          </p>
        </div>
      </div>
    </footer>
  );
}
