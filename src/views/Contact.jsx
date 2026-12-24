import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { cats } from "../data/cats";
import { adoptionMessage } from "../data/adoption";

export default function Contact() {
  const [params] = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: adoptionMessage(cats, params.get("cat")),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const [thanks, setThanks] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // There is no backend yet, so say so instead of claiming the message was sent.
    setThanks(`Thank you, ${formData.name.trim()}. This demo does not send messages yet.`);
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <div className="contact-container container my-5">
      <h2 className="text-center mb-4">Contact Us</h2>
      <p className="contact-text text-center mb-4">
        Have questions about adoption or want to get in touch? <br />
        We’d love to hear from you!
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group mb-3">
          <label htmlFor="contact-name">Name</label>
          <input
            type="text"
            id="contact-name"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>

        <div className="form-group mb-3">
          <label htmlFor="contact-phone">Phone</label>
          <input
            type="tel"
            id="contact-phone"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="form-group mb-3">
          <label htmlFor="contact-email">Email</label>
          <input
            type="email"
            id="contact-email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>

        <div className="form-group mb-3">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Write your message here..."
            rows="4"
            required
            value={formData.message}
            onChange={handleChange}
            className="form-control"
          ></textarea>
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </div>
        {thanks && (
          <p className="alert alert-info mt-3 mb-0" role="status">
            {thanks}
          </p>
        )}
      </form>
    </div>
  );
}
