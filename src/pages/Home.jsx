import React from "react";
import styles from "./Home.module.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  return (
    <div className={`${styles.heroSection}`}>
      <div className="container py-5 text-white">
        <div className="text-center mb-5">
          <h1 className={`display-3 fw-bold ${styles.textGlow}`}>
            🌈 Basti Ki Pathshala
          </h1>
          <p className="fs-4 mt-3">
            Empowering youth through education and action. 💡
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-8">
            <div className={`shadow-lg ${styles.glassCard}`}>
              <h2 className="mb-4 text-center text-warning fw-bold">
                <i className="bi bi-stars me-2"></i> Internship Highlights
              </h2>
              <ul className="list-group list-group-flush fs-5">
                <li className="list-group-item bg-transparent text-white">
                  Volunteer as an Intern/Teacher
                </li>
                <li className="list-group-item bg-transparent text-white">
                  Work on real-world education projects
                </li>
                <li className="list-group-item bg-transparent text-white">
                  Get a certificate upon completion
                </li>
                <li className="list-group-item bg-transparent text-white">
                  Build impact in underserved communities
                </li>
                <li className="list-group-item bg-transparent text-white">
                  Improve your teamwork and communication
                </li>
              </ul>
              <div className="text-center mt-4 mb-3">
                <a
                  href="/register"
                  className={`btn btn-lg ${styles.glowButton}`}
                >
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
