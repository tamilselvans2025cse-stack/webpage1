import React from "react";
import "./App.css";
import Course from "./Course";
import data from "./data";

function App() {
  return (
    <div>
      <div className="parent">

        <h1>{data.mainHeading}</h1>

        <h2>
          {data.subHeading}
          <br />
          <span>{data.highlightText}</span>
        </h2>

        <p>{data.mainDescription}</p>

        <div className="buttons">
          <button className="btn1">{data.buttonOne}</button>
          <button className="btn2">{data.buttonTwo}</button>
        </div>

      </div>

      <Course
        heading={data.courseHeading}
        description={data.courseDescription}
        title={data.courseTitle}
        subtitle={data.courseSubtitle}
      />

    </div>
  );
}

export default App;