import Link from "next/link";
import MenuItem from "./MenuItem";

export default function DesktopMenu() {
    return (
        <div className="menu-desktop">
  <MenuItem delay={0.2} label="Leistungen" href="/leistungen">
  <Link className="submenu-item" href="/leistungen/boeden">Böden</Link>
      <Link className="submenu-item" href="/leistungen/fassadenarbeiten">Fassadenarbeiten</Link>
      <Link className="submenu-item" href="/leistungen/fugenlos">Fugenlos</Link>
      <Link className="submenu-item" href="/leistungen/kreativtechnik">Kreativtechnik</Link>
      <Link className="submenu-item" href="/leistungen/malerarbeiten">Malerarbeiten</Link>
      <Link className="submenu-item" href="/leistungen/schimmelentfernung">Schimmelentfernung</Link>
      <Link className="submenu-item" href="/leistungen/trockenbau">Trockenbau</Link>
      <Link className="submenu-item" href="/leistungen/waermedaemmung">Wärmedämmung</Link>
      <Link className="submenu-item" href="/leistungen/wasserschaeden">Wasserschäden</Link>
  </MenuItem>
  <MenuItem delay={0.4} label="Referenzen" href="/referenzen"/>
  <MenuItem delay={0.6} label="Farbfächer" href="/farbfaecher"/>
  <MenuItem delay={0.6} label="Über uns" href="/ueber-uns">
  <Link className="submenu-item" href="/ueber-uns/profil">Profil</Link>
  <Link className="submenu-item" href="/ueber-uns/karriere">Karriere</Link>
  </MenuItem>

  </div>
    )
}