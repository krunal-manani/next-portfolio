import "../styles/contact.css";

export default function Contact() {
  return (
    <section className="page-section">
      <div className="page-content">
        <h1>Contact Me</h1>
        
        <p>📩 Email: 
          <a href="mailto:krunalmanani48@gmail.com" className="contact-link">
            krunalmanani48@gmail.com
          </a>
        </p>
        
        <p>🔗 GitHub: 
          <a href="https://github.com/krunal-manani" target="_blank" className="contact-link">
            github.com/krunal-manani
          </a>
        </p>
        
        <p>💼 LinkedIn: 
          <a href="https://www.linkedin.com/in/krunal-manani/" target="_blank" className="contact-link">
            linkedin.com/in/krunal-manani
          </a>
        </p>
        
        <button>Send Message</button>
      </div>
    </section>
  );
}
