function Box({ x, y, w, h, label, sub }) {
  const cx = x + w / 2
  const cy = y + h / 2
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} />
      <text x={cx} y={cy + (sub ? -4 : 4)} textAnchor="middle">
        {label}
      </text>
      {sub && (
        <text x={cx} y={cy + 13} textAnchor="middle">
          {sub}
        </text>
      )}
    </g>
  )
}

function TiDani() {
  return (
    <>
      <text x="8" y="18">Files stay here</text>
      <Box x={8} y={30} w={106} h={48} label="Computer 1" />
      <Box x={8} y={96} w={106} h={48} label="Computer 2" />
      <rect className="hair" x="8" y="162" width="106" height="48" strokeDasharray="4 4" />
      <text x="61" y="190" textAnchor="middle">Computer 3</text>
      <text x="8" y="228">Above your access level</text>
      <path className="hot" d="M114 54H140V112H166M114 128H166" />
      <text x="216" y="36" textAnchor="middle">Question</text>
      <path d="M216 44V92M212 85L216 92L220 85" />
      <Box x={166} y={92} w={100} h={56} label="Router" />
      <path d="M266 120H300M293 116L300 120L293 124" />
      <Box x={300} y={92} w={92} h={56} label="Answer" sub="with sources" />
    </>
  )
}

function PasswordCheck() {
  return (
    <>
      <text x="8" y="18">App server</text>
      <text x="268" y="18">Breach service</text>
      <path className="hair" d="M252 6V234" />
      <Box x={8} y={40} w={110} h={34} label="••••••••" />
      <path d="M63 74V110" />
      <path d="M8 110H236V146H8ZM60 110V146" />
      <text className="hash" x="14" y="132" style={{ fill: 'var(--accent)' }}>5BAA6</text>
      <text className="hash" x="68" y="132">1E4C9B93F3F06…</text>
      <path className="hot" d="M34 146V198H280" />
      <text x="46" y="190">Only this part is sent</text>
      <Box x={280} y={178} w={112} h={40} label="HIBP API" />
      <path d="M336 178V128H236M243 124L236 128L243 132" />
      <text x="262" y="118">Possible matches</text>
    </>
  )
}

function RideGroup() {
  return (
    <>
      <path className="hair" d="M80 0V240M160 0V240M240 0V240M320 0V240M0 60H400M0 120H400M0 180H400" />
      <path className="hot" d="M80 180H240V60H320" strokeWidth="3" />
      <circle cx="80" cy="180" r="5" fill="var(--color-ink)" />
      <circle cx="320" cy="60" r="5" fill="var(--color-ink)" />
      <text x="66" y="202">Campus</text>
      <text x="298" y="46">Airport</text>
      {[0, 1, 2, 3].map((seat) => (
        <rect
          key={seat}
          x={92 + seat * 20}
          y="144"
          width="14"
          height="14"
          fill={seat < 3 ? 'var(--color-ink)' : 'var(--color-paper)'}
        />
      ))}
      <text x="92" y="136">1 seat left</text>
    </>
  )
}

function SignalPipeline() {
  return (
    <>
      <text x="8" y="16">Financial news</text>
      <Box x={8} y={24} w={104} h={40} label="Crawler" />
      <text x="288" y="16">Embeds, scores</text>
      <Box x={288} y={24} w={104} h={40} label="AI worker" />
      <Box x={8} y={172} w={104} h={40} label="API" />
      <text x="8" y="230">FastAPI</text>
      <Box x={288} y={172} w={104} h={40} label="Notifier" />
      <text x="288" y="230">Telegram alerts</text>
      <path d="M60 64V107H145M340 64V107H255M60 172V129H145M340 172V129H255" />
      <rect className="hot" x="145" y="90" width="110" height="56" />
      <text x="200" y="114" textAnchor="middle">PostgreSQL</text>
      <text x="200" y="131" textAnchor="middle">+ pgvector</text>
    </>
  )
}

function DeckGenerator() {
  return (
    <>
      {Array.from({ length: 10 }, (_, i) => {
        const y = 18 + i * 21
        return <path key={y} d={`M8 ${y}H56C104 ${y} 96 118 144 118`} />
      })}
      <Box x={144} y={90} w={106} h={56} label="LLaMA 3.1-8B" sub="with retrieval" />
      <path d="M250 118H278" />
      {Array.from({ length: 18 }, (_, i) => (
        <rect
          key={i}
          className={i === 0 ? 'hot-fill' : undefined}
          x={284 + (i % 3) * 37}
          y={14 + Math.floor(i / 3) * 34}
          width="32"
          height="24"
        />
      ))}
      <text x="8" y="234">10 source types</text>
      <text x="284" y="234">18 slides</text>
    </>
  )
}

const DIAGRAMS = {
  tidani: {
    Drawing: TiDani,
    caption: 'Only matching passages leave a computer, shown in amber. Computers above your access level are not asked.',
  },
  'password-manager': {
    Drawing: PasswordCheck,
    caption: 'An example hash. Have I Been Pwned sees five characters and returns every suffix that could match.',
  },
  unirideshare: {
    Drawing: RideGroup,
    caption: 'A ride group has a start, a destination, a time and a set number of seats.',
  },
  alphalens: {
    Drawing: SignalPipeline,
    caption: 'Four services that coordinate through one database.',
  },
  'political-roadmap': {
    Drawing: DeckGenerator,
    caption: 'Sources are scraped in parallel and end up as one deck.',
  },
}

export function hasDiagram(slug) {
  return slug in DIAGRAMS
}

export default function ProjectDiagram({ project }) {
  const diagram = DIAGRAMS[project.slug]
  if (!diagram) return null
  const { Drawing, caption } = diagram

  return (
    <figure className="max-w-3xl">
      <svg className="diagram" viewBox="0 0 400 240" role="img" aria-label={`${project.title} system diagram. ${caption}`}>
        <Drawing />
      </svg>
      <figcaption className="mt-4 max-w-[52ch] text-[0.9375rem] text-ink/75">{caption}</figcaption>
    </figure>
  )
}
