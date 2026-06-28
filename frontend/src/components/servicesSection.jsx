function ServicesSection() {

  const services = [
    "🔮 Horoscope Reading",
    "🃏 Tarot Card Reading",
    "💍 Marriage Consultation",
    "💼 Career Guidance",
    "💰 Financial Astrology",
    "🧘 Spiritual Healing"
  ];

  return (
    <section className="services">

      <div className="container">

        <h2>Our Astrology Services</h2>

        <div className="service-grid">

          {
            services.map((service,index)=>(
              <div className="service-card" key={index}>
                <h3>{service}</h3>
                <p>
                  Get accurate guidance from our experienced astrologers.
                </p>
              </div>
            ))
          }

        </div>

      </div>

    </section>
  );
}

export default ServicesSection;