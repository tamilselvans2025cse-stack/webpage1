import React from "react";
import "./App.css";
import Course from "./Course";

function App() {
  return (
    <div>
      <div className="parent">
        <h1>Aptitude Guru Hem</h1>

        <h2>
          At AGH, we shape futures and build skills that
          <br />
          <span>ignite your career journey.</span>
        </h2>

        <p>
          Where Success Meets Opportunity! Are you ready to embark on a
          transformative journey towards success? At Aptitude Guru Hem, we are
          committed to providing you with the essential skills and knowledge to
          excel in your professional endeavors. Our expert training in aptitude
          and coding equips you to conquer every challenge, from company
          interview assessments to prestigious coding platforms like{" "}
          <u>LeetCode</u>, <u>GeeksForGeeks</u>, <u>HackerRank</u>, and more.
        </p>

        <div className="buttons">
          <button className="btn1">Start Your Learning</button>
          <button className="btn2">Join a Live Demo</button>
        </div>
      </div>

      <Course />
    </div>
  );
}

export default App;
