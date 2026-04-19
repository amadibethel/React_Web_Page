export default function CTASection({ heading, text, buttonText }) {
  return (
    <section className="cta">
      <h2>{heading}</h2>
      <p>{text}</p>
      <button>{buttonText}</button>
    </section>
  );
}

