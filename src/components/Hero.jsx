
import { ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="container hero-content">

        <div className="hero-text">

          <p className="tagline">
            YOUR PARTNER IN BUSINESS GROWTH
          </p>

          <h1>
            Build Your Business.
            <span> Grow Your Future.</span>
          </h1>

          <p className="hero-description">
            We help businesses achieve their goals with
            creative ideas, modern technology and smart
            digital solutions.
          </p>

          <a href="#contact" className="primary-button">
            Get Started <ArrowRight size={18} />
          </a>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900"
            alt="Modern business office with a professional workspace"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;
