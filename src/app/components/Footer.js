import { ECOSYSTEM_NODES } from '@/lib/sites'

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="shell grid gap-8 py-10 lg:grid-cols-12 lg:gap-6">
        <p className="lg:col-span-4">Swayam Dani, San Diego</p>
        <nav aria-label="Other sites" className="lg:col-span-8">
          <ul>
            {ECOSYSTEM_NODES.map((site) => (
              <li key={site.id} className="border-b border-rule first:border-t lg:first:border-t-0">
                <a href={site.url} className="group grid gap-x-6 py-3 sm:grid-cols-2 lg:py-2">
                  <span>
                    <span className="link-reveal pb-0.5">{site.host}</span>
                  </span>
                  <span className="text-ink/75">{site.blurb}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
