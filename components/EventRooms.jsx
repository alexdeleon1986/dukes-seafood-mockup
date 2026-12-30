import Image from 'next/image';

// The rooms and group options at one restaurant. A room only gets a photo of
// that room. The ones Duke's hasn't sent stay as text.
export default function EventRooms({ loc }) {
  return (
    <ul className="rooms">
      {loc.events.rooms.map((r) => (
        <li key={r.name}>
          {r.photo && (
            <div className="photo"><Image src={r.photo} alt={r.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 400px" /></div>
          )}
          <h3 className="h-display">{r.name}</h3>
          <p className="room-facts">{r.facts}</p>
          <p>{r.desc}</p>
        </li>
      ))}
    </ul>
  );
}

export function EventContact({ loc }) {
  const { contact } = loc.events;
  return (
    <div className="room-contact">
      <p>{contact ? `Talk to ${contact.name} about your event.` : `Call ${loc.name} to plan your event.`}</p>
      <div>
        <a href={`tel:${loc.phoneHref}`} className="btn btn-primary btn-sm">{loc.phone}</a>
        {contact && <a href={`mailto:${contact.email}`} className="btn btn-ghost btn-sm">{contact.email}</a>}
      </div>
    </div>
  );
}
