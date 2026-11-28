
import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    console.log({
      name: name,
      email: email,
      message: message
    });

    alert('Form tested successfully!');
  }

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        <h2>Contact us</h2>

        <form onSubmit={handleSubmit}>

          <label htmlFor="name">Your name</label>

          <input
            type="text"
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <label htmlFor="email">Email</label>

          <input
            type="email"
            id="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="message">Message</label>

          <textarea
            id="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
          />

          <button type="submit">
            SEND MESSAGE
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
