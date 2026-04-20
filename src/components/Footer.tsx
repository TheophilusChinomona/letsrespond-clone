import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-4">
              Lets Respond Toolkit
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              The Local Government Climate Change Support Program (LGCCSP) provides stakeholders with information and tools to respond to climate change at the local level in South Africa.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-orange hover:text-white text-sm transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/climate-change" className="text-orange hover:text-white text-sm transition-colors">
                  Climate Change
                </Link>
              </li>
              <li>
                <Link href="/municipalities" className="text-orange hover:text-white text-sm transition-colors">
                  Municipalities
                </Link>
              </li>
              <li>
                <Link href="/sectors" className="text-orange hover:text-white text-sm transition-colors">
                  Sectors
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-orange hover:text-white text-sm transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-4">
              Partners
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-2">
              A partnership between:
            </p>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>Department of Environmental Affairs</li>
              <li>GIZ GmbH</li>
              <li>SALGA</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Lets Respond Toolkit. Local Government Climate Change Support Program.
          </p>
        </div>
      </div>
    </footer>
  );
}
