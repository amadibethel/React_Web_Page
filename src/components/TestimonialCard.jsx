export default function TestimonialCard({ name, role, message }) {
  return (
    <div className="testimonial-card">
      <p>"{message}"</p>
      <h4>{name}</h4>
      <span>{role}</span>
    </div>
  );
}

