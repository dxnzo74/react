import './Gallery.css';

function Gallery() {
  const images = [
    '/images/desktop/image-gallery-milkbottles.jpg',
    '/images/desktop/image-gallery-orange.jpg',
    '/images/desktop/image-gallery-cone.jpg',
    '/images/desktop/image-gallery-sugarcubes.jpg'
  ];

  return (
    <section className="gallery-container">
      {images.map((img, index) => (
        <div key={index} className="gallery-item">
          <img src={img} alt="gallery item" />
        </div>
      ))}
    </section>
  );
}

export default Gallery;