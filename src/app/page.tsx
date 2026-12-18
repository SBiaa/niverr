import Link from "next/link";
import { getUser } from "@/lib/auth";
import { track } from "@/lib/track";
import PhoneInvite from "@/components/landing/PhoneInvite";

const STEPS = [
  {
    n: "1",
    title: "Monte o convite",
    text: "Escolha o tema, troque as cores, coloque a foto do aniversariante, o local e o horário. A prévia aparece ao lado enquanto você digita.",
  },
  {
    n: "2",
    title: "Envie pelo WhatsApp",
    text: "Cada convidado ganha um link só dele. Um toque abre o WhatsApp com a mensagem pronta, do jeito que você escreveu.",
  },
  {
    n: "3",
    title: "Veja quem vem",
    text: "Quem abriu, quem confirmou e quantas pessoas no total, sem ficar caçando resposta no grupo da família.",
  },
];

const THEMES = [
  { id: "padrao", label: "Clássico", text: "Foto de fundo e a cor que você quiser.", name: "Lara", age: 5, color: "#ec4899" },
  { id: "floresta", label: "Floresta encantada", text: "Entardecer, árvores em camadas e vaga-lumes.", name: "Theo", age: 4, color: "#f9a8d4" },
  { id: "mar", label: "Recife de coral", text: "Água, raios de sol, peixes e corais.", name: "Nina", age: 6, color: "#fde047" },
  { id: "fazenda", label: "Fazendinha", text: "Celeiro vermelho, colinas e cerca.", name: "Davi", age: 3, color: "#fde047" },
];

const GUEST_FEATURES = [
  ["💌", "Convite com o nome", "“Olá, Maria! Você vem?” Cada link é de um convidado só."],
  ["✅", "Confirma em um toque", "Sem baixar app, sem cadastro e sem código por SMS."],
  ["📍", "Como chegar", "Abre o Google Maps, o Waze ou o Apple Maps direto no celular."],
  ["⏳", "Contagem regressiva", "Dias, horas e minutos até a festa, pra criançada ficar ansiosa."],
  ["📸", "Galeria de fotos", "Em grade, polaroid, mosaico ou carrossel, com legenda se quiser."],
  ["🎁", "Lista de presentes", "O convidado escolhe um item e ninguém dá o mesmo presente."],
];

const GUESTS = [
  { name: "Maria Souza", status: "yes", extra: "+2 pessoas" },
  { name: "Tio Carlos", status: "yes", extra: "+3 pessoas" },
  { name: "Família Lima", status: "opened", extra: "abriu ontem" },
  { name: "Júlia (escola)", status: "no", extra: "não vai poder" },
  { name: "Vó Cida", status: "pending", extra: "enviado hoje" },
];

const STATUS: Record<string, [string, string]> = {
  yes: ["Vai", "bg-emerald-100 text-emerald-700"],
  no: ["Não vai", "bg-rose-100 text-rose-700"],
  opened: ["Abriu", "bg-sky-100 text-sky-700"],
  pending: ["Enviado", "bg-zinc-100 text-zinc-600"],
};

const FAQ = [
  [
    "O convidado precisa baixar algum aplicativo?",
    "Não. O convite abre no navegador do celular, direto do link do WhatsApp. Ele só aperta “Sim, eu vou!” e pronto.",
  ],
  [
    "E se eu não tiver o telefone de todo mundo?",
    "Cada festa tem também um link geral, pra mandar no grupo. Quem abre por ele digita o próprio nome e entra na sua lista.",
  ],
  [
    "Dá pra mudar o texto da mensagem do WhatsApp?",
    "Dá. Você escreve a mensagem do seu jeito e usa {nome}, {aniversariante} e {link} pra cada convidado receber o texto certinho.",
  ],
  [
    "Alguém encaminhou o link. E agora?",
    "Você gera um link novo pra aquele convidado quando quiser. O antigo para de funcionar na hora.",
  ],
  [
    "Consigo ter a lista de confirmados numa planilha?",
    "Sim. O painel exporta a lista em CSV, que abre no Excel e no Google Planilhas, com quem vai e quantas pessoas.",
  ],
  ["Quanto custa?", "Criar a conta e montar o convite é grátis."],
];

export default async function Home() {
  const user = await getUser();
  await track({ path: "/", kind: "page", userId: user?.id });
  const cta = user ? "/painel" : "/cadastro";
  const ctaLabel = user ? "Ir para o meu painel" : "Criar meu convite grátis";

  return (
    <main className="overflow-x-clip">
      {/* ───────────── topo ───────────── */}
      <header className="sticky top-0 z-30 border-b border-pink-100/60 bg-[#fff7fb]/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="font-fun text-2xl font-bold text-pink-600">niverr 🎂</Link>
          <div className="hidden items-center gap-7 text-sm font-semibold text-zinc-600 md:flex">
            <a href="#como-funciona" className="hover:text-pink-600">Como funciona</a>
            <a href="#temas" className="hover:text-pink-600">Temas</a>
            <a href="#painel" className="hover:text-pink-600">Painel</a>
            <a href="#duvidas" className="hover:text-pink-600">Dúvidas</a>
          </div>
          <div className="flex items-center gap-2">
            {!user && <Link href="/entrar" className="btn px-3 text-sm text-zinc-700 hover:text-pink-600">Entrar</Link>}
            <Link href={cta} className="btn-primary px-4 py-2 text-sm">{user ? "Meu painel" : "Criar convite"}</Link>
          </div>
        </nav>
      </header>

      {/* ───────────── hero ───────────── */}
      <section className="bg-confetti relative">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-12 lg:grid-cols-[1.1fr_.9fr] lg:pt-20">
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-3 py-1 text-sm font-semibold text-pink-700">
              🎈 Convite digital de aniversário
            </p>
            <h1 className="font-fun mt-5 text-balance text-4xl font-bold leading-[1.05] text-zinc-900 sm:text-6xl">
              O convite chega no WhatsApp. <span className="text-pink-600">A confirmação chega pra você.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-zinc-600 lg:mx-0">
              Monte um convite lindo em minutos, envie um link com o nome de cada convidado e acompanhe quem vem à
              festa, tudo num lugar só.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href={cta} className="btn-primary px-7 py-3.5 text-lg shadow-lg shadow-pink-500/25">{ctaLabel}</Link>
              <a href="#como-funciona" className="btn-ghost px-7 py-3.5 text-lg">Ver como funciona</a>
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-zinc-600 lg:justify-start">
              <li>✓ Sem app pro convidado</li>
              <li>✓ Sem cadastro nem SMS</li>
              <li>✓ Pronto em minutos</li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[300px]">
            <PhoneInvite design="floresta" name="Theo" age={4} guest="Maria" color="#f9a8d4" idPrefix="hero" className="rotate-[2deg]" />
            {/* balão do WhatsApp */}
            <div className="absolute -left-6 top-48 w-48 rotate-[-4deg] rounded-2xl rounded-tl-sm bg-[#dcf8c6] p-3 text-xs text-zinc-800 shadow-xl sm:-left-24">
              Oi Maria! O Theo vai fazer 4 aninhos 🎉 Confirma aqui:{" "}
              <span className="font-semibold text-sky-700 underline">link do convite</span>
              <span className="mt-1 block text-right text-[0.6rem] text-zinc-500">14:02 ✓✓</span>
            </div>
            {/* aviso de confirmação */}
            <div className="absolute -right-4 bottom-24 flex items-center gap-2 rounded-2xl bg-white p-3 shadow-xl sm:-right-16">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-100 text-base">✅</span>
              <div className="text-xs leading-tight">
                <p className="font-bold text-zinc-900">Maria confirmou</p>
                <p className="text-zinc-500">vai com mais 2 pessoas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── como funciona ───────────── */}
      <section id="como-funciona" className="scroll-mt-20 bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle kicker="Como funciona" title="Três passos e a festa está organizada" />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="relative rounded-3xl border border-zinc-100 bg-[#fff7fb] p-6">
                <span className="font-fun grid h-11 w-11 place-items-center rounded-2xl bg-pink-600 text-xl font-bold text-white">
                  {s.n}
                </span>
                <h3 className="mt-4 text-xl font-bold text-zinc-900">{s.title}</h3>
                <p className="mt-2 text-zinc-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── temas ───────────── */}
      <section id="temas" className="scroll-mt-20 bg-zinc-950 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            dark
            kicker="Temas"
            title="Um convite com a cara da festa"
            text="Cenários desenhados à mão, com todas as cores editáveis. Troque o céu, a água ou o celeiro até ficar do jeitinho que você imaginou."
          />
          <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {THEMES.map((t) => (
              <figure key={t.id} className="mx-auto w-full max-w-[230px]">
                <PhoneInvite design={t.id} name={t.name} age={t.age} guest="Ana" color={t.color} idPrefix={`tema-${t.id}`} />
                <figcaption className="mt-4 text-center">
                  <p className="font-bold">{t.label}</p>
                  <p className="text-sm text-zinc-400">{t.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── o que o convidado vê ───────────── */}
      <section className="bg-confetti py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            kicker="Para o convidado"
            title="Tudo o que ele precisa, num link só"
            text="Nada de PDF que ninguém acha depois, nem endereço perdido no meio da conversa."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GUEST_FEATURES.map(([e, t, d]) => (
              <div key={t} className="card">
                <p className="text-3xl">{e}</p>
                <h3 className="mt-3 text-lg font-bold text-zinc-900">{t}</h3>
                <p className="mt-1 text-zinc-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── painel ───────────── */}
      <section id="painel" className="scroll-mt-20 bg-white py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
          <div>
            <SectionTitle
              left
              kicker="Para quem organiza"
              title="Chega de contar confirmação no dedo"
              text="O painel mostra em tempo real quem recebeu, quem abriu e quem confirmou. Você sabe quantos salgados encomendar sem mandar mensagem pra ninguém."
            />
            <ul className="mt-8 space-y-3 text-zinc-700">
              {[
                "Envio pelo WhatsApp com a mensagem que você escreveu",
                "Link geral da festa para mandar no grupo",
                "Gerar um link novo se alguém encaminhar o convite",
                "Exportar a lista de confirmados para planilha",
              ].map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pink-100 text-xs font-bold text-pink-700">✓</span>
                  {i}
                </li>
              ))}
            </ul>
          </div>

          {/* mock do painel */}
          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-4 shadow-xl sm:p-6" aria-label="Exemplo do painel do organizador">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Festa</p>
                <p className="font-fun text-xl font-bold text-zinc-900">Theo · 4 aninhos</p>
              </div>
              <span className="rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white">+ Convidado</span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["32", "enviados"],
                ["28", "abriram"],
                ["21", "vão"],
                ["54", "pessoas"],
              ].map(([v, l], i) => (
                <div key={l} className="rounded-2xl bg-white p-3 shadow-sm">
                  <p className={`text-2xl font-bold tabular-nums ${i === 3 ? "text-pink-600" : "text-zinc-900"}`}>{v}</p>
                  <p className="text-xs text-zinc-500">{l}</p>
                </div>
              ))}
            </div>
            <ul className="mt-4 divide-y divide-zinc-100 overflow-hidden rounded-2xl bg-white shadow-sm">
              {GUESTS.map((g) => {
                const [label, cls] = STATUS[g.status];
                return (
                  <li key={g.name} className="flex items-center justify-between gap-3 px-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-zinc-900">{g.name}</p>
                      <p className="text-xs text-zinc-500">{g.extra}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${cls}`}>{label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── dúvidas ───────────── */}
      <section id="duvidas" className="scroll-mt-20 bg-[#fff7fb] py-20">
        <div className="mx-auto max-w-3xl px-4">
          <SectionTitle kicker="Dúvidas" title="Perguntas frequentes" />
          <div className="mt-10 space-y-3">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-zinc-900">
                  {q}
                  <span className="text-xl text-pink-600 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-zinc-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── chamada final ───────────── */}
      <section className="px-4 py-20">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-pink-600 px-6 py-16 text-center text-white shadow-2xl shadow-pink-500/30">
          <div className="bg-confetti pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
          <div className="relative">
            <p className="text-5xl">🎂</p>
            <h2 className="font-fun mt-4 text-balance text-3xl font-bold sm:text-5xl">O próximo aniversário já tem convite</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-pink-100">
              Crie sua conta, monte o convite e mande pro primeiro convidado ainda hoje.
            </p>
            <Link href={cta} className="btn mt-8 bg-white px-8 py-3.5 text-lg text-pink-700 shadow-lg hover:bg-pink-50">
              {ctaLabel}
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-zinc-500 sm:flex-row">
          <span className="font-fun text-lg font-bold text-pink-600">niverr 🎂</span>
          <div className="flex gap-5">
            <Link href="/entrar" className="hover:text-pink-600">Entrar</Link>
            <Link href="/cadastro" className="hover:text-pink-600">Criar conta</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function SectionTitle({
  kicker,
  title,
  text,
  dark,
  left,
}: {
  kicker: string;
  title: string;
  text?: string;
  dark?: boolean;
  left?: boolean;
}) {
  return (
    <div className={left ? "" : "mx-auto max-w-2xl text-center"}>
      <p className={`text-sm font-bold uppercase tracking-widest ${dark ? "text-pink-400" : "text-pink-600"}`}>{kicker}</p>
      <h2 className={`font-fun mt-3 text-balance text-3xl font-bold sm:text-4xl ${dark ? "text-white" : "text-zinc-900"}`}>{title}</h2>
      {text && <p className={`mt-4 text-pretty text-lg ${dark ? "text-zinc-400" : "text-zinc-600"}`}>{text}</p>}
    </div>
  );
}
