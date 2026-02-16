import './App.css';
import Header from './components/Header/Header';
import Section from './components/Section/Section';
import ServiceBlock from './components/ServiceBlock/ServiceBlock';
import TestimonialCard from './components/TestimonialCard/TestimonialCard';
import Gallery from './components/Gallery/Gallery';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <main className="App">
      <Header />
      
      <Section 
        title="Transform your brand"
        description="We are a full-service creative agency specializing in helping brands grow fast. Engage your clients through compelling visuals that do most of the marketing for you."
        image="/images/desktop/image-transform.jpg"
        color="yellow"
      />

      <Section 
        reverse={true}
        title="Stand out to the right audience"
        description="Using a collaborative formula of designers, researchers, photographers, videographers, and copywriters, we’ll build and extend your brand in digital places."
        image="/images/desktop/image-stand-out.jpg"
        color="red"
      />

      <div className="services-row">
        <ServiceBlock 
          title="Graphic Design"
          description="Great design makes you memorable. We deliver artwork that underscores your brand message and captures potential clients’ attention."
          image="/images/desktop/image-graphic-design.jpg"
          textColor="#25564b"
        />
        <ServiceBlock 
          title="Photography"
          description="Increase your credibility by getting the most stunning, high-quality photos that improve your business image."
          image="/images/desktop/image-photography.jpg"
          textColor="#19536b"
        />
      </div>

      <section className="testimonials-section">
        <h2 className="testimonials-title">Client Testimonials</h2>
        <div className="testimonials-grid">
          <TestimonialCard 
            image="/images/image-emily.jpg"
            feedback="We put our trust in Sunnyside and they delivered, making sure our needs were met and deadlines were always hit."
            name="Emily R."
            role="Marketing Director"
          />
          <TestimonialCard 
            image="/images/image-thomas.jpg"
            feedback="Sunnyside’s enthusiasm coupled with their keen interest in our brand’s success made it a satisfying and enjoyable experience."
            name="Thomas S."
            role="Chief Operating Officer"
          />
          <TestimonialCard 
            image="/images/image-jennie.jpg"
            feedback="Incredible end result! Our sales increased over 400% when we worked with Sunnyside. Highly recommended!"
            name="Jennie F."
            role="Business Owner"
          />
        </div>
      </section>

      <Gallery />
      <Footer />
    </main>
  );
}

export default App;