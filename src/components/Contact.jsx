
import { useState } from "react";
import { Send } from "lucide-react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  }

  async function handleSubmit(e) {

    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {

      const response = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      setStatus("Your message has been submitted successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (error) {

      setStatus(error.message);

    } finally {

      setLoading(false);

    }

  }

  return (
    <section className="contact section" id="contact">

      <div className="container">

        <div className="section-heading">
          <p className="tagline">GET IN TOUCH</p>
          <h2>Let's Talk About Your Project</h2>
          <p>
            Have a question or business idea?
            Send us a message.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <label htmlFor="name">Full Name</label>

          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
            maxLength={80}
          />

          <label htmlFor="email">Email Address</label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            maxLength={254}
          />

          <label htmlFor="subject">Subject</label>

          <input
            type="text"
            id="subject"
            name="subject"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={handleChange}
            required
            maxLength={150}
          />

          <label htmlFor="message">Message</label>

          <textarea
            id="message"
            name="message"
            placeholder="Write your message..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            maxLength={2000}
          />

          <button
            type="submit"
            className="primary-button submit-button"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
            <Send size={18} />
          </button>

          {status && (
            <p role="status" aria-live="polite">
              {status}
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;
