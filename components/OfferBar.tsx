const offers = [
  {
    num: "01",
    title: "Concerts & Festivals",
    detail: "Stages, pits, barricades and access lanes.",
  },
  {
    num: "02",
    title: "Golf & Sporting Events",
    detail: "Covered viewing, bleachers and spectator areas.",
  },
  {
    num: "03",
    title: "Graduations",
    detail: "Seating, platforms, stairs and ADA access.",
  },
  {
    num: "04",
    title: "Corporate & Public Events",
    detail: "Clean, professional temporary infrastructure.",
  },
];

export default function OfferBar() {
  return (
    <div className="offerbar">
      <div className="wrap">
        <div className="offergrid">
          {offers.map((offer) => (
            <div className="offer" key={offer.num}>
              <div className="num">{offer.num}</div>
              <strong>{offer.title}</strong>
              <span>{offer.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
