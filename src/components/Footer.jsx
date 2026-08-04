import logoHS from '../assets/logo-hs.png'
import logoAdemicon from '../assets/logo-ademicon.png'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-signature">
          <img src={logoHS} alt="HassSolutions" />
          <span className="foot-signature-divider" />
          <img src={logoAdemicon} alt="Ademicon" />
        </div>
        <div className="foot-row">
          <div className="foot-brand">
            Hass<span>Solutions</span>
          </div>
          <div>© {new Date().getFullYear()} Arthur Hass — Consórcios &amp; Planejamento Patrimonial.</div>
        </div>
      </div>
    </footer>
  )
}
