import { useEffect, useRef, useState } from 'react'
import { SITE, wa, MSG_PADRAO } from './site.js'

// Fotos do Unsplash (licença livre), servidas já em WebP no tamanho certo. Créditos em CREDITOS.md.
const foto = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&fm=webp&fit=crop`
const srcset = (id, ws) => ws.map((w) => `${foto(id, w)} ${w}w`).join(', ')
const FOTO_HERO = '1762631383815-784c04533802'
const FOTO_FEIRA = '1566385101042-1a0aa0c1268c'
const FOTO_PRATOS = '1784902540665-f6ab6dfef921'

const TABELA = [
  { t: 'Conversa sobre a sua rotina', v: 100 },
  { t: 'Cardápio com o que você já come', v: 100 },
  { t: 'Lista de compras que cabe no bolso', v: 100 },
  { t: 'Doce no fim de semana', v: 100 },
  { t: 'Dieta da moda', v: 0 },
  { t: 'Culpa', v: 0 },
]

const PASSOS = [
  {
    n: '1',
    t: 'A primeira conversa',
    d: 'Você conta como é o seu dia: horário, trabalho, o que gosta, o que não desce de jeito nenhum.',
  },
  {
    n: '2',
    t: 'O plano montado',
    d: 'Um jeito de comer feito para a sua rotina, com comida que você encontra no mercado do bairro.',
  },
  {
    n: '3',
    t: 'O ajuste no retorno',
    d: 'Na volta, a gente vê o que funcionou e muda o que não deu certo. Plano bom é plano que você segue.',
  },
]

const PARA = [
  'Reeducação alimentar',
  'Gestação',
  'Esporte',
  'Intolerâncias',
  'Vegetarianos',
  'Crianças',
]

function useGsap(scopeRef, setup) {
  useEffect(() => {
    let ctx
    let alive = true
    ;(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (!alive) return
      gsap.registerPlugin(ScrollTrigger)
      ctx = gsap.context(() => setup(gsap, ScrollTrigger), scopeRef)
    })()
    return () => {
      alive = false
      ctx?.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

function Lupa() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
      <path d="M15 15l6 6" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  )
}

function Header() {
  return (
    <header className="topo">
      <a className="marca" href="#inicio">
        <b>clara mota</b>
        <span>nutricionista</span>
      </a>
      <a className="btn btn-tinta" href={wa(MSG_PADRAO)} target="_blank" rel="noopener">
        Agendar
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-titulo">
      <div className="hero-texto">
        <p className="alerta entra" style={{ '--i': 0 }}>
          <span className="alerta-lupa">
            <Lupa />
          </span>
          <span>
            ALTO EM
            <b>comida de verdade</b>
          </span>
        </p>
        <h1 id="hero-titulo" className="hero-titulo">
          <span className="linha"><span className="entra" style={{ '--i': 1 }}>Comer bem,</span></span>
          <span className="linha"><span className="entra" style={{ '--i': 2 }}>sem <em>dieta da moda.</em></span></span>
        </h1>
        <p className="hero-sub entra" style={{ '--i': 4 }}>
          Consulta com nutricionista para montar um jeito de comer que cabe na sua rotina, no seu bolso e no seu gosto.
        </p>
        <div className="hero-acoes entra" style={{ '--i': 5 }}>
          <a className="btn btn-beterraba btn-grande" href={wa(MSG_PADRAO)} target="_blank" rel="noopener">
            Marcar consulta no WhatsApp
          </a>
        </div>
      </div>

      <figure className="hero-foto entra" style={{ '--i': 2 }}>
        <img
          src={foto(FOTO_HERO, 900)}
          srcSet={srcset(FOTO_HERO, [480, 720, 960, 1200])}
          sizes="(min-width: 960px) 44vw, 92vw"
          width="900"
          height="1050"
          alt="Tigela com arroz, feijão, frango e legumes"
          fetchPriority="high"
        />
        <aside className="rotulo hero-rotulo" aria-label="Resumo da consulta">
          <p className="rotulo-titulo">Informação da consulta</p>
          <dl>
            <div><dt>Porção</dt><dd>1 consulta</dd></div>
            <div><dt>Duração</dt><dd>[preencher]</dd></div>
            <div><dt>Onde</dt><dd>[preencher]</dd></div>
            <div><dt>Valor</dt><dd>[preencher]</dd></div>
          </dl>
        </aside>
      </figure>
    </section>
  )
}

// O prato que se monta com a rolagem. Cada porção é uma foto recortada num formato orgânico
// (clipPath em coordenadas 0–1 do "poço" do prato) sobre um prato de cerâmica feito em CSS.
const PORCOES = [
  {
    id: 'feijao',
    nome: 'Feijão',
    texto: 'Fibra e proteína vegetal, do jeito que a sua casa faz.',
    foto: '1709229851054-a09c8f7bd7e3',
    zoom: 'fp-x=0.5&fp-y=0.5&fp-z=1.3',
    clip: 'M0.475,0.156 C0.525,0.265 0.508,0.391 0.466,0.475 C0.357,0.517 0.223,0.500 0.122,0.458 C0.063,0.332 0.088,0.181 0.181,0.105 C0.290,0.055 0.416,0.072 0.475,0.156 Z',
  },
  {
    id: 'arroz',
    nome: 'Arroz',
    texto: 'Energia para o dia. Não precisa cortar.',
    foto: '1743674452796-ad8d0cf38005',
    zoom: 'fp-x=0.5&fp-y=0.5&fp-z=1.4',
    clip: 'M0.534,0.139 C0.483,0.256 0.500,0.382 0.542,0.466 C0.643,0.500 0.777,0.508 0.878,0.458 C0.937,0.340 0.912,0.172 0.819,0.105 C0.718,0.063 0.592,0.063 0.534,0.139 Z',
  },
  {
    id: 'salada',
    nome: 'Salada',
    texto: 'Cor e volume no prato. Quanto mais variada, melhor.',
    foto: '1692606280456-b138e165b11a',
    zoom: 'fp-x=0.5&fp-y=0.5&fp-z=1.2',
    clip: 'M0.466,0.861 C0.517,0.744 0.508,0.609 0.475,0.534 C0.374,0.492 0.223,0.492 0.122,0.542 C0.063,0.668 0.097,0.828 0.181,0.895 C0.282,0.945 0.408,0.937 0.466,0.861 Z',
  },
  {
    id: 'frango',
    nome: 'Proteína',
    texto: 'Frango hoje. Amanhã pode ser ovo, peixe ou carne.',
    foto: '1668838195568-6a336797587f',
    zoom: 'fp-x=0.5&fp-y=0.5&fp-z=1.3',
    clip: 'M0.534,0.853 C0.492,0.744 0.500,0.618 0.534,0.534 C0.634,0.483 0.786,0.500 0.878,0.542 C0.937,0.676 0.903,0.836 0.811,0.895 C0.710,0.945 0.584,0.928 0.534,0.853 Z',
  },
]

// Recorte quadrado com zoom no centro do alimento (ponto focal do imgix, que serve as fotos do Unsplash).
const porcaoFoto = (p, w) =>
  `https://images.unsplash.com/photo-${p.foto}?w=${w}&h=${w}&q=70&fm=webp&fit=crop&crop=focalpoint&${p.zoom}`

// Arte própria do prato (gerada por IA): se existir src/assets/prato/<id>.webp|png, ela substitui
// a foto recortada do Unsplash. "prato-vazio" substitui o prato feito em CSS.
const ARTE = Object.fromEntries(
  Object.entries(import.meta.glob('./assets/prato/*.{webp,png}', { eager: true, import: 'default' })).map(
    ([k, v]) => [k.split('/').pop().replace(/\.(webp|png)$/, ''), v],
  ),
)

function Prato() {
  const ref = useRef(null)
  // as imagens do prato só baixam quando a seção está chegando: não disputam banda com o topo
  const [perto, setPerto] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPerto(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    // só começa a vigiar depois da primeira rolagem (ou 3 s): o topo carrega sozinho
    const comecar = () => {
      io.observe(ref.current)
      removeEventListener('scroll', comecar)
      clearTimeout(timer)
    }
    const timer = setTimeout(comecar, 3000)
    addEventListener('scroll', comecar, { once: true, passive: true })
    return () => {
      io.disconnect()
      clearTimeout(timer)
      removeEventListener('scroll', comecar)
    }
  }, [])
  useGsap(ref, (gsap) => {
    const mm = gsap.matchMedia()
    mm.add(
      { motion: '(prefers-reduced-motion: no-preference)', celular: '(max-width: 959px)' },
      (ctx) => {
        if (!ctx.conditions.motion) return
        const celular = ctx.conditions.celular
        const sec = ref.current
        sec.classList.add('animado')
        const porcoes = gsap.utils.toArray('.porcao')
        const itens = gsap.utils.toArray('.prato-item')
        // cada alimento cai de cima um pouco maior e girado, e assenta com mola
        gsap.set(porcoes, { autoAlpha: 0, scale: 1.35, y: -120, rotation: 18 })
        gsap.set(itens, { autoAlpha: celular ? 0 : 0.28, y: celular ? 12 : 0 })
        gsap.set('.prato-item .fio', { scaleX: 0 })
        gsap.set('.prato-fim', { autoAlpha: 0, y: 16 })
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '.prato-trilho', start: 'top top', end: 'bottom bottom', scrub: 0.6 },
        })
        tl.to('.prato-dica', { autoAlpha: 0, duration: 0.4 }, 0.1)
        porcoes.forEach((p, i) => {
          const t = 0.4 + i * 1
          tl.to(p, { autoAlpha: 1, duration: 0.25, ease: 'none' }, t)
          tl.to(p, { scale: 1, y: 0, rotation: 0, duration: 0.8, ease: 'back.out(1.6)' }, t)
          if (celular && i > 0) tl.to(itens[i - 1], { autoAlpha: 0, y: -8, duration: 0.2 }, t + 0.3)
          tl.to(itens[i], { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out' }, t + 0.55)
          tl.to(itens[i].querySelector('.fio'), { scaleX: 1, duration: 0.5, ease: 'power3.out' }, t + 0.55)
        })
        if (celular) tl.to(itens[itens.length - 1], { autoAlpha: 0, duration: 0.3 }, 4.3)
        tl.to('.prato-cena', { scale: 0.86, y: -36, duration: 0.6, ease: 'power3.out' }, 4.4)
        tl.to('.prato-fim', { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 4.6)
        tl.to({}, { duration: 0.4 })
        return () => sec.classList.remove('animado')
      },
    )
  })

  return (
    <section className="prato" id="prato" ref={ref} aria-labelledby="prato-titulo">
      <div className="wrap prato-intro">
        <p className="eyebrow">Um prato de cada vez</p>
        <h2 id="prato-titulo" className="titulo-secao">
          Comer bem começa <em>no seu prato.</em>
        </h2>
        <a className="pular-prato" href="#tabela">Pular a montagem</a>
      </div>
      <div className="prato-trilho">
        <div className="prato-palco">
          <p className="prato-dica" aria-hidden="true">Continue rolando para montar o prato</p>
          <div className="prato-cena">
            {ARTE['prato-vazio'] ? (
              <img className="prato-base prato-base-foto" src={perto ? ARTE["prato-vazio"] : undefined} alt="" aria-hidden="true" width="1000" height="1000" decoding="async" />
            ) : (
              <div className="prato-base" aria-hidden="true" />
            )}
            <div
              className="prato-poco"
              role="img"
              aria-label="Prato visto de cima com feijão, arroz, salada e frango"
            >
              {PORCOES.map((p) => (
                <span className={`porcao porcao-${p.id}${ARTE[p.id] ? ' porcao-arte' : ''}`} key={p.id}>
                  {ARTE[p.id] ? (
                    <img src={perto ? ARTE[p.id] : undefined} width="560" height="560" decoding="async" alt="" />
                  ) : (
                    <img
                      src={porcaoFoto(p, 480)}
                      srcSet={`${porcaoFoto(p, 360)} 360w, ${porcaoFoto(p, 480)} 480w, ${porcaoFoto(p, 720)} 720w`}
                      sizes="(min-width: 960px) 360px, 64vw"
                      width="480"
                      height="480"
                      loading="lazy"
                      alt=""
                      style={{ clipPath: `url(#clip-${p.id})` }}
                    />
                  )}
                </span>
              ))}
            </div>
            <ol className="prato-itens">
              {PORCOES.map((p, i) => (
                <li className={`prato-item item-${p.id}`} key={p.id}>
                  <span className="fio" aria-hidden="true" />
                  <span className="item-n">0{i + 1}</span>
                  <h3>{p.nome}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="prato-fim">
            <p>Prato montado. Agora é a sua vez.</p>
            <a
              className="btn btn-beterraba btn-grande"
              href={wa('Oi, Clara! Vi o prato no seu site e quero montar o meu com você.')}
              target="_blank"
              rel="noopener"
            >
              Montar o meu prato com a Clara
            </a>
          </div>
        </div>
      </div>
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
        <defs>
          {PORCOES.map((p) => (
            <clipPath id={`clip-${p.id}`} clipPathUnits="objectBoundingBox" key={p.id}>
              <path d={p.clip} />
            </clipPath>
          ))}
        </defs>
      </svg>
    </section>
  )
}

function Tabela() {
  const ref = useRef(null)
  useGsap(ref, (gsap) => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const linhas = gsap.utils.toArray('.tab-linha')
      const tl = gsap.timeline({
        scrollTrigger: { trigger: '.tabela-cartao', start: 'top 75%', end: 'bottom 55%', scrub: 0.5 },
      })
      linhas.forEach((el, i) => {
        const v = Number(el.dataset.v)
        const barra = el.querySelector('.tab-barra i')
        const num = el.querySelector('.tab-num')
        const conta = { n: 0 }
        gsap.set(barra, { scaleX: 0 })
        num.textContent = '0%'
        if (v === 0) {
          gsap.set(el, { '--risco': 0 })
          tl.to(el, { '--risco': 1, duration: 1, ease: 'power2.out' }, i * 0.6)
          return
        }
        tl.to(barra, { scaleX: v / 100, duration: 1, ease: 'power2.out' }, i * 0.6)
        tl.to(
          conta,
          {
            n: v,
            duration: 1,
            ease: 'power2.out',
            onUpdate: () => (num.textContent = Math.round(conta.n) + '%'),
          },
          i * 0.6,
        )
      })
    })
  })

  return (
    <section className="tabela" id="tabela" ref={ref} aria-labelledby="tabela-titulo">
      <div className="wrap tabela-wrap">
        <div>
          <h2 id="tabela-titulo" className="titulo-secao">
            O que vem <em>dentro</em> da consulta
          </h2>
          <p className="lead">Leia como um rótulo. Tudo que importa vem cheio. O resto fica de fora.</p>
        </div>
        <div className="rotulo tabela-cartao">
          <p className="rotulo-titulo">Tabela da consulta</p>
          <hr className="regra-grossa" />
          <div className="tab-cab" aria-hidden="true">
            <span>Quantidade por consulta</span>
            <span>%</span>
          </div>
          <ul className="tab-lista">
            {TABELA.map((l) => (
              <li className={'tab-linha' + (l.v === 0 ? ' zero' : '')} data-v={l.v} key={l.t}>
                <span className="tab-nome">{l.t}</span>
                <span className="tab-num">{l.v}%</span>
                <span className="tab-barra" aria-hidden="true">
                  <i style={{ transform: `scaleX(${l.v / 100})` }} />
                </span>
              </li>
            ))}
          </ul>
          <hr className="regra-media" />
          <p className="rotulo-nota">* Valores de brincadeira. É só o jeito da consulta, não é tabela de verdade.</p>
        </div>
      </div>
    </section>
  )
}

function Contem() {
  return (
    <section className="contem" aria-labelledby="contem-titulo">
      <div className="wrap">
        <h2 id="contem-titulo" className="sr">Contém e não contém</h2>
        <p className="contem-linha">
          <b>Contém:</b> feijão, café da manhã de verdade, comida de mãe, marmita que dá para levar.
        </p>
        <p className="contem-linha nao">
          <b>Não contém:</b> pó milagroso, cardápio copiado da internet, terrorismo com o pão francês.
        </p>
      </div>
    </section>
  )
}

function Feira() {
  return (
    <figure className="feira">
      <img
        src={foto(FOTO_FEIRA, 1400)}
        srcSet={srcset(FOTO_FEIRA, [600, 1000, 1400, 2000])}
        sizes="100vw"
        width="1400"
        height="700"
        loading="lazy"
        alt="Legumes e verduras frescos lado a lado, vistos de cima"
      />
      <figcaption>Comida que você encontra no mercado do bairro.</figcaption>
    </figure>
  )
}

function Preparo() {
  const ref = useRef(null)
  useGsap(ref, (gsap) => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray('.passo')
      cards.forEach((c, i) => {
        const prox = cards[i + 1]
        if (!prox) return
        gsap.to(c, {
          scale: 0.92,
          ease: 'none',
          scrollTrigger: { trigger: prox, start: 'top 85%', end: 'top 20%', scrub: true },
        })
      })
    })
  })

  return (
    <section className="preparo" ref={ref} aria-labelledby="preparo-titulo">
      <div className="wrap">
        <div className="preparo-topo">
          <h2 id="preparo-titulo" className="titulo-secao">
            Modo de <em>preparo</em>
          </h2>
          <img
            className="preparo-foto"
            src={foto(FOTO_PRATOS, 800)}
            srcSet={srcset(FOTO_PRATOS, [480, 800, 1100])}
            sizes="(min-width: 960px) 40vw, 92vw"
            width="800"
            height="600"
            loading="lazy"
            alt="Pratos coloridos com legumes e temperos sobre a mesa"
          />
        </div>
        <ol className="passos">
          {PASSOS.map((p, i) => (
            <li className="passo" key={p.n} style={{ '--i': i }}>
              <span className="passo-n">{p.n}</span>
              <div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ParaQuem() {
  return (
    <section className="para" aria-labelledby="para-titulo">
      <div className="wrap">
        <h2 id="para-titulo" className="titulo-secao">Indicado <em>para</em></h2>
        <ul className="selos">
          {PARA.map((p) => (
            <li key={p}>
              <a
                href={wa(`Oi, Clara! Quero marcar uma consulta. Meu foco é: ${p.toLowerCase()}.`)}
                target="_blank"
                rel="noopener"
              >
                {p}
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="lead">Toque no seu foco e a mensagem já sai pronta.</p>
      </div>
    </section>
  )
}

function Sobre() {
  return (
    <section className="sobre" aria-labelledby="sobre-titulo">
      <div className="wrap sobre-wrap">
        <div className="sobre-foto" role="img" aria-label="Foto da Clara (entra a foto real)">
          <span>foto da nutricionista [preencher]</span>
        </div>
        <div>
          <h2 id="sobre-titulo" className="titulo-secao">Quem é a <em>Clara</em></h2>
          <p className="sobre-crn">{SITE.crn}</p>
          <p>[preencher: formação, há quanto tempo atende e o que mais gosta de fazer na consulta, em 2 ou 3 frases.]</p>
        </div>
      </div>
    </section>
  )
}

function Final() {
  return (
    <section className="final" aria-labelledby="final-titulo">
      <div className="wrap">
        <p className="final-porcao">Porção recomendada</p>
        <h2 id="final-titulo" className="final-titulo">1 conversa.</h2>
        <a className="btn btn-beterraba btn-grande" href={wa(MSG_PADRAO)} target="_blank" rel="noopener">
          Marcar consulta no WhatsApp
        </a>
        <div className="onde">
          <div>
            <h3>Onde atendo</h3>
            <p>{SITE.endereco}</p>
            <p>{SITE.horario}</p>
          </div>
          <div className="mapa" role="img" aria-label="Mapa do consultório (entra com o endereço)">
            <span>Mapa do Google entra aqui com o endereço [preencher]</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Rodape() {
  return (
    <footer className="rodape">
      <div className="wrap">
        <p>
          <b>{SITE.nomeCompleto}</b> · {SITE.crn}
        </p>
        <p>Site conceito · nutricionista fictícia.</p>
        <p>
          site por <a href="https://somospiq.com" target="_blank" rel="noopener">piq.</a>
        </p>
      </div>
    </footer>
  )
}

function BarraWhats() {
  return (
    <a className="barra-zap" href={wa(MSG_PADRAO)} target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
        <path
          fill="currentColor"
          d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"
        />
      </svg>
      Agendar no WhatsApp
    </a>
  )
}

export default function App() {
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Prato />
        <Tabela />
        <Contem />
        <Feira />
        <Preparo />
        <ParaQuem />
        <Sobre />
        <Final />
      </main>
      <Rodape />
      <BarraWhats />
    </>
  )
}
