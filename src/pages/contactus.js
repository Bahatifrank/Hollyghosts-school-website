import "./contactUs.css"
function Contact() {
  return (
    <div className="page contact">
      <div id="form">
        <h2>Contact Us</h2>
      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message"></textarea>
        <button type="submit">Send</button>
      </form>
      </div>
      
    </div>
  );
}

export default Contact;
