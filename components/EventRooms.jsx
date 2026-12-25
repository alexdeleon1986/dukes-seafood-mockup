// The rooms and group options at one restaurant. Text only: until Duke's sends a
// photo of each room, a picture here would show a guest the wrong one.
export default function EventRooms({ loc }) {
  return (
    <ul className="rooms">
      {loc.events.rooms.map((r) => (
        <li key={r.name}>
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
