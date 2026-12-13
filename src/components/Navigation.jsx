import { NavLink, Link } from 'react-router-dom'
import { links } from '../shared/portfolioContent'

const nav = [['Work', '/portfolio'], ['Experience', '/experience'], ['Research', '/research'], ['About', '/about'], ['Contact', '/contact']]
export default function Navigation() {
  return <header className="site-header"><nav className="nav shell" aria-label="Primary navigation"><Link className="brand" to="/">TP<span>.</span></Link><div className="desktop-nav">{nav.map(([label, href]) => <NavLink key={href} to={href}>{label}</NavLink>)}</div><a className="nav-resume" href={links.resume} download>Download resume ↗</a><details className="mobile-nav"><summary>Menu</summary><div>{nav.map(([label, href]) => <NavLink key={href} to={href} onClick={e => e.currentTarget.closest('details').removeAttribute('open')}>{label}</NavLink>)}<a href={links.resume} download>Download resume ↗</a></div></details></nav></header>
}
