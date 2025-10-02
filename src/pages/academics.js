function Academics() {
   return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>OUR ACADEMIC PROGRESS</h1>
        <p>
          Empowering students with quality education, discipline, and a vision
          for the future.
        </p>
        <button className="cta-btn">Explore More</button>
      </section>

      {/* Highlights Section */}
      <section className="highlights">
        <h2>Why Choose Us?</h2>
        <div className="highlight-grid">
          <div className="highlight-card">
            <h3>Academic Excellence</h3>
            <p>Our students consistently achieve top results nationally.</p>
          </div>
          <div className="highlight-card">
            <h3> Experienced Teachers</h3>
            <p>Dedicated staff guiding students to success and discipline.</p>
          </div>
          <div className="highlight-card">
            <h3> Modern Facilities</h3>
            <p>Equipped labs, library, and ICT resources for effective learning.</p>
          </div>
        </div>
      </section>

      {/* Academics Preview */}
      <section className="academics-preview">
        <h2>Our Academics</h2>
        <p>
          From primary to high school, we provide holistic education and skills
          for life.
        </p>
        <button className="cta-btn">Learn More</button>
      </section>

      {/* Events Preview */}
      <section className="events-preview">
        <h2>Upcoming Events</h2>
        <ul>
          <li>📅 Sports Day – October 2025</li>
          <li>📅 Science Fair – November 2025</li>
          <li>📅 Graduation Ceremony – December 2025</li>
        </ul>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Community Says</h2>
        <blockquote>
          “Makonge Progressive School nurtures discipline and knowledge in equal
          measure. My child loves it here!”
        </blockquote>
        <p>- Parent of Grade 8 Student</p>
      </section>

      {/* Call To Action */}
      <section className="cta-final">
        <h2>Join Us Today!</h2>
        <button className="cta-btn">Apply for Admission</button>
      </section>
    </div>
  );
}



  
export default Academics;
