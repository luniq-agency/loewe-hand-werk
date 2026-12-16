"use client"
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useForceDarkNav } from "@/lib/navTheme";
import { Sidebar } from 'primereact/sidebar';
import { Button } from "primereact/button";
import Navlink from "./Navlink";
import MenuItem from "./MenuItem";
import { Accordion, AccordionTab } from 'primereact/accordion';

interface NavbarProps {
  light?: boolean;
}

export default function Navbar(props: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [showLeistungen, setShowLeistungen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll); // Re-evaluieren beim Resize

    onScroll(); // initialer Check

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Seiten ohne dunkles Hero-Bild: Navbar bleibt dort immer dunkel (schwarzes Logo, schwarze Linie)
  const DARK_NAV_PATHS = ["/", "/kontakt", "/impressum", "/datenschutz", "/agb"];
  const pathname = usePathname();
  // Hell (weiß) nur oben auf Seiten mit dunklem Hero – nach dem Scrollen liegt die Navbar auf hellem Hintergrund
  // Seiten ohne festen Pfad (z.B. 404) erzwingen die dunkle Navbar über <DarkNav />
  const forceDark = useForceDarkNav();
  const light = props.light ?? (!scrolled && !forceDark && !DARK_NAV_PATHS.includes(pathname));

  // Heller, leicht transparenter Hintergrund der fixierten Navbar beim Scrollen (Desktop und mobil)
  const scrolledBackground = "rgba(244,241,235,0.85)";

  type MenuEntry = {
    accordion?: boolean;
    label: string;
    link?: string;
    items?: { label: string; link: string }[];
  };

  const items: MenuEntry[] = [
    {
      accordion: true,
      label: "Leistungen",
      items: [
        { label: "Böden", link: "/leistungen/boeden" },
        { label: "Fassadenarbeiten", link: "/leistungen/fassadenarbeiten" },
        { label: "Fugenlos", link: "/leistungen/fugenlos" },
        { label: "Kreativtechnik", link: "/leistungen/kreativtechnik" },
        { label: "Malerarbeiten", link: "/leistungen/malerarbeiten" },
        { label: "Schimmelentfernung", link: "/leistungen/schimmelentfernung" },
        { label: "Trockenbau", link: "/leistungen/trockenbau" },
        { label: "Wärmedämmung", link: "/leistungen/waermedaemmung" },
        { label: "Wasserschäden", link: "/leistungen/wasserschaeden" },
      ],
    },
    { label: "Referenzen", link: "/referenzen" },
    { label: "Farbfächer", link: "/farbfaecher" },
    {
      accordion: true,
      label: "Über Uns",
      items: [
        { label: "Profil", link: "/ueber-uns/profil" },
      ],
    },
  ];

  return (
    <motion.nav
      initial={{ backgroundColor: "rgba(0,0,0,0)" }}
      animate={{
        backgroundColor: scrolled ? scrolledBackground : "rgba(0,0,0,0)",
        backdropFilter: scrolled ? "blur(10px)" : "blur(0px)"
      }}
      transition={{ duration: 0.25 }}
      className={`navbar-wrapper ${scrolled ? "navbar-moving" : ""
        }`}
    >
      <Sidebar blockScroll={true} position="right" visible={visible} onHide={() => setVisible(false)}>
        <motion.nav className="sidebar-menu" initial={{ opacity: 0, y: 15, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.45 }}>
          <div
            className="nav-item-with-sub"
            onMouseEnter={() => setShowLeistungen(true)}
            onMouseLeave={() => setShowLeistungen(false)}
          >
            <div className="menu-mobile">
              {items.map((item, i) =>
                item.accordion ? (
                  <Accordion key={i}>
                    <AccordionTab header={item.label}>
                      {item.items?.map((sub) => (
                        <Link className="submenu-item" href={sub.link} key={sub.link} onClick={() => setVisible(false)}>{sub.label}</Link>
                      ))}
                    </AccordionTab>
                  </Accordion>
                ) : (
                  <Link className="p-accordion-header-text" href={item.link ?? "/"} key={i} onClick={() => setVisible(false)}>{item.label}</Link>
                )
              )}
            </div>
          </div>
          <Image id="logo-translucent" src={props.light ? "/logo-weiss.webp" : "/logo-weiss.webp"} width={80} height={80} alt="Logo" />
        </motion.nav>
        <div className="social-icons mobile-centered" id="social-menu">
          <a target="_blank" aria-label="Link zur Instagram-Seite von LOEWE Meister. Hand. Werk." href="https://www.instagram.com/loewe_meister.hand.werk/"><i style={{ fontSize: '2rem' }} className="pi pi-instagram"></i></a>
          <a target="_blank" aria-label="Link zum WhatsApp-Kontakt mit LOEWE Meister. Hand. Werk." href="https://wa.me/491632155127"><i style={{ fontSize: '2rem' }} className="pi pi-whatsapp"></i></a>
          <a target="_blank" aria-label="Link zur Xing-Seite von LOEWE Meister. Hand. Werk." href="https://www.xing.com/profile/Tim_Loewe6"><img alt="Das Logo von XING in weißer Farbe." src="/xing-logo.svg" style={{ width: '2rem' }} /></a>
        </div>
      </Sidebar>
      <div className="navbar-inner">
        <Link href="/"> <Image className={light ? "logo logo-inverted" : "logo"} src="/logo-transparent.png" width={64} height={80} loading="eager" sizes="64px" style={{ height: "auto", width: scrolled ? 40 : 64 }} alt="Das LOEWE Meister. Hand. Werk. Logo" /></Link>
        <div className={light ? "line-light" : "line"}></div>
        <div className="menu-wrapper" >
          <Button className="button-transparent" aria-label="Button zum Öffnen des Menüs" onClick={() => setVisible(true)} style={{ backgroundColor: 'transparent' }}><img className={light ? "menu-icon menu-icon-light" : "menu-icon"} alt="Menü Icon" src="/menu-icon.svg" /></Button>
        </div>
      </div>
    </motion.nav>
  )
}