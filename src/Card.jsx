export default function Card({
  id,
  imgSrc,
  country,
  title,
  journeyDate,
  destinationInfo,
}) {
  return (
    <article className="data-card" id={id}>
      <img className="data-img" src={imgSrc} />
      <section>
        <address className="location">
          <img className="location-icon" src="/vite.svg" />
          <span aria-label={country}>{country}</span>
        </address>
        <h2 className="destination">{title}</h2>
        <span className="journey-date">{journeyDate}</span>
        <p className="destination-info" aria-description={destinationInfo}>
          {destinationInfo}
        </p>
      </section>
    </article>
  );
}
