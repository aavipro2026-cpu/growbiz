
import {
  Code,
  TrendingUp,
  Palette
} from "lucide-react";

function Services() {

  const services = [
    {
      icon: <Code size={32} />,
      title: "Web Development",
      description:
        "We create responsive and user-friendly websites for modern businesses."
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Digital Marketing",
      description:
        "We help businesses reach more customers through effective digital marketing."
    },
    {
      icon: <Palette size={32} />,
      title: "Creative Design",
      description:
        "We design attractive digital experiences that connect with customers."
    }
  ];

  return (
    <section className="services section" id="services">

      <div className="container">

        <div className="section-heading">
          <p className="tagline">WHAT WE OFFER</p>
          <h2>Our Professional Services</h2>
          <p>
            Everything your business needs to grow in
            today's digital world.
          </p>
        </div>

        <div className="service-grid">

          {services.map((service, index) => (

            <div className="service-card" key={index}>

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;
