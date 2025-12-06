import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

interface NavlinkProps {
name: string,
target: string,
delay: number,
onClick?: () => void;
}

export default function Navlink ( props: NavlinkProps) {
const [visible, setVisible] = useState(false);

    return (
        <motion.nav initial={{ opacity: 0, y: 15, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -15 }}
        transition={{
        duration: 0.45,
        delay: props.delay,
        ease: "easeOut",
      }}>
        <Link href={props.target} className="sidebar-link" onClick={props.onClick}>{props.name}</Link>
        </motion.nav>
    )
}