import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Navlink from "./Navlink";
import Link from "next/link";

interface MenuItemProps {
  delay: number;
  label: string;
  href: string;
  children?: React.ReactNode;
}

export default function MenuItem({ delay, label, href, children }: MenuItemProps ) {
    const [visible, setVisible] = useState(false);
    const [showLeistungen, setShowLeistungen] = useState(false);

    const hasChildren = !!children;

    return (
    <div
  className="nav-item-wrapper"
  onMouseEnter={() => setShowLeistungen(true)}
  onMouseLeave={() => setShowLeistungen(false)}
>
    <div className="main-item">
      <Navlink 
        onClick={() => setVisible(false)} 
        name={label} 
        target={href}
        delay={delay}
      />
    </div>

    {/* Linie zwischen Hauptpunkt und Submenü */}
    <motion.div
      className="hover-line"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: showLeistungen ? 1 : 0 }}
      transition={{ duration: 0.25 }}
    />

    {/* Submenü */}
    <motion.div
      className="submenu"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: showLeistungen ? 1 : 0, x: showLeistungen ? 0 : -10 }}
      transition={{ duration: 0.25 }}
    >
      {children}
      
    </motion.div>
</div>

    )
}