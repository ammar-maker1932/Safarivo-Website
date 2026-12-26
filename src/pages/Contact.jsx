import SectionHead from "../components/SectionHead.jsx";
import BookingForm from "../components/BookingForm.jsx";

export default function Contact() {
  return (
    <section className="section container page-top">
      <SectionHead pill="Contact" title="Tell us where you want to go" />
      <div className="detail-grid">
        <div>
          <p className="lead">Questions about a route, season or price? Send an inquiry and we reply by email within 24 hours.</p>
          <ul className="contact-list">
            <li><span>Email</span>hello@safarivo.com</li>
            <li><span>Phone</span>+92 300 0000000</li>
            <li><span>Office</span>Rawalpindi, Punjab, Pakistan</li>
          </ul>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
