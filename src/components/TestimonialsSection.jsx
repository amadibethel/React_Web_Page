import TestimonialCard from "./TestimonialCard";

export default function TestimonialsSection() {
  return (
    <section className="testimonials">
      <h2>What Users Say</h2>

      <TestimonialCard
        name="Aisha Bello"
        role="Entrepreneur"
        message="This product changed how I manage payments!"
      />

      <TestimonialCard
        name="John Smith"
        role="Freelancer"
        message="Super fast and very easy to use."
      />
    </section>
  );
}

