import React from "react";
import "./Course.css";

const Course = (props) => {
  return (
    <div className="course_parent">
      <div className="course_banner">
        <h2>{props.heading}</h2>
        <p>{props.description}</p>
      </div>

      <div className="course_content">
        <h1>{props.title}</h1>
        <p>{props.subtitle}</p>
      </div>
    </div>
  );
};

export default Course;
