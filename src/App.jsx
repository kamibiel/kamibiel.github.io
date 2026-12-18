import { classes, fases, quests, emAndamento, itens, mods, inventario, contato } from './data.js'

const nav = [
  ['classes', 'Classes'],
  ['fases', 'Fases'],
  ['quests', 'Quests'],
  ['mods', 'Mods'],
  ['inventario', 'Inventário'],
  ['contato', 'Contato'],
]

function Secao({ id, num, titulo, intro, children }) {
  return (
    <section id={id} className="secao" aria-labelledby={`${id}-titulo`}>
      <div className="wrap">
        <p className="label">// {num}</p>
        <h2 id={`${id}-titulo`} className="titulo">{titulo}</h2>
        {intro && <p className="intro">{intro}</p>}
        {children}
      </div>
    </section>
  )
}

function Stack({ itens }) {
  return (
    <ul className="stack" aria-label="Tecnologias">
      {itens.map((s) => <li key={s}>{s}</li>)}
    </ul>
  )
}

function Card({ item, status }) {
  return (
    <article className={item.largo ? 'card card-largo' : 'card'}>
      <header className="card-topo">
        <h3>{item.nome}</h3>
        <div className="tags">
          {status && <span className="tag tag-laranja">{status}</span>}
          {item.tag && <span className="tag">{item.tag}</span>}
          {item.destaque && <span className="tag tag-laranja">{item.destaque}</span>}
        </div>
      </header>
      <p>{item.texto}</p>
      {item.modulos && (
        <ul className="modulos">
          {item.modulos.map((m) => <li key={m}>{m}</li>)}
        </ul>
      )}
      {item.stack && <Stack itens={item.stack} />}
      {item.link && (
        <a className="link-card" href={item.link} target="_blank" rel="noreferrer">
          {item.linkTexto ?? item.link.replace(/^https:\/\/(www\.)?/, '')} <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  )
}

function Gotas() {
  const alturas = [56, 104, 40, 80, 136, 48, 72, 32]
  return (
    <div className="arte" aria-hidden="true">
      <div className="bloco bloco-muro" />
      <div className="bloco bloco-laranja" />
      <div className="bloco bloco-roxo">
        <div className="gotas">
          {alturas.map((h, i) => <span key={i} style={{ height: h }} />)}
        </div>
      </div>
      <div className="bloco bloco-tinta" />
    </div>
  )
}

export default function App() {
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>

      <header className="topo">
        <div className="wrap topo-linha">
          <a href="#inicio" className="marca" aria-label="Kamibiel, início">
            <img src={`${import.meta.env.BASE_URL}img/logo.svg`} alt="" width="213" height="38" />
          </a>
          <nav aria-label="Seções">
            <ul>
              {nav.map(([id, nome]) => <li key={id}><a href={`#${id}`}>{nome}</a></li>)}
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section id="inicio" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-texto">
              <p className="label">// Gabriel Bonifácio · estúdio de desenvolvimento</p>
              <h1>
                Código com <span className="destaque">alma de rua</span>.
              </h1>
              <p className="hero-sub">
                Sistemas web, APIs, apps, mods e IA para pequenos negócios, startups e a comunidade gamer.
                Do código à hospedagem, com deploy automatizado e suporte depois que a partida termina.
              </p>
              <div className="acoes">
                <a className="botao botao-primario" href={`mailto:${contato.email}?subject=Or%C3%A7amento%20Kamibiel`}>
                  Bora começar a partida
                </a>
                <a className="botao botao-secundario" href="#quests">Ver quests completas</a>
              </div>
            </div>
            <Gotas />
          </div>
        </section>

        <Secao
          id="classes"
          num="01"
          titulo="Escolha sua classe"
          intro="Cada projeto pede uma build diferente. Estas são as classes que eu jogo:"
        >
          <ul className="grade-classes">
            {classes.map((c, i) => (
              <li key={c.nome} className="classe">
                <span className="classe-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{c.nome}</h3>
                <p>{c.texto}</p>
              </li>
            ))}
          </ul>
        </Secao>

        <Secao id="fases" num="02" titulo="Fases da partida">
          <ol className="fases">
            {fases.map((f, i) => (
              <li key={f.nome} className="fase">
                <span className="fase-num">Fase {i + 1}</span>
                <h3>{f.nome}</h3>
                <p>{f.texto}</p>
              </li>
            ))}
          </ol>
        </Secao>

        <Secao id="quests" num="03" titulo="Quests completas" intro="Sistemas em produção, usados por gente de verdade.">
          {quests.map((g) => (
            <div key={g.grupo} className="grupo">
              <h3 className="grupo-titulo">{g.grupo}</h3>
              <div className="grade-cards">
                {g.itens.map((item) => <Card key={item.nome} item={item} />)}
              </div>
            </div>
          ))}
          <div className="grupo">
            <h3 className="grupo-titulo">Quests em andamento</h3>
            <div className="grade-cards">
              {emAndamento.map((item) => <Card key={item.nome} item={item} status="em desenvolvimento" />)}
            </div>
          </div>
          <div className="grupo">
            <h3 className="grupo-titulo">Itens open source</h3>
            <div className="grade-cards">
              {itens.map((item) => <Card key={item.nome} item={item} />)}
            </div>
          </div>
        </Secao>

        <Secao
          id="mods"
          num="04"
          titulo="Mods · Grounded 2"
          intro="Feitos por engenharia reversa do jogo (Unreal Engine) em Lua com UE4SS, publicados no Nexus Mods e usados por outros jogadores."
        >
          <ul className="grade-mods">
            {mods.map((m) => (
              <li key={m.nome} className="mod">
                <h3>
                  {m.nome} {m.tag && <span className="tag">{m.tag}</span>}
                </h3>
                <p>{m.texto}</p>
                <p className="mod-links">
                  <a href={m.github} target="_blank" rel="noreferrer">GitHub</a>
                  {m.nexus && <a href={m.nexus} target="_blank" rel="noreferrer">Nexus Mods</a>}
                </p>
              </li>
            ))}
          </ul>
        </Secao>

        <Secao id="inventario" num="05" titulo="Inventário">
          <div className="grade-inventario">
            {inventario.map((g) => (
              <div key={g.grupo}>
                <p className="label">{g.grupo}</p>
                <Stack itens={g.itens} />
              </div>
            ))}
          </div>
          <div className="sobre">
            <p className="label">// Player 1</p>
            <p>
              Eu sou o Gabriel Bonifácio, o Kamibiel. Dev full-stack com o back-end como casa, hoje trabalho
              na Total Control Technology no Total On e, pela Kamibiel, faço sistemas, apps e mods para quem
              precisa tirar uma ideia do lobby. O nome veio dos jogos, das lives e dos vídeos, e a vontade de
              resolver o problema difícil veio junto.
            </p>
          </div>
        </Secao>

        <section id="contato" className="contato" aria-labelledby="contato-titulo">
          <div className="wrap">
            <p className="label">// 06</p>
            <h2 id="contato-titulo" className="titulo">Bora começar a partida?</h2>
            <p className="intro">
              Me conta o que você precisa. Respondo com uma proposta e um prazo realistas: sem enrolação, sem letra miúda.
            </p>
            <div className="acoes">
              <a className="botao botao-primario" href={`mailto:${contato.email}?subject=Or%C3%A7amento%20Kamibiel`}>
                {contato.email}
              </a>
              <a className="botao botao-secundario" href={contato.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            <ul className="redes">
              <li><a href={contato.github} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href={contato.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href={contato.x} target="_blank" rel="noreferrer">X</a></li>
              <li><span>Discord: {contato.discord}</span></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="wrap rodape-linha">
          <img src={`${import.meta.env.BASE_URL}img/simbolo.svg`} alt="" width="32" height="32" />
          <p>“Você só falha quando para de tentar.”</p>
          <p className="label">© {new Date().getFullYear()} Kamibiel</p>
        </div>
      </footer>
    </>
  )
}
