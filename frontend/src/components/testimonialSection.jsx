const reviews = [
  {
    name: "Rahul Sharma",
    review:
      "Amazing horoscope predictions. Highly recommended."
  },
  {
    name: "Priya Verma",
    review:
      "The tarot reading was very accurate."
  },
  {
    name: "Aman Patel",
    review:
      "Excellent consultation and friendly astrologers."
  }
];

function Testimonials() {
  return (
    <section className="testimonials">

      <div className="container">

        <h2>💬 Client Testimonials</h2>

        <div className="service-grid">

          {reviews.map((review, index) => (

            <div className="service-card" key={index}>

              <h3>{review.name}</h3>

              <p>{review.review}</p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;