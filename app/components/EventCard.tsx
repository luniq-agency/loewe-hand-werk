"use client";

import { Button } from 'primereact/button';
import { useRouter } from 'next/navigation';
import Link from "next/link";
import { getJobs } from '@/lib/jetadmin';

interface EventProps {
  title: string;
  thumbnail: string;
  date: string;
  location: string;
  id: string;
  slug: string;
}

function formatEventDate(dateString: string) {
  const date = new Date(dateString);

  const dayPart = new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);

  const timePart = new Intl.DateTimeFormat("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);

  return `${dayPart} || ${timePart}`;
}

export default function EventsCard(props: EventProps) {
  const router = useRouter();

  return (
    <div className="event-card">
      <img src={`/api/image-proxy?url=${encodeURIComponent(props.thumbnail)}`} className="event-preview" alt={props.title} />
      <div className="event-container">
        <span className="event-title-card">{props.title}</span>
        <div className="event-details">
          <div className="event-detail-row">
            <i className="pi pi-calendar-clock"></i>
            <span className="event-detail">{formatEventDate(props.date)}</span>
          </div>
          <div className="event-detail-row">
            <i className="pi pi-map-marker"></i>
            <span className="event-detail">{props.location}</span>
          </div>
        </div>
        <Link style={{width:"100%"}} href={`/events/${props.slug}`}>
        <Button
          label="Tickets kaufen"
          style={{width:"100%"}}
        />
        </Link>
      </div>
    </div>
  );
}
