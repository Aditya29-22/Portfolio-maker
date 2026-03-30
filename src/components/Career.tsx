import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Campus Outreach – Intern</h4>
                <h5>Pregrad</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Drove student engagement and onboarding, achieving 20+ successful referrals. Acted as a bridge between users and the company, resolving queries and improving adoption.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer - Intern</h4>
                <h5>Bluestock</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Built a stock prediction platform and translated complex financial data into user-friendly insights. Designed intuitive UI and collaborated on integrating ML models.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BTech - Computer Science</h4>
                <h5>IILM University</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              Focusing on AI-driven applications, prompt design, and data-driven insights. Active participant in Hackathons and Leadership roles.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
