import './Section.css';

function Section({ title, description, image, color, reverse }) {
  return (
    <section className={`feature-container ${reverse ? 'reverse' : ''}`}>
      <div className="feature-text">
        <div className="text-content">
          <h2 className="section-title">{title}</h2>
          <p className="section-desc">{description}</p>
          <a href="#" className={`learn-more ${color}`}>Learn more</a>
        </div>
      </div>
      <div className="feature-image">
        <img src={image} alt={title} />
      </div>
    </section>
  );
}

export default Section;