import { useState } from "react"
import { ArrowDown, ArrowUp, Phone, ArrowUpRight, MapPin, Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { CookieConsent } from "@/components/CookieConsent"

const whatsapp = "https://wa.me/5561981620367"
const askService = `${whatsapp}?text=Ol%C3%A1%2C%20preciso%20de%20atendimento%20para%20um%20bico%20ou%20bomba%20diesel.`
const askInjector = `${whatsapp}?text=Ol%C3%A1%2C%20gostaria%20de%20consultar%20o%20reparo%20de%20um%20bico%20diesel.`
const askPump = `${whatsapp}?text=Ol%C3%A1%2C%20gostaria%20de%20consultar%20o%20reparo%20de%20uma%20bomba%20diesel.`
const askPart = `${whatsapp}?text=Ol%C3%A1%2C%20quero%20consultar%20a%20disponibilidade%20de%20um%20bico%20injetor.%20C%C3%B3digo%2Faplica%C3%A7%C3%A3o%3A%20`
const askGeneral = `${whatsapp}?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20atendimento.`
const mapsRoute = "https://www.google.com/maps/dir/?api=1&destination=-15.6635357%2C-47.7968178&travelmode=driving"

const brands = [
  { name: "Bosch", file: "bosch-official.svg" },
  { name: "DENSO", file: "denso.png" },
  { name: "John Deere", file: "johndeere-official.svg" },
  { name: "Siemens", file: "siemens-official-white.svg", dark: true },
  { name: "Delphi", file: "delphi-official.svg" },
]

function InjectorIcon() {
  return <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M27 4h10v8H27zM24 12h16v12H24zM22 24h20l4 6v9l-5 4H23l-5-4v-9l4-6zM25 43v9h14v-9M28 52l1 6h6l1-6M29 58l3 4 3-4M18 33h28M42 27h8v7h-4" /></svg>
}

function PumpIcon() {
  return <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 22V11h9v11M37 22V8h8v14M14 22h36l6 7v21H8V29l6-7zM8 34H3v10h5M56 34h5v10h-5M16 50v7h10v-7M39 50v7h10v-7" /><circle cx="32" cy="37" r="11" /><circle cx="32" cy="37" r="4" /></svg>
}

function WhatsAppIcon() {
  return <svg className="size-5 text-[#25d366]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.3 11.6a8.3 8.3 0 0 1-12.2 7.3L4 20l1.1-4A8.3 8.3 0 1 1 20.3 11.6Z" /><path d="M9 8.5c.2-.4.4-.4.7-.4h.5c.2 0 .3.1.4.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.2.4.4 0 .3-.2 1.1-.7 1.5-.5.4-1 .6-1.7.4-1-.3-2.2-.8-3.5-2-1.1-1-1.8-2.2-2-3.2-.2-.8.1-1.6.3-2.1Z" /></svg>
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    { label: "Serviços", href: "#servicos" },
    { label: "Bicos à venda", href: "#pecas" },
    { label: "Contato", href: "#contato" },
  ]

  return <header className="site-header">
    <div className="wrap flex h-full items-center gap-5">
      <a className="brand-link" href="/" aria-label="Sobradinho Injeção Diesel, página inicial">
        <span className="brand-symbol" aria-hidden="true" />
        <span className="brand-name">SOBRADINHO <small>INJEÇÃO DIESEL</small></span>
      </a>
      <nav className="ml-auto hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
        {links.map(link => <a key={link.label} href={link.href} className="nav-link">{link.label}</a>)}
      </nav>
      <a className={cn(buttonVariants({ size: "lg" }), "ml-auto hidden lg:inline-flex lg:ml-3")} href={askGeneral} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon /> Falar no WhatsApp
      </a>
      <a className={cn(buttonVariants({ size: "sm" }), "ml-auto hidden sm:inline-flex lg:hidden")} href={askGeneral} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp</a>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon-lg" }), "ml-auto mr-3 lg:hidden")} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}><Menu /></SheetTrigger>
        <SheetContent side="right" className="w-[min(86vw,360px)]">
          <SheetHeader><SheetTitle>Navegação</SheetTitle><SheetDescription className="sr-only">Páginas e seções do site</SheetDescription></SheetHeader>
          <nav className="flex flex-col gap-1 px-4" aria-label="Navegação móvel">
            {links.map(link => <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} className="mobile-nav-link">{link.label}</a>)}
            <a href={askGeneral} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "mt-5 justify-center")}><WhatsAppIcon /> Falar no WhatsApp</a>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  </header>
}

function SiteFooter() {
  return <footer className="bg-brand-ink text-white">
    <div className="wrap">
      <div className="footer-grid">
        <a href="/" aria-label="Sobradinho Injeção Diesel, página inicial" className="w-fit"><img className="footer-logo" src="/assets/logo-sobradinho-transparente.png" alt="Sobradinho Injeção Diesel" width="160" height="160" /></a>
        <nav aria-label="Navegação do rodapé">
          <h2>Navegação</h2>
          <a href="#servicos">Serviços de reparo</a>
          <a href="#pecas">Bicos à venda</a>
          <a href="#duvidas">Dúvidas frequentes</a>
        </nav>
        <div>
          <h2>Atendimento</h2>
          <a href="tel:+5561981620367"><Phone size={18} aria-hidden="true" />(61) 98162-0367</a>
          <a href={askGeneral} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div>
          <h2>Oficina em Sobradinho</h2>
          <address className="not-italic">Setor de Expansão Econômica, Q 1 - DNOCS<br />Brasília - DF, 73000-000</address>
          <a href={mapsRoute} target="_blank" rel="noopener noreferrer" className="mt-2 font-bold"><MapPin size={18} aria-hidden="true" />Traçar rota<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-white/20 pt-4 pb-20 text-sm sm:pb-5 sm:pr-52">
        <small className="text-sm text-white/75">© {new Date().getFullYear()} Sobradinho Injeção Diesel</small>
        <a href="#inicio" className="inline-flex min-h-11 items-center gap-2 font-bold">Voltar ao topo<ArrowUp size={18} className="text-signal" aria-hidden="true" /></a>
      </div>
    </div>
  </footer>
}

function ServiceCard({ title, description, href, icon }: { title: string; description: string; href: string; icon: "injector" | "pump" }) {
  return <Card className="service-card">
    <CardHeader>
      <div className="service-icon">{icon === "injector" ? <InjectorIcon /> : <PumpIcon />}</div>
      <CardTitle><h3 className="text-2xl font-extrabold tracking-tight">{title}</h3></CardTitle>
      <CardDescription className="text-base leading-relaxed">{description}</CardDescription>
    </CardHeader>
    <CardFooter className="mt-auto justify-between bg-transparent">
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-bold text-primary hover:underline"><WhatsAppIcon /> Consultar reparo</a>
    </CardFooter>
  </Card>
}

export function HomePage() {
  return <div id="inicio">
    <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
    <SiteHeader />
    <main id="conteudo">
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-backdrop" src="/assets/picapes-modelos-diesel.webp" alt="" width="320" height="180" fetchPriority="high" />
        <div className="wrap hero-shell">
          <div className="hero-copy">
            <p className="overline text-signal">INJEÇÃO DIESEL · SOBRADINHO, DF</p>
            <h1 id="hero-title">Reparo de bicos e bombas diesel</h1>
            <p className="hero-lead">Avaliamos sua peça e mostramos o resultado antes de qualquer reparo.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={askService} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "hero-primary")}><WhatsAppIcon /> Solicitar atendimento <span className="sr-only"> pelo WhatsApp</span></a>
              <a href="#pecas" className="hero-link">Bicos à venda <ArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
          <div className="hero-bottom">
            <ul className="hero-facts" aria-label="Especialidades e localização">
              <li><strong>Bicos injetores</strong><span>Teste e reparo</span></li>
              <li><strong>Bombas diesel</strong><span>Alta e injetoras</span></li>
              <li><strong>Sobradinho, DF</strong><span>Atendimento local</span></li>
            </ul>
            <div className="hero-shortcuts">
              <a className="hero-scroll" href="#endereco"><span>Ver endereço e rota</span><ArrowDown aria-hidden="true" /></a>
              <a className="hero-scroll" href="#servicos"><span>Serviços disponíveis</span><ArrowDown aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="brands-section" id="marcas" aria-labelledby="brands-title">
        <div className="wrap">
          <div className="section-intro compact"><div><h2 id="brands-title">Marcas com que trabalhamos</h2></div><p>Informe a marca e o código da peça para confirmar o atendimento.</p></div>
          <div className="brand-grid">
            {brands.map(brand => <div key={brand.name} className={cn("brand-cell", brand.dark && "dark-brand")}><img src={`/assets/${brand.file}`} alt={brand.name} loading="lazy" /></div>)}
          </div>
        </div>
      </section>

      <section className="section-pad bg-muted/40" id="servicos" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-intro"><div><h2 id="services-title">Serviços de reparo</h2></div><p>Consulte o teste e o reparo pelo modelo ou código da sua peça.</p></div>
          <div className="grid gap-4 md:grid-cols-2">
            <ServiceCard title="Reparo de bicos injetores" description="Testamos os bicos para identificar a necessidade de reparo. Mostramos o resultado antes do serviço para você decidir. O teste e o reparo são devidamente documentados." href={askInjector} icon="injector" />
            <ServiceCard title="Reparo de bombas diesel" description="Atendemos bombas de alta e injetoras. Testamos a peça e mostramos o resultado antes do reparo para você decidir. O teste e o serviço são devidamente documentados." href={askPump} icon="pump" />
          </div>
        </div>
      </section>

      <section className="section-pad" id="pecas" aria-labelledby="parts-title">
        <div className="wrap parts-teaser">
          <div><h2 id="parts-title" className="text-4xl font-extrabold tracking-tight sm:text-5xl">Bicos injetores à venda</h2><p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">Temos bicos diesel novos e recondicionados. Consulte disponibilidade e valores pelo WhatsApp.</p></div>
          <a href={askPart} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "justify-self-start")}>
            <WhatsAppIcon /> Consultar pelo WhatsApp<span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </section>

      <section className="section-pad bg-muted/40" id="duvidas" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section-intro">
            <div><p className="overline text-primary">PERGUNTAS FREQUENTES</p><h2 id="faq-title">Dúvidas sobre reparos diesel</h2></div>
            <p>Veja como funciona a avaliação e quais informações ajudam a consultar o atendimento da oficina.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="faq-item">
              <h3>Como funciona a avaliação da peça?</h3>
              <p>A oficina testa o bico injetor ou a bomba diesel e mostra o resultado antes de qualquer reparo. Assim, o cliente conhece a avaliação antes de decidir pelo serviço. Os testes e reparos realizados são documentados.</p>
            </article>
            <article className="faq-item">
              <h3>Quais bombas diesel são atendidas?</h3>
              <p>A oficina atende bombas diesel de alta e injetoras. Para confirmar o reparo de uma peça específica, informe o modelo ou o código no contato. A oficina verifica se aquele componente se enquadra no atendimento.</p>
            </article>
            <article className="faq-item">
              <h3>A oficina vende bicos injetores?</h3>
              <p>Há bicos diesel novos e recondicionados para consulta. Para saber a disponibilidade e os valores, envie o código ou a aplicação pelo WhatsApp e pergunte pelas opções da peça.</p>
            </article>
            <article className="faq-item">
              <h3>O que enviar na consulta pelo WhatsApp?</h3>
              <p>Informe a marca e o código da peça, quando disponível. Para consultar bicos à venda, inclua também a aplicação. Essas informações ajudam a oficina a confirmar o atendimento, a disponibilidade e os valores.</p>
            </article>
            <article className="faq-item">
              <h3>A oficina documenta testes e reparos?</h3>
              <p>Sim. Os testes realizados e o serviço executado são documentados. Antes de qualquer reparo, a oficina mostra o resultado da avaliação para que o cliente possa decidir se quer seguir. Para consultar uma peça, informe seu modelo ou código.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-pad bg-muted/40" id="contato" aria-labelledby="contact-title">
        <div className="wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
          <div><p className="overline text-primary">CONTATO E LOCALIZAÇÃO</p><h2 id="contact-title" className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Fale com a oficina</h2><p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">Consulte valores, testes, peças e reparos pelo WhatsApp ou telefone.</p><div className="mt-7 flex flex-wrap items-center gap-4"><a href={askGeneral} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: "lg" })}><WhatsAppIcon /> Chamar no WhatsApp</a><a href="tel:+5561981620367" className="font-bold text-primary hover:underline">Ligar agora</a></div></div>
          <Card id="endereco" className="contact-card"><CardHeader><CardTitle><h3 className="text-xl font-extrabold">Endereço e telefone</h3></CardTitle></CardHeader><CardContent className="flex flex-col gap-5"><div><p className="detail-label">TELEFONE / WHATSAPP</p><a href="tel:+5561981620367" className="text-xl font-bold hover:text-primary">(61) 98162-0367</a></div><Separator /><div><p className="detail-label">ENDEREÇO</p><address className="text-lg font-bold not-italic">Setor de Expansão Econômica, Q 1 - DNOCS<br />Brasília - DF, 73000-000</address><a href={mapsRoute} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "route-link mt-4 w-fit")}><MapPin aria-hidden="true" />Traçar rota<ArrowUpRight aria-hidden="true" data-icon="inline-end" /><span className="sr-only"> (abre em nova aba)</span></a></div></CardContent></Card>
        </div>
      </section>
    </main>
    <SiteFooter />
    <CookieConsent />
  </div>
}
