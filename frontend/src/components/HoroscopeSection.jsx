const horoscopeCards = [
  {
    title: "🌞 Daily Horoscope",
    description:
      "Check your daily horoscope predictions for love, career, health, and finances."
  },
  {
    title: "📅 Weekly Horoscope",
    description:
      "Know what the upcoming week has planned for your zodiac sign."
  },
  {
    title: "🗓 Monthly Horoscope",
    description:
      "Detailed monthly predictions to help you make better life decisions."
  }
];

function HoroscopeSection() {
  return (
    <section className="horoscope-section">
      <div className="container">

        <h2>🌙 Horoscope Predictions</h2>

        <p className="section-description">
          Explore daily, weekly, and monthly horoscope predictions prepared by expert astrologers.
        </p>

        <div className="service-grid">
          {horoscopeCards.map((item, index) => (
            <div className="service-card" key={index}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button>Read Now</button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HoroscopeSection;