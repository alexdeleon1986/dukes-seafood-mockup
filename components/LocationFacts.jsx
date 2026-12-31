import TodayHours from '@/components/TodayHours';
import { directionsUrl } from '@/lib/locations';

// Address, today's hours, phone and parking: the four things a guest opens a
// restaurant's page to find. Then walk-ins, and the Monday wine deal,
// which Duke's own restaurant pages put near the top.
export default function LocationFacts({ loc }) {
  return (
    <dl className="loc-facts">
      <div>
        <dt>Address</dt>
        <dd>
          <address>{loc.address[0]}, <span className="nowrap">{loc.address[1]}</span></address>
          <a href={directionsUrl(loc)}>Get directions</a>
        </dd>
      </div>
      <div>
        <dt>Hours</dt>
        <dd><TodayHours weekendClose={loc.weekendClose} phone={loc.phone} phoneHref={loc.phoneHref} /></dd>
      </div>
      <div>
        <dt>Phone</dt>
        <dd><a href={`tel:${loc.phoneHref}`}>{loc.phone}</a></dd>
      </div>
      <div>
        <dt>Parking</dt>
        <dd>{loc.parking}</dd>
      </div>
      <div>
        <dt>Walk-ins</dt>
        <dd>Welcome in the bar and the dining room</dd>
      </div>
      <div>
        <dt>Mondays</dt>
        <dd>Half-price bottles of wine</dd>
      </div>
    </dl>
  );
}
