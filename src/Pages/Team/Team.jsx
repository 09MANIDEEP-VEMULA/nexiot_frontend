import "./Team.css";

function Team() {
  return (
    <div className="team-page">
      <div className="team-container">

        <h1 className="team-title">Our Team</h1>

        {/* Faculty Advisors */}
        <section className="team-section">
          <h2>Faculty Advisors</h2>
          <div className="team-grid">

            <div className="team-card">
              <img src="/team/faculty1.jpg" alt="Faculty" />
              <h3>Dr. Faculty Name</h3>
              <p>Faculty Advisor</p>
            </div>

            <div className="team-card">
              <img src="/team/faculty2.jpg" alt="Faculty" />
              <h3>Dr. Faculty Name</h3>
              <p>Faculty Advisor</p>
            </div>

          </div>
        </section>


        {/* Core Team */}
        <section className="team-section">
          <h2>Core Team</h2>
          <div className="team-grid">

            <div className="team-card">
              <img src="/team/president.jpg" alt="President" />
              <h3>President Name</h3>
              <p>President</p>
            </div>

            <div className="team-card">
              <img src="/team/vp.jpg" alt="VP" />
              <h3>Vice President</h3>
              <p>Vice President</p>
            </div>

            <div className="team-card">
              <img src="/team/tech.jpg" alt="Tech" />
              <h3>Technical Lead</h3>
              <p>Technical Lead</p>
            </div>

            <div className="team-card">
              <img src="/team/event.jpg" alt="Event" />
              <h3>Event Lead</h3>
              <p>Event Lead</p>
            </div>

            <div className="team-card">
              <img src="/team/marketing.jpg" alt="Marketing" />
              <h3>Marketing Lead</h3>
              <p>Marketing Lead</p>
            </div>

          </div>
        </section>


        {/* Student Coordinators */}
        <section className="team-section">
          <h2>Student Coordinators</h2>
          <div className="team-grid">

            <div className="team-card">
              <img src="/team/student1.jpg" alt="Student" />
              <h3>Coordinator Name</h3>
              <p>Coordinator</p>
            </div>

            <div className="team-card">
              <img src="/team/student2.jpg" alt="Student" />
              <h3>Coordinator Name</h3>
              <p>Coordinator</p>
            </div>

          </div>
        </section>


        {/* Developers */}
        <section className="team-section">
          <h2>Developers / Designers</h2>
          <div className="team-grid">

            <div className="team-card">
              <img src="/team/dev1.jpg" alt="Developer" />
              <h3>Developer Name</h3>
              <p>Frontend Developer</p>
            </div>

            <div className="team-card">
              <img src="/team/dev2.jpg" alt="Developer" />
              <h3>Developer Name</h3>
              <p>UI Designer</p>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}

export default Team;
