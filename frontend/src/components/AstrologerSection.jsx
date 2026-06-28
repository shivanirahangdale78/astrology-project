const astrologers = [
  {
    id: 1,
    name: "Dr. Raj Sharma",
    specialization: "Vedic Astrology",
    experience: "12+ Years",
    image: "https://via.placeholder.com/250x300"
  },
  {
    id: 2,
    name: "Priya Verma",
    specialization: "Tarot Reader",
    experience: "8+ Years",
    image: "https://via.placeholder.com/250x300"
  },
  {
    id: 3,
    name: "Amit Joshi",
    specialization: "Numerology Expert",
    experience: "10+ Years",
    image: "https://via.placeholder.com/250x300"
  }
];

function AstrologersSection() {
  return (
    <section className="astrologers">
      <div className="container">

        <h2>🌟 Meet Our Expert Astrologers</h2>

        <p className="section-description">
          Our certified astrologers provide accurate predictions and
          personalized spiritual guidance.
        </p>

        <div className="astrologer-grid">

          {astrologers.map((astro) => (

            <div className="astrologer-card" key={astro.id}>

              <img
                src={astro.image}
                alt={astro.name}
              />

              <h3>{astro.name}</h3>

              <h4>{astro.specialization}</h4>

              <p>{astro.experience}</p>

              <button>View Profile</button>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default AstrologersSection;