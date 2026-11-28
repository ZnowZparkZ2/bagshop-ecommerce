
import './About.css';
import ribbon from '../assets/ribbon.png';

function About() {
  return (
    <section className="about-section" id="about">

      <img
        src={ribbon}
        alt=""
        className="about-ribbon"
      />

      <div className="about-container">

        <h2>About us</h2>

        <h3>Every bag should feel like opening a gift.</h3>

        <p>
          FOGUE started with one soft pink handbag and a simple
          question: why does carrying your things have to be so
          serious? We collect bags with character: fluffy trims,
          washed denim, glossy leather, and quiet pastels.
        </p>

        <p>
          Each piece is chosen by hand, checked for stitching
          and hardware, and wrapped with a ribbon before it
          leaves our shop. Whether it’s your everyday carry
          or a present for someone you love, we want it to
          arrive looking as lovely as it does on our shelves.
        </p>

      </div>

    </section>
  );
}

export default About;
