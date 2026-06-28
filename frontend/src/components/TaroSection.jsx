const tarotCards = [
  {
    title: "🃏 Love Reading",
    description: "Get insights into your relationship and love life."
  },
  {
    title: "💼 Career Reading",
    description: "Discover career opportunities and professional growth."
  },
  {
    title: "💰 Finance Reading",
    description: "Know your financial future with tarot guidance."
  }
];

function TarotSection() {
  return (
    <section className="tarot">
      <div className="container">

        <h2>🃏 Tarot Reading</h2>

        <div className="service-grid">
          {tarotCards.map((card, index) => (
            <div className="service-card" key={index}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <button>Explore</button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default TarotSection;