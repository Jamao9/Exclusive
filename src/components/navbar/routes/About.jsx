import React from "react";
import girls from '../../../assets/africangirls.png'
import about1 from '../../../assets/image 46.png'
import about2 from '../../../assets/image 47.png'
import about3 from '../../../assets/image 51.png'
const About = () => {
  return (
    <div className="about-container">
      <section className="our-story">
        <div className="story-text">
          <h2>Our Story</h2>
          <p>
            Launched in 2015, Exclusive is South Asia's premier online shopping
            marketplace with an active presence in Bangladesh. Supported by a
            wide range of tailored marketing, data and service solutions,
            Exclusive has 10,500 sellers and 300 brands and serves 3 million
            customers across the region.
          </p>
          <p>
            Exclusive has more than 1 Million products to offer, growing at a
            very fast rate. Exclusive offers a diverse assortment in categories
            ranging from consumer.
          </p>
        </div>

        <div className="story-image">
          <img src={girls} alt="Shopping Girls" />
        </div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <i className="fas fa-store"></i>
          <h3>10.5k</h3>
          <p>Sellers active on our site</p>
        </div>

        <div className="stat-card highlight">
          <i className="fas fa-dollar-sign"></i>
          <h3>33k</h3>
          <p>Monthly Product Sale</p>
        </div>

        <div className="stat-card">
          <i className="fas fa-users"></i>
          <h3>45.5k</h3>
          <p>Customers active on our site</p>
        </div>

        <div className="stat-card">
          <i className="fas fa-chart-line"></i>
          <h3>25k</h3>
          <p>Annual gross sale in our site</p>
        </div>
      </section>

      <section className="team">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <img src={about1} alt="Tom Cruise" />
            <h4>Tom Cruise</h4>
            <p>Founder & Chairman</p>
            <div className="socials">
              <i className="fab fa-twitter"></i>
              <i className="fab fa-instagram"></i>
              <i className="fab fa-linkedin"></i>
            </div>
          </div>

          <div className="team-member">
            <img src={about3} alt="Emma Watson" />
            <h4>Emma Watson</h4>
            <p>Managing Director</p>
            <div className="socials">
              <i className="fab fa-twitter"></i>
              <i className="fab fa-instagram"></i>
              <i className="fab fa-linkedin"></i>
            </div>
          </div>

          <div className="team-member">
            <img src={about2} alt="Will Smith" />
            <h4>Will Smith</h4>
            <p>Product Designer</p>
            <div className="socials">
              <i className="fab fa-twitter"></i>
              <i className="fab fa-instagram"></i>
              <i className="fab fa-linkedin"></i>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
