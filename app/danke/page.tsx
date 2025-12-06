import Navbar from "../components/Navbar";
import { Button } from "primereact/button";
import Link from "next/link";

export default function ThankYouPage() {
    return (
        <main>
<Navbar />
<section style={{height:"100vh",display:"flex",flexDirection:"column",alignContent:"center",justifyContent:"center"}}>
    <h1 className="h1-heading">Buchung erfolgreich</h1>
    <p style={{marginTop:"0.5rem",marginBottom:"2rem"}}>Vielen Dank für deine Buchung! Hier ist dein Buchungscode:</p>
    <span style={{fontSize:"1.5rem",fontWeight:"900",padding:"16px 32px",border:"1px solid white"}}>KB1C2HJ</span>
</section>
        </main>
    )
}