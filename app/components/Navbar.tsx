"use client"
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sidebar } from 'primereact/sidebar';
import { Button } from "primereact/button";
import Navlink from "./Navlink";
import MenuItem from "./MenuItem";
import { Accordion, AccordionTab } from 'primereact/accordion';

interface NavbarProps {
light?: boolean;
}

export default function Navbar( props: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const [visible, setVisible] = useState(false);
    const [showLeistungen, setShowLeistungen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
    return (
        <motion.nav
      initial={{ backgroundColor: "rgba(0,0,0,0)" }}
      transition={{ duration: 0.1 }}
      className={`navbar-wrapper ${
        scrolled ? "navbar-moving" : ""
      }`}
    >
      <Sidebar position="right" visible={visible} onHide={() => setVisible(false)}>
        <motion.nav className="sidebar-menu" initial={{ opacity: 0, y: 15, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.45 }}>
          <div 
  className="nav-item-with-sub"
  onMouseEnter={() => setShowLeistungen(true)}
  onMouseLeave={() => setShowLeistungen(false)}
>
  <div className="menu-desktop">
  <MenuItem delay={0.2} label="Leistungen" href="/leistungen">
  <Link className="submenu-item" href="/leistungen/boeden">Böden</Link>
      <Link className="submenu-item" href="/leistungen/fassadenarbeiten">Fassadenarbeiten</Link>
      <Link className="submenu-item" href="/leistungen/fugenlos">Fugenlos</Link>
      <Link className="submenu-item" href="/leistungen/fotografie">Kreativtechnik</Link>
      <Link className="submenu-item" href="/leistungen/malerarbeiten">Malerarbeiten</Link>
      <Link className="submenu-item" href="/leistungen/Schimmelentfernung">Schimmelentfernung</Link>
      <Link className="submenu-item" href="/leistungen/trockenbau">Trockenbau</Link>
      <Link className="submenu-item" href="/leistungen/wasserschaeden">Wärmedämmung</Link>
  </MenuItem>
  <MenuItem delay={0.4} label="Referenzen" href="/referenzen"/>
  <MenuItem delay={0.6} label="Farbfächer" href="/farbfaecher"/>
  <MenuItem delay={0.6} label="Über uns" href="/ueber-uns">
  <Link className="submenu-item" href="/ueber-uns/profil">Profil</Link>
  <Link className="submenu-item" href="/ueber-uns/team">Team</Link>
  <Link className="submenu-item" href="/ueber-uns/karriere">Karriere</Link>
  </MenuItem>
  </div>
  <div className="menu-mobile">
  <Accordion>
<AccordionTab header="Leistungen">
   <Link className="submenu-item" href="/leistungen/boeden">Böden</Link>
      <Link className="submenu-item" href="/leistungen/fassadenarbeiten">Fassadenarbeiten</Link>
      <Link className="submenu-item" href="/leistungen/fugenlos">Fugenlos</Link>
      <Link className="submenu-item" href="/leistungen/fotografie">Kreativtechnik</Link>
      <Link className="submenu-item" href="/leistungen/malerarbeiten">Malerarbeiten</Link>
      <Link className="submenu-item" href="/leistungen/Schimmelentfernung">Schimmelentfernung</Link>
      <Link className="submenu-item" href="/leistungen/trockenbau">Trockenbau</Link>
      <Link className="submenu-item" href="/leistungen/wasserschaeden">Wärmedämmung</Link>
</AccordionTab>
<Link className="p-accordion-header-text" href="/farbfächer">Farbfächer</Link>
<AccordionTab header="Über Uns">
   <Link className="submenu-item" href="/ueber-uns/profil">Profil</Link>
      <Link className="submenu-item" href="/ueber-uns/team">Team</Link>
      <Link className="submenu-item" href="/ueber-uns/karriere">Karriere</Link>
</AccordionTab>
  </Accordion>
  </div>
</div>
<Link className={ props.light ? "logo-mobile-light" : "logo-mobile"} href="/"> <Image id="logo-translucent" src={ props.light ? "/logo-weiss.webp" : "/logo-weiss.webp"} width={80} height={80} alt="Logo" /></Link>
        </motion.nav>
      </Sidebar>
      <div className="navbar-inner">
            <Link href="/"> <Image id="logo" src={ props.light ? "/logo-weiss.webp" : "/logo-transparent.png"} width={80} height={80} alt="Logo" /></Link>
            <div className={ props.light ? "line-light" : "line"}></div>
            <div className="menu-wrapper">
              {/*<span id="menu-context">Menü</span>*/}
              <Button className="button-transparent" aria-label="Button zum Öffnen des Menüs" onClick={() => setVisible(true)}><img className="menu-icon" alt="Menü Icon" src="/menu-icon.svg"/></Button></div>
            </div>
        </motion.nav>
    )
}