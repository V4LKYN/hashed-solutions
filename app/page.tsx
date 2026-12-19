import { ArrowUpRight, Blocks, Check, Command, Cpu, ShieldCheck } from 'lucide-react'
import { Footer, Header, ProductCard, SectionLabel } from '@/components/site'
import { productCatalog } from '@/components/product-data'

const tools = [
  { slug: 'system-tools', name: 'System Tools', label: 'Connect and manage Hashed systems', description: 'Tools and APIs for connecting to, configuring, and managing Hashed products and services.' },
  { slug: 'developer-tools', name: 'Developer Tools', label: 'Build and integrate with confidence', description: 'Developer-focused tools for building on blockchain networks and integrating existing systems into Hashed systems.' },
  { slug: 'ai-tools', name: 'AI Tools', label: 'Create onchain applications', description: 'Intelligent tools for creating smart contracts, dApps, and other blockchain applications on existing networks.' },
]

export default function Page() {
  return <main className="min-h-screen overflow-hidden bg-[#0b0d0c] text-white">
    <Header />
    <section className="relative isolate overflow-hidden border-b border-white/[0.07] bg-[#0b0d0c]">

      {/* Subtle background lighting */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10%] top-[-30%] h-[600px] w-[600px] rounded-full bg-[#58e791]/[0.045] blur-[160px]" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#58e791]/20 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[600px] max-w-[1240px] items-center px-6 py-24 lg:min-h-[660px] lg:px-8 lg:py-28">

        <div className="w-full max-w-5xl">

          {/* Eyebrow */}
          <div className="mb-9 flex items-center gap-3">
            <span className="h-px w-8 bg-[#58e791]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#58e791]">
              Hashed Solutions
            </span>
          </div>

          {/* Main heading */}
          <h1 className="max-w-4xl text-[clamp(2.8rem,5.8vw,5.5rem)] font-medium leading-[1.08] tracking-[-0.055em] text-white">
            Blockchain infrastructure
            <br />
            <span className="max-w-4xl text-[clamp(2.8rem,5.8vw,5.5rem)] font-medium leading-[1.08] tracking-[-0.055em] text-white">
              for <span className-"text-[#58e791]">real-world</span> integration.
            </span>
          </h1>

          {/* Description and CTA */}
          <div className="mt-11 flex flex-col gap-8 border-t border-white/10 pt-7 sm:flex-row sm:items-end">

            <p className="max-w-lg text-[15px] leading-8 text-white/50 sm:text-base">
              Hashed Solutions develops blockchain infrastructure,
              integration systems, and developer tools that connect
              decentralized technology with real-world applications.
            </p>

            <a
              href="#services"
              className="group flex w-fit shrink-0 items-center gap-4 text-sm font-medium text-white transition-colors hover:text-[#58e791] sm:ml-auto"
            >
              Explore our products

              <span className="flex size-11 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-[#58e791] group-hover:bg-[#58e791] group-hover:text-[#0b0d0c]">
                <ArrowUpRight className="size-4" />
              </span>
            </a>

          </div>

        </div>
      </div>
    </section>
    <section id="about" className="mx-auto grid max-w-[1240px] gap-16 px-6 py-24 lg:grid-cols-[1fr_1.4fr] lg:px-8 lg:py-32"><div><SectionLabel>Our Goal</SectionLabel><h2 className="max-w-md text-4xl font-medium leading-tight tracking-[-0.04em] text-white sm:text-5xl">Solutions Beyond Limitations</h2></div><div className="max-w-2xl space-y-7 text-lg leading-8 text-white/50"><p>We are focused on building connective layers between blockchain primitives and the products people actually want to use.</p><p>Our network handles the hard edges: settlement, state, data, developer/user experience; we turn protocol complexity into dependable systems that teams can build on with confidence.</p><p>The result is technology that respects the underlying networks—and makes them feel simple.</p></div></section>
    <section id="services" className="border-y border-white/10 bg-[#101311]"><div className="mx-auto max-w-[1240px] px-6 py-28 lg:px-8 lg:py-36"><div className="mb-20 flex flex-col justify-between gap-8 sm:flex-row sm:items-end"><div><SectionLabel>Our services</SectionLabel><h2 className="text-4xl font-medium tracking-[-0.04em] sm:text-6xl">Systems with purpose.</h2></div><p className="max-w-xs text-sm leading-6 text-white/40">Focused infrastructure for teams moving value, state, and information through decentralized networks.</p></div><div className="grid gap-12 md:grid-cols-3 md:gap-8">{productCatalog.map((product) => <ProductCard key={product.slug} product={product} />)}</div></div></section>
    <section id="tools" className="mx-auto max-w-[1240px] px-6 py-28 lg:px-8 lg:py-36"><div className="mb-16 flex flex-col justify-between gap-8 sm:flex-row sm:items-end"><div><SectionLabel>Our tools</SectionLabel><h2 className="text-4xl font-medium tracking-[-0.04em] sm:text-6xl">Tools for building onchain.</h2></div><p className="max-w-xs text-sm leading-6 text-white/40">Practical tools that make complex blockchain work easier to design, ship, and operate.</p></div><div className="grid border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-white/10">{tools.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}</div></section>
    <section id="technology" className="border-y border-white/10 bg-[#101311]"><div className="mx-auto grid max-w-[1240px] gap-16 px-6 py-32 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-40"><div><SectionLabel>The technology</SectionLabel><h2 className="max-w-md text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">Designed for the layer between.</h2><p className="mt-8 max-w-sm text-sm leading-6 text-white/45">We build the connective systems between decentralized protocols and everyday products—making trust, movement, and state easier to compose without hiding the guarantees that make blockchains valuable.</p></div><div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2"><Tech icon={ShieldCheck} title="Protocol integrity" text="We work with the rules that give every network its meaning. State, transactions, and operations are validated against the protocols they represent, preserving security guarantees while making them easier to use." /><Tech icon={Blocks} title="Composability" text="Our systems are built as adaptable layers rather than closed endpoints. Chains, applications, and teams can connect, extend, and exchange value without rebuilding the foundations beneath them." /><Tech icon={Command} title="Human interfaces" text="We turn difficult protocol workflows into clear, useful interfaces for developers and users. The goal is practical control and confidence without requiring everyone to become an infrastructure specialist." /><Tech icon={Check} title="Operational clarity" text="Reliable systems need more than a successful first request. We design for observability, predictable behavior, resilient settlement, and clear recovery paths across the full lifecycle of an operation." /></div></div></section>
    <section id="contact" className="relative border-t border-white/10"><div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(88,231,145,0.12),transparent_48%)]" /><div className="relative mx-auto max-w-[1240px] px-6 py-32 text-center lg:px-8 lg:py-44"><p className="mb-7 text-xs uppercase tracking-[0.24em] text-[#58e791]">Build with us</p><h2 className="mx-auto max-w-3xl text-5xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-7xl">The next layer<br />starts here.</h2><div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row"><a href="#services" className="inline-flex items-center gap-3 rounded-full bg-[#58e791] px-6 py-3.5 text-sm font-medium text-[#0b0d0c] transition-transform hover:scale-[1.03] minwidthbutton">Services <ArrowUpRight className="size-4" /></a><a href="#tools" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#58e791] hover:text-[#58e791] minwidthbutton">Tools <ArrowUpRight className="size-4" /></a></div></div></section>
    <Footer />
  </main>
}

function ToolCard({ tool }: { tool: { slug: string; name: string; label: string; description: string } }) {
  return <div className="flex min-h-[280px] flex-col justify-between border-b border-white/10 py-8 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0">
    <div><h3 className="mb-3 text-lg font-medium text-white">{tool.name}</h3><p className="mb-3 text-xs uppercase tracking-[0.16em] text-white/35">{tool.label}</p><p className="text-sm leading-6 text-white/40">{tool.description}</p></div>
    <a href="#contact" className="group mt-8 flex w-fit items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/50 transition-colors hover:text-[#58e791]">Explore tools <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
  </div>
}

function Tech({ icon: Icon, title, text }: { icon: typeof ShieldCheck; title: string; text: string }) { return <div className="bg-[#0b0d0c] p-7 sm:p-9"><Icon className="mb-8 size-5 text-[#58e791]" strokeWidth={1.4} /><h3 className="mb-3 text-base font-medium text-white">{title}</h3><p className="text-sm leading-6 text-white/40">{text}</p></div> }

export { Page }
