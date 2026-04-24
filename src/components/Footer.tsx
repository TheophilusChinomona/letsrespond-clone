import Link from "next/link";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/climate-change", label: "Climate Change" },
  { href: "/municipalities", label: "Municipalities" },
  { href: "/sectors", label: "Sectors" },
  { href: "/resources", label: "Resources" },
];

const RESOURCES = [
  { href: "/resources/downloads", label: "Response Plan Templates" },
  {
    href: "/resources/vulnerability-assessment-tool",
    label: "Vulnerability Assessment",
  },
  {
    href: "/resources/stakeholder-engagement-tool",
    label: "Stakeholder Engagement",
  },
  { href: "/resources/ghg-inventory-tool", label: "GHG Inventory Tool" },
  { href: "/resources/maps", label: "Climate Maps" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-page py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* About */}
          <div className="md:col-span-4">
            <h3 className="font-serif font-semibold text-xl text-white mb-4">
              Let&apos;s Respond Toolkit
            </h3>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm mb-5">
              The Local Government Climate Change Support Programme (LGCCSP)
              equips South African municipalities with tools, data and guidance
              to integrate climate adaptation into local planning.
            </p>
            <p className="text-xs text-white/50 leading-relaxed">
              An initiative of the Department of Forestry, Fisheries and the
              Environment, delivered in partnership with GIZ and SALGA.
            </p>
          </div>

          {/* Navigate */}
          <div className="md:col-span-2">
            <h4 className="text-[0.7rem] font-sans font-semibold uppercase tracking-[0.12em] text-white/55 mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {NAV.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-3">
            <h4 className="text-[0.7rem] font-sans font-semibold uppercase tracking-[0.12em] text-white/55 mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5">
              {RESOURCES.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners */}
          <div className="md:col-span-3">
            <h4 className="text-[0.7rem] font-sans font-semibold uppercase tracking-[0.12em] text-white/55 mb-4">
              Partners
            </h4>
            <ul className="space-y-4">
              <li>
                <div className="text-sm font-semibold text-white">DFFE</div>
                <div className="text-xs text-white/60 leading-snug mt-0.5">
                  Department of Forestry, Fisheries and the Environment
                </div>
              </li>
              <li>
                <div className="text-sm font-semibold text-white">GIZ</div>
                <div className="text-xs text-white/60 leading-snug mt-0.5">
                  Deutsche Gesellschaft für Internationale Zusammenarbeit
                </div>
              </li>
              <li>
                <div className="text-sm font-semibold text-white">SALGA</div>
                <div className="text-xs text-white/60 leading-snug mt-0.5">
                  South African Local Government Association
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Republic of South Africa · Let&apos;s
            Respond Toolkit
          </p>
          <p className="text-xs text-white/40">
            Published by the Department of Forestry, Fisheries and the
            Environment
          </p>
        </div>
      </div>
    </footer>
  );
}
