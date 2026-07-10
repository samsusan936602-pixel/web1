import Link from "next/link";

export type RoomMomentItem = {
  title: string;
  body: string;
  href: string;
};

type RoomMomentGridProps = {
  title: string;
  body: string;
  items: RoomMomentItem[];
  variant?: "room" | "material";
  ctaLabel?: string;
};

export function RoomMomentGrid({ title, body, items, variant = "room", ctaLabel }: RoomMomentGridProps) {
  return (
    <section className={`section-wrap room-moment-section room-moment-section--${variant}`}>
      <div className="section-heading section-heading--with-copy motion-enter">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
      </div>
      <div className="room-moment-grid">
        {items.map((item, index) => (
          <Link className="room-moment-card" href={item.href} key={`${item.href}-${item.title}`}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            {ctaLabel ? <strong>{ctaLabel}</strong> : null}
          </Link>
        ))}
      </div>
    </section>
  );
}
