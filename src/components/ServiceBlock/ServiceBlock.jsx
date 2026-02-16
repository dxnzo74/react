import './ServiceBlock.css';

function ServiceBlock({ title, description, image, textColor }) {
  return (
    <div className="service-container" style={{ backgroundImage: `url(${image})`, color: textColor }}>
      <div className="service-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default ServiceBlock;