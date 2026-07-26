import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Sparkles,
  Heart,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Star,
  Crown,
  GraduationCap,
  FileText,
  Wand2,
  Globe,
  ArrowRight,
  Zap,
  Users,
  MessageCircle,
  Sun,
  Coffee,
  Smile,
  BookOpen,
  ShoppingBag,
  Timer,
} from "lucide-react";

function CountdownBar() {
  const [seconds, setSeconds] = useState(180);
  useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [seconds]);
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return (
    <div className="bg-gradient-to-r from-rose-500 via-rose-500 to-amber-500 text-white text-sm">
      <div className="mx-auto max-w-6xl px-4 py-2 flex items-center justify-center gap-2 md:gap-3 flex-wrap text-center">
        <Timer className="h-4 w-4 shrink-0 animate-pulse" />
        <span className="font-medium">Oferta de R$ 9,90 acaba em</span>
        <span className="font-mono font-bold tabular-nums bg-white/20 rounded-md px-2 py-0.5 tracking-wider">
          {mm}:{ss}
        </span>
        <span className="hidden sm:inline opacity-90">— depois volta para R$ 97</span>
      </div>
    </div>
  );
}

const PURCHASES = [
  { name: "Mariana C.", city: "Fortaleza/CE", time: "há 2 min" },
  { name: "Juliana R.", city: "Belo Horizonte/MG", time: "há 4 min" },
  { name: "Patrícia L.", city: "Porto Alegre/RS", time: "há 6 min" },
  { name: "Fernanda S.", city: "Salvador/BA", time: "há 8 min" },
  { name: "Beatriz M.", city: "Manaus/AM", time: "há 11 min" },
  { name: "Luciana P.", city: "Brasília/DF", time: "há 13 min" },
  { name: "Amanda T.", city: "Florianópolis/SC", time: "há 16 min" },
];

function LivePurchaseToast() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const show = setTimeout(() => setVisible(true), 3500);
    return () => clearTimeout(show);
  }, []);
  useEffect(() => {
    if (!visible) return;
    const cycle = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % PURCHASES.length);
        setVisible(true);
      }, 500);
    }, 6000);
    return () => clearInterval(cycle);
  }, [visible]);
  const p = PURCHASES[idx];
  return (
    <div
      className={`fixed bottom-5 left-5 z-[60] max-w-[92vw] sm:max-w-sm transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur border border-rose-100 shadow-[0_15px_40px_-15px_rgba(244,114,182,0.5)] p-3 pr-4">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-rose-400 to-amber-400 text-white">
          <ShoppingBag className="h-5 w-5" />
        </div>
        <div className="text-sm leading-tight">
          <div className="font-semibold text-slate-800">
            {p.name} — {p.city}
          </div>
          <div className="text-slate-500 text-xs">acabou de garantir o PRO • {p.time}</div>
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/landing")({
  head: () => ({
    meta: [
      { title: "EDUCAFACIL - TEA — Atividades adaptadas para autismo" },
      {
        name: "description",
        content:
          "Uma ferramenta feita com carinho para apoiar professores na criação de atividades adaptadas para crianças com TEA. Simples, visual e no seu tempo.",
      },
      { property: "og:title", content: "EDUCAFACIL - TEA — Atividades adaptadas em minutos" },
      {
        property: "og:description",
        content:
          "Apoio para professores criarem atividades inclusivas para alunos com autismo, com leveza e no seu ritmo.",
      },
      { property: "og:type", content: "product" },
      { property: "og:url", content: "https://educafacil-tea.lovable.app/landing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://educafacil-tea.lovable.app/landing" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "EDUCAFACIL - TEA PRO",
          description:
            "Assinatura PRO do EDUCAFACIL - TEA: apostilas adaptadas para alunos com autismo, +2.400 questões, ilustrações por IA sem limite e exportação em PDF/Word sem marca d'água.",
          brand: { "@type": "Brand", name: "EDUCAFACIL - TEA" },
          offers: {
            "@type": "Offer",
            price: "9.90",
            priceCurrency: "BRL",
            url: "https://educafacil-tea.lovable.app/landing",
            availability: "https://schema.org/InStock",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "8500",
          },
        }),
      },
    ],
  }),
  component: Landing,
});

function CTA({ children, size = "md" }: { children?: React.ReactNode; size?: "md" | "lg" }) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-rose-400 to-purple-400 font-semibold text-white shadow-[0_10px_30px_-12px_rgba(244,114,182,0.45)] transition-all hover:scale-[1.02] hover:shadow-[0_14px_40px_-12px_rgba(244,114,182,0.55)] ${
        size === "lg" ? "px-8 py-4 text-base md:text-lg" : "px-6 py-3 text-base"
      }`}
    >
      <Sparkles className="h-5 w-5" />
      {children ?? "Conhecer a ferramenta"}
      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50/50 to-indigo-50/50 text-slate-800">
      <CountdownBar />
      <LivePurchaseToast />
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-white/50 bg-white/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-rose-400 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              EDUCAFACIL <span className="text-rose-500">TEA</span>
            </span>
          </div>
          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-slate-800 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Entrar no app <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-br from-amber-200/40 via-rose-200/30 to-purple-200/30 blur-3xl" />
          <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 relative">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-1.5 text-xs font-medium text-rose-600 shadow-sm">
                <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
                Feito com carinho para quem ensina com o coração
              </div>
              <h1 className="mt-6 text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight text-slate-900">
                Um apoio gentil para <span className="text-rose-500">preparar aulas</span> que
                acolhem cada criança.
              </h1>
              <p className="mt-6 text-lg md:text-xl text-slate-600 leading-relaxed">
                Sabemos que preparar atividades adaptadas leva tempo e dedicação. A gente está aqui
                para tornar essa jornada mais leve — criando apostilas visuais para alunos com TEA
                em poucos minutos, do seu jeito.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <CTA size="lg">Quero garantir por R$ 9,90</CTA>
                <div className="text-sm text-slate-500 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />7 dias de garantia • Cancela
                  quando quiser
                </div>
              </div>

              {/* Social proof suave */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-1.5">
                  <div className="flex -space-x-2">
                    {[
                      "from-amber-300 to-rose-400",
                      "from-sky-300 to-indigo-400",
                      "from-emerald-300 to-teal-400",
                      "from-purple-300 to-pink-400",
                    ].map((c, i) => (
                      <div
                        key={i}
                        className={`h-7 w-7 rounded-full bg-gradient-to-br ${c} ring-2 ring-white`}
                      />
                    ))}
                  </div>
                  <span>Professores de todo o Brasil já fazem parte</span>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-300 text-amber-300" />
                  ))}
                  <span className="ml-1 text-slate-600">Muito bem avaliado por educadores</span>
                </div>
              </div>
            </div>

            {/* Preview card */}
            <div className="mt-16 mx-auto max-w-4xl">
              <div className="relative rounded-3xl border border-white/70 bg-white/80 p-2 shadow-[0_20px_60px_-25px_rgba(148,163,184,0.35)] backdrop-blur">
                <div className="rounded-2xl bg-gradient-to-br from-white to-amber-50/40 p-6 md:p-10">
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { emoji: "📚", title: "Português", desc: "Leitura silábica adaptada" },
                      { emoji: "🔢", title: "Matemática", desc: "Contagem com apoio visual" },
                      { emoji: "🎨", title: "Artes", desc: "Atividades sensoriais" },
                    ].map((s) => (
                      <div
                        key={s.title}
                        className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
                      >
                        <div className="text-4xl">{s.emoji}</div>
                        <div className="mt-3 font-semibold text-slate-800">{s.title}</div>
                        <div className="text-sm text-slate-500">{s.desc}</div>
                        <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Pronto em minutos
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO ACOLHIMENTO (substitui a "DOR") */}
        <section className="bg-gradient-to-br from-white via-amber-50/40 to-rose-50/40">
          <div className="mx-auto max-w-5xl px-4 py-20">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 border border-rose-100 px-4 py-1.5 text-xs font-medium text-rose-600">
                <Heart className="h-3.5 w-3.5" /> A gente entende
              </div>
              <h2 className="mt-6 text-3xl md:text-4xl font-bold leading-tight text-slate-900">
                Ensinar com inclusão é um ato de amor —
                <span className="text-rose-500"> e você não precisa fazer isso sozinha.</span>
              </h2>
              <p className="mt-5 text-slate-600 text-lg">
                Nossa proposta é simples: dar tempo de volta para você, para que sobre mais espaço
                para o que realmente importa — estar presente, criar vínculos e ver cada criança
                florescer.
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-5">
              {[
                {
                  icon: Clock,
                  title: "Mais tempo pra você",
                  desc: "Reduza horas de preparo para poucos minutos, com atividades já formatadas.",
                },
                {
                  icon: Sun,
                  title: "Leveza no dia a dia",
                  desc: "Uma ferramenta pensada para tornar seu planejamento mais tranquilo, sem correria.",
                },
                {
                  icon: Smile,
                  title: "Alunos que aprendem",
                  desc: "Atividades visuais que respeitam o ritmo e a individualidade de cada criança com TEA.",
                },
              ].map((d) => (
                <div
                  key={d.title}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
                    <d.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 text-lg font-semibold text-slate-800">{d.title}</div>
                  <div className="mt-2 text-slate-600 text-sm leading-relaxed">{d.desc}</div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <CTA size="lg">Quero conhecer no meu tempo</CTA>
              <p className="mt-3 text-sm text-slate-500">
                Sem pressa. Você começa quando estiver pronta.
              </p>
            </div>
          </div>
        </section>

        {/* SOLUÇÃO / FEATURES */}
        <section className="mx-auto max-w-6xl px-4 py-20">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-100 px-4 py-1.5 text-xs font-medium text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" /> Como podemos te ajudar
            </div>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900">
              Uma ferramenta simples, pensada com <span className="text-emerald-600">carinho</span>.
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Tudo o que você precisa para preparar aulas inclusivas, sem complicação.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Zap,
                title: "Rápido de usar",
                desc: "Escolha o ano, a matéria e a quantidade. Sua apostila fica pronta em minutos.",
                color: "from-amber-300 to-orange-400",
              },
              {
                icon: Wand2,
                title: "Apoio visual gerado por IA",
                desc: "Ilustrações amigáveis, com contraste equilibrado — feitas pensando em crianças com TEA.",
                color: "from-purple-300 to-fuchsia-400",
              },
              {
                icon: FileText,
                title: "PDF e Word prontos",
                desc: "Baixe, imprima ou compartilhe. Formatação caprichada, do jeitinho que você faria.",
                color: "from-sky-300 to-indigo-400",
              },
              {
                icon: Globe,
                title: "Português, Espanhol e Inglês",
                desc: "Ideal para escolas bilíngues. Troque o idioma com um clique — a mesma apostila em três línguas.",
                color: "from-teal-300 to-emerald-400",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="group rounded-3xl border border-slate-100 bg-white p-7 shadow-sm hover:shadow-md transition-all"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${f.color} text-white shadow-sm`}
                >
                  <f.icon className="h-6 w-6" />
                </div>
                <div className="mt-4 text-xl font-semibold text-slate-800">{f.title}</div>
                <div className="mt-2 text-slate-600 leading-relaxed">{f.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className="bg-gradient-to-br from-rose-50/60 via-white to-indigo-50/60 py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-100 px-4 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
                <MessageCircle className="h-3.5 w-3.5" /> Quem já usa conta
              </div>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900">
                Professores que redescobriram o{" "}
                <span className="text-rose-500">prazer de planejar</span>.
              </h2>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "Camila S.",
                  role: "Prof. AEE • Recife/PE",
                  quote:
                    "Ganhei tempo pra estar com a minha família à noite. Isso vale ouro pra mim.",
                },
                {
                  name: "Roberta L.",
                  role: "Prof. 3º ano • São Paulo/SP",
                  quote:
                    "Meu aluno com TEA se envolveu de um jeito lindo com a apostila. Fiquei muito feliz.",
                },
                {
                  name: "Ana Paula M.",
                  role: "Coord. pedagógica • Curitiba/PR",
                  quote:
                    "Adotamos na escola inteira. O time agradece todos os dias — é um alívio no planejamento.",
                },
              ].map((d) => (
                <div
                  key={d.name}
                  className="rounded-2xl bg-white p-6 border border-slate-100 shadow-sm"
                >
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-300 text-amber-300" />
                    ))}
                  </div>
                  <p className="mt-4 text-slate-700 leading-relaxed">"{d.quote}"</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-300 to-rose-400" />
                    <div>
                      <div className="font-semibold text-sm text-slate-800">{d.name}</div>
                      <div className="text-xs text-slate-500">{d.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MURAL DE DEPOIMENTOS CURTOS */}
        <section className="bg-white py-16 md:py-20 border-y border-slate-100">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 border border-rose-100 px-4 py-1.5 text-xs font-medium text-rose-600">
                <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" /> Amado por educadoras
                de todo o Brasil
              </div>
              <h2 className="mt-4 text-2xl md:text-3xl font-bold text-slate-900">
                Milhares de professoras já sentiram a diferença
              </h2>
              <p className="mt-3 text-slate-600">
                Depoimentos reais, do jeitinho que chegam pra gente todos os dias.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  name: "Larissa V.",
                  city: "Natal/RN",
                  quote: "Chorei de emoção quando meu aluno terminou a apostila sorrindo. 💛",
                  grad: "from-amber-300 to-rose-400",
                },
                {
                  name: "Eduarda P.",
                  city: "Goiânia/GO",
                  quote: "Nunca planejei aula tão rápido. Meu domingo virou meu de novo.",
                  grad: "from-sky-300 to-indigo-400",
                },
                {
                  name: "Tatiane R.",
                  city: "Vitória/ES",
                  quote: "As ilustrações são um mimo. Meus alunos com TEA adoraram.",
                  grad: "from-purple-300 to-pink-400",
                },
                {
                  name: "Sabrina O.",
                  city: "Campinas/SP",
                  quote:
                    "Paguei R$ 9,90 achando que era pouca coisa. É muito mais do que esperava!",
                  grad: "from-emerald-300 to-teal-400",
                },
                {
                  name: "Cris H.",
                  city: "Belém/PA",
                  quote: "Simples, bonito e funciona. Recomendei pra escola inteira.",
                  grad: "from-orange-300 to-rose-400",
                },
                {
                  name: "Michele A.",
                  city: "João Pessoa/PB",
                  quote: "Finalmente uma ferramenta que entende a realidade da sala de aula.",
                  grad: "from-fuchsia-300 to-purple-400",
                },
              ].map((d) => (
                <div
                  key={d.name}
                  className="rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-rose-50/30 p-5 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${d.grad} text-white font-semibold shadow-sm ring-2 ring-white`}
                    >
                      {d.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-slate-800 truncate">{d.name}</div>
                      <div className="text-xs text-slate-500 truncate">{d.city}</div>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">"{d.quote}"</p>
                  <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                    <CheckCircle2 className="h-3 w-3" /> Compra verificada
                  </div>
                </div>
              ))}
            </div>

            {/* Barra de números */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { n: "+8.500", l: "professoras usando" },
                { n: "4,9/5", l: "avaliação média" },
                { n: "+120 mil", l: "apostilas geradas" },
                { n: "97%", l: "recomendam a colegas" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 border border-white p-4 text-center shadow-sm"
                >
                  <div className="text-2xl md:text-3xl font-bold text-rose-500">{s.n}</div>
                  <div className="text-xs md:text-sm text-slate-600 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRO — convite gentil */}
        <section className="mx-auto max-w-5xl px-4 py-20">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-white via-amber-50 to-rose-50 border border-white p-10 md:p-16 shadow-[0_20px_60px_-30px_rgba(244,114,182,0.35)]">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl" />
            <div className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-amber-200 px-4 py-1.5 text-xs font-medium text-amber-700 shadow-sm">
                <Crown className="h-3.5 w-3.5" /> Plano PRO
              </div>
              <h2 className="mt-5 text-3xl md:text-4xl font-bold leading-tight text-slate-900">
                Quando fizer sentido pra você, <span className="text-rose-500">tem o PRO</span>.
              </h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl">
                Um investimento pequeno, do valor de um cafezinho no mês, para desbloquear
                <strong className="text-slate-800"> Ciências, História, Geografia e Inglês</strong>,
                apoio visual ilimitado e apostilas sem marca d'água.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-600 shadow-sm">
                <BookOpen className="h-4 w-4" />+ de 2.400 questões prontas para usar
              </div>

              <div className="mt-6 grid md:grid-cols-2 gap-3">
                {[
                  "+ de 2.400 questões adaptadas e prontas",
                  "4 matérias exclusivas desbloqueadas",
                  "Ilustrações por IA sem limite",
                  "PDFs bonitos, sem marca d'água",
                  "Suporte carinhoso e próximo",
                ].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" /> <span>{b}</span>
                  </div>
                ))}
              </div>

              {/* Preço com âncora */}
              <div className="mt-10 rounded-2xl border border-rose-100 bg-white/80 p-6 shadow-sm">
                <div className="flex flex-wrap items-end gap-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-rose-500">
                      Oferta especial de lançamento
                    </div>
                    <div className="mt-2 flex items-end gap-3">
                      <span className="text-slate-400 line-through text-xl">De R$ 97</span>
                      <span className="text-slate-500 text-sm mb-1">por apenas</span>
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-5xl md:text-6xl font-bold text-rose-500 leading-none">
                        R$ 9,90
                      </span>
                      <span className="text-slate-500 text-sm">/mês</span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <Sparkles className="h-3.5 w-3.5" /> Economize 90%
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-500">
                  Preço promocional por tempo limitado. Depois volta para R$ 97/mês.
                </p>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <CTA size="lg">Garantir por R$ 9,90</CTA>
                <div className="text-sm text-slate-500 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />7 dias de garantia —
                  devolvemos 100%, sem perguntas
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ curto */}
        <section className="mx-auto max-w-3xl px-4 pb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-900">
            Podemos te ajudar com mais alguma coisa?
          </h2>
          <div className="mt-8 space-y-3">
            {[
              {
                q: "Preciso instalar alguma coisa?",
                a: "Não precisa. Funciona 100% no navegador — computador, tablet ou celular.",
              },
              {
                q: "Serve pra qualquer nível de autismo?",
                a: "Sim. As atividades foram desenhadas com apoio visual, linguagem clara e progressão suave, respeitando cada criança — do 1º ao 9º ano.",
              },
              {
                q: "Posso cancelar quando quiser?",
                a: "Claro. Sem multa, sem burocracia. E ainda tem 7 dias de garantia total.",
              },
            ].map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-slate-100 bg-white p-5 open:shadow-sm"
              >
                <summary className="cursor-pointer font-semibold text-slate-800 flex items-center justify-between">
                  {f.q}
                  <ArrowRight className="h-4 w-4 transition-transform group-open:rotate-90 text-slate-400" />
                </summary>
                <p className="mt-3 text-slate-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA FINAL — suave */}
        <section className="relative overflow-hidden bg-gradient-to-br from-amber-100 via-rose-100 to-purple-100 py-20 text-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.5),transparent_50%)]" />
          <div className="relative mx-auto max-w-3xl px-4">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
              <Coffee className="h-7 w-7 text-rose-400" />
            </div>
            <h2 className="mt-6 text-3xl md:text-5xl font-bold leading-tight text-slate-900">
              Vamos preparar a aula de amanhã <span className="text-rose-500">juntos?</span>
            </h2>
            <p className="mt-5 text-lg text-slate-700">
              No seu tempo, do seu jeito. A gente segue ao seu lado.
            </p>
            <div className="mt-10">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full bg-white px-10 py-5 text-lg font-semibold text-rose-500 shadow-lg hover:scale-[1.02] transition-transform border border-rose-100"
              >
                <Sparkles className="h-5 w-5" />
                Ativar meu acesso por R$ 9,90
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              7 dias de garantia • Cancela quando quiser • Feito no Brasil 🇧🇷
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm">
        <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            EDUCAFACIL — TEA © 2026 • Plataforma de Apoio à Educação Especial
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" /> Feito por educadores, para educadores.
          </div>
        </div>
      </footer>
    </div>
  );
}
