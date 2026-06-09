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
                <h4>Web Development Journey</h4>
                <h5>Learning & Early Projects</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Started learning web development fundamentals including HTML, CSS, and JavaScript. Built responsive websites and explored modern frontend tools.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack & Mobile Developer</h4>
                <h5>Cross-Platform Development</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Built full stack applications using React and Next.js and started developing mobile apps using Flutter. Worked on integrating backend services and APIs.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI & Full Stack Developer</h4>
                <h5>Intelligent Software Solutions</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Developing AI chatbots, AI agents, and modern web applications using Python, Next.js, and LLM technologies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
