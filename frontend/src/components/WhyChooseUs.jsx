const features = [
  {
    icon: "⭐",
    title: "Experienced Astrologers",
    description: "10+ years of astrology experience."
  },
  {
    icon: "🔒",
    title: "100% Confidential",
    description: "Your personal information is always safe."
  },
  {
    icon: "⚡",
    title: "Instant Consultation",
    description: "Quick online appointments."
  },
  {
    icon: "🌍",
    title: "Worldwide Service",
    description: "Available across the globe."
  }
];

function WhyChooseUs() {
  return (
    <section className="why-us">

      <div className="container">

        <h2>✨ Why Choose Us</h2>

        <div className="service-grid">

          {features.map((item, index) => (

            <div className="service-card" key={index}>

              <h1>{item.icon}</h1>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;