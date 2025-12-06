import Navbar from "@/app/components/Navbar";
import TicketsDialog from "@/app/components/TicketsDialog";
import { getEventById, getEventIdBySlug, getTicketsByEvent } from "@/lib/jetadmin";
import { notFound } from "next/navigation";
import FormattedText from "@/app/components/FormattedText";
import { TicketsWithCheckout } from "@/app/components/TicketsWithCheckout";

// Server Component
export default async function EventDetail({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>; // ✅ Promise zulassen
}) {
  // await auf params ist nötig
  const { slug } = "then" in params ? await params : params;

  const eventId = await getEventIdBySlug(slug);


if (!eventId) {
  return notFound();
}

const event = await getEventById(eventId);
if (!event) {
  return notFound();
}

const ticketsResponse = await getTicketsByEvent(event.id);
const tickets = ticketsResponse.results || [];

  return (
    <main>
      <Navbar />
      <section className="hero-section">
        <div className="content" style={{maxWidth:"100%"}}>
          <div className="event-header">
            <div className="event-hero">
              <img
                src={event.thumbnail || "/placeholder.jpg"}
                className="event-thumbnail"
                alt={event.event_name}
              />
              <div className="overlay"></div>
            </div>
            <div className="event-content">
              <h1 className="h1-heading">{event.event_name}</h1>
              <div style={{height:"1rem"}} />
              <p className="text-lg mb-2">
                📅 {new Date(event.date).toLocaleString("de-DE")}
              </p>
              <FormattedText text={event.description} type="plain" />

              {/* Client Component */}
              <div style={{height:"2rem"}} />
              <TicketsDialog tickets={tickets} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
