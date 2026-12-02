
function About() {
  return (
    <section className="about section" id="about">

      <div className="container about-content">

        <div>
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
            alt="Business team collaborating on a project"
          />
        </div>

        <div className="about-text">

          <p className="tagline">ABOUT GROWBIZ</p>

          <h2>We Help Businesses Move Forward</h2>

          <p>
            GrowBiz is a business solutions company focused
            on helping organizations build their online
            presence and achieve sustainable growth.
          </p>

          <p>
            Our approach combines creativity, technology
            and practical business strategies to deliver
            meaningful results.
          </p>

          <a href="#contact" className="primary-button">
            Work With Us
          </a>

        </div>

      </div>

    </section>
  );
}

export default About;
