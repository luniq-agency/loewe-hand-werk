import ReservationForm from "../components/ReservationForm";
import AnimatedRoutes from "../components/AnimatedRoutes";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

async function getEvents() {
  const res = await fetch(`${process.env.JETADMIN_API_BASE}/mywumby2?organizer__in=4`, {
    headers: {
      Authorization: `Bearer ${process.env.JETADMIN_API_KEY}`,
      "Content-Type": "application/json",
    },
    cache: "force-cache"
  });

  const data = await res.json();
  const events = data.results ?? data.data ?? data;

  return events.map((e: any) => ({
    id: e.id,
    title: e.event_name,
  }));
}

export default async function Page() {
  const events = await getEvents();

  return <AnimatedRoutes>
    <Navbar />
    <main>
      <section style={{flexGrow:1}}>
      <div className="content">
  <ReservationForm events={events} />
  
  </div>
  </section>
  <Footer />
  </main>
  </AnimatedRoutes>
  ;
}