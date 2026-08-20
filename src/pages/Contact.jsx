import { useState } from "react";
import { Link } from "react-router-dom";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      destination: "",
      message: "",
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  const contactDetails = [
    {
      icon: "✦",
      title: "Call Us",
      text: "+91 98765 43210",
      subtext: "Mon – Sat, 9:00 AM – 7:00 PM",
    },
    {
      icon: "✉",
      title: "Email Us",
      text: "hello@eastwestescape.com",
      subtext: "We usually reply within 24 hours",
    },
    {
      icon: "⌖",
      title: "Our Office",
      text: "New Delhi, India",
      subtext: "Serving travellers across India",
    },
  ];

  const faqs = [
    {
      number: "01",
      question: "Can I customize my trip?",
      answer:
        "Absolutely. Our journeys can be customized around your dates, interests, travel style and budget.",
    },
    {
      number: "02",
      question: "Do you cover both East and West India?",
      answer:
        "Yes. EastWest Escape specializes in creating memorable journeys across both eastern and western India.",
    },
    {
      number: "03",
      question: "How early should I plan my trip?",
      answer:
        "We recommend planning at least 2–4 weeks in advance, especially for popular destinations and peak seasons.",
    },
    {
      number: "04",
      question: "Do you provide travel support?",
      answer:
        "Yes. Our team remains available throughout your journey for assistance and travel-related support.",
    },
  ];

  return (
    <main className="contact-page">

      {/* HERO */}
      <section className="contact-hero">

        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">

          <span className="contact-label">
            LET'S TALK
          </span>

          <h1>
            Your Next
            <br />
            <span>Escape Starts Here.</span>
          </h1>

          <p>
            Tell us where you want to go, what you want to
            experience and we'll help you turn the idea into a
            beautiful journey.
          </p>

        </div>

      </section>

      {/* CONTACT INFO */}
      <section className="contact-info-section">

        <div className="contact-container">

          <div className="contact-info-grid">

            {contactDetails.map((item, index) => (
              <div
                className="contact-info-card"
                key={index}
              >

                <div className="contact-info-icon">
                  {item.icon}
                </div>

                <div>

                  <span>
                    {item.title}
                  </span>

                  <h3>
                    {item.text}
                  </h3>

                  <p>
                    {item.subtext}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* FORM SECTION */}
      <section className="contact-form-section">

        <div className="contact-container">

          <div className="contact-form-grid">

            {/* LEFT */}
            <div className="contact-form-intro">

              <span className="contact-section-label">
                PLAN YOUR JOURNEY
              </span>

              <h2>
                Tell Us
                <br />
                <span>Your Story.</span>
              </h2>

              <p>
                Whether you already know where you want to go or
                simply have an idea in mind, tell us a little about
                your dream journey.
              </p>

              <div className="contact-note">

                <div>
                  ✦
                </div>

                <p>
                  Every enquiry is personally reviewed by our
                  travel team. We'll get back to you with ideas
                  made around you.
                </p>

              </div>

            </div>

            {/* FORM */}
            <div className="contact-form-wrapper">

              {submitted && (
                <div className="contact-success">
                  <strong>
                    Thank you!
                  </strong>

                  <span>
                    Your enquiry has been received. We'll be in
                    touch soon.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="contact-input-row">

                  <div className="contact-field">

                    <label>
                      YOUR NAME
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />

                  </div>

                  <div className="contact-field">

                    <label>
                      EMAIL ADDRESS
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />

                  </div>

                </div>

                <div className="contact-input-row">

                  <div className="contact-field">

                    <label>
                      PHONE NUMBER
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91"
                      required
                    />

                  </div>

                  <div className="contact-field">

                    <label>
                      DESTINATION
                    </label>

                    <select
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Choose destination
                      </option>

                      <option value="East India">
                        East India
                      </option>

                      <option value="West India">
                        West India
                      </option>

                      <option value="Rajasthan">
                        Rajasthan
                      </option>

                      <option value="Goa">
                        Goa
                      </option>

                      <option value="Sikkim">
                        Sikkim
                      </option>

                      <option value="Meghalaya">
                        Meghalaya
                      </option>

                      <option value="Other">
                        Other
                      </option>

                    </select>

                  </div>

                </div>

                <div className="contact-field">

                  <label>
                    TELL US MORE
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your dream journey..."
                    rows="6"
                    required
                  ></textarea>

                </div>

                <button
                  type="submit"
                  className="contact-submit"
                >
                  Send Enquiry
                  <span>→</span>
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* MAP STYLE */}
      <section className="contact-map-section">

        <div className="contact-map">

          <div className="contact-map-pattern"></div>

          <div className="contact-map-content">

            <div className="contact-map-pin">
              ✦
            </div>

            <span>
              EASTWEST ESCAPE
            </span>

            <h2>
              From Here
              <br />
              <strong>To Anywhere.</strong>
            </h2>

            <p>
              Based in India. Creating journeys across the
              country.
            </p>

          </div>

          <div className="contact-map-line contact-line-one"></div>
          <div className="contact-map-line contact-line-two"></div>
          <div className="contact-map-line contact-line-three"></div>

        </div>

      </section>

      {/* FAQ */}
      <section className="contact-faq">

        <div className="contact-container">

          <div className="contact-faq-heading">

            <span className="contact-section-label">
              QUICK ANSWERS
            </span>

            <h2>
              Before You
              <br />
              <span>Ask.</span>
            </h2>

          </div>

          <div className="contact-faq-list">

            {faqs.map((faq) => (
              <div
                className="contact-faq-item"
                key={faq.number}
              >

                <span className="contact-faq-number">
                  {faq.number}
                </span>

                <div className="contact-faq-content">

                  <h3>
                    {faq.question}
                  </h3>

                  <p>
                    {faq.answer}
                  </p>

                </div>

                <span className="contact-faq-plus">
                  +
                </span>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="contact-cta">

        <div className="contact-cta-content">

          <span className="contact-section-label">
            STILL CURIOUS?
          </span>

          <h2>
            Let's Make
            <br />
            <span>It Happen.</span>
          </h2>

          <p>
            The best journeys usually begin with a simple hello.
          </p>

          <a href="mailto:hello@eastwestescape.com">
            Say Hello →
          </a>

        </div>

      </section>

    </main>
  );
};

export default Contact;