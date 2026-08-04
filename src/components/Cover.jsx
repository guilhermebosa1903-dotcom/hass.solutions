import coverImg from '../assets/arthur-cover.jpg'
import { WhatsIcon, ArrowIcon } from './Icons'

export default function Cover({ waLink }) {
  return (
    <section className="cover">
      <div className="cover-scrim" />

      <div className="cover-shell">
        <div className="cover-text">
          <div className="brandmark">
            <span className="dot" />
            HassSolutions
          </div>

          <div>
            <div className="cover-kicker">Consórcios &amp; Planejamento Patrimonial</div>
            <h1>
              Cada conquista <em>começa</em><br />com uma boa estratégia.
            </h1>
            <p className="cover-sub">
              Arthur ajuda pessoas e empresas a transformar objetivos em patrimônio real —
              com clareza, transparência e um plano feito sob medida para você.
            </p>
          </div>

          <div className="cover-actions">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              <WhatsIcon />
              Falar com o Arthur
            </a>
            <a href="#consorcio" className="btn btn-outline">
              Entender o consórcio
              <ArrowIcon />
            </a>
          </div>
        </div>

        <div className="cover-photo">
          <img
            src={coverImg}
            alt="Arthur, consultor de consórcios da HassSolutions, em ambiente corporativo"
          />
        </div>
      </div>
    </section>
  )
}
