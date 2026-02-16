import './TestimonialCard.css';

function TestimonialCard({ name, role, feedback, image }) {
  return (
    <div className="testimonial-card">
      <img src={image} alt={name} className="client-photo" />
      <p className="client-feedback">{feedback}</p>
      <div className="client-info">
        <h4 className="client-name">{name}</h4>
        <span className="client-role">{role}</span>
      </div>
    </div>
  );
}

export default TestimonialCard;