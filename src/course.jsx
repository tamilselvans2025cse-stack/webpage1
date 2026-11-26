import React from "react";
import "./Course.css";

const Course = () => {
  return (
    <div className="course_parent">
      <div className="course_banner">
        <h2>Learners Today, Leaders Tomorrow</h2>

        <p>
          With our continuous research and development, we provide
          <br />
          you with an excellent Aptitude training.
        </p>
      </div>

      <div className="course_content">
        <h1>Our Courses</h1>

        <p>
          Explore a wide range of curated courses for every learner. Structured
          to enhance knowledge, skills, and career growth.
        </p>
      </div>
    </div>
  );
};

export default Course;
