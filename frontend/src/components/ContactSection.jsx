import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function ContactSection() {
  return (
    <section className="contact">

      <div className="container">

        <h2>📞 Contact Us</h2>

        <p className="section-description">
          We'd love to hear from you. Feel free to contact us anytime.
        </p>

        <div className="contact-wrapper">

          <div className="contact-info">

            <div className="contact-card">
              <FaPhoneAlt />
              <div>
                <h3>Phone</h3>
                <p>+91 9876543210</p>
              </div>
            </div>

            <div className="contact-card">
              <FaEnvelope />
              <div>
                <h3>Email</h3>
                <p>support@astroguide.com</p>
              </div>
            </div>

            <div className="contact-card">
              <FaMapMarkerAlt />
              <div>
                <h3>Location</h3>
                <p>Bhopal, Madhya Pradesh</p>
              </div>
            </div>

          </div>

          <form className="contact-form">

            <input type="text" placeholder="Full Name" />

            <input type="email" placeholder="Email Address" />

            <textarea
              rows="6"
              placeholder="Write Your Message"
            ></textarea>

            <button>
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default ContactSection;