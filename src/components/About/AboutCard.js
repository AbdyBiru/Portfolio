import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Abdi Biru</span>{" "}
            from <span className="purple">Addis Ababa, Ethiopia</span>.
            <br />
            <br />
            I am a Computer Science graduate from{" "}
            <span className="purple">Ambo University</span> with a CGPA of 3.98 and{" "}
            <span className="purple">Gold Medal distinction</span> for outstanding academic performance. I have also successfully passed the{" "}
            <span className="purple">National Exit Exam</span>.
            <br />
            <br />
            My main focus is{" "}
            <span className="purple">full-stack web development</span> and{" "}
            <span className="purple">mobile application development</span>, with strong hands-on experience in{" "}
            <span className="purple">Laravel (PHP), React.js, MySQL, Java, and Android Studio</span>.
            <br />
            <br />
            I have worked on impactful academic projects such as the{" "}
            <span className="purple">Web-Based Internship & Career Management System</span> and the{" "}
            <span className="purple">CS Exit Exam Quiz App</span>, where I applied software engineering principles to solve real-world problems.
            <br />
            <br />
            I also gained practical exposure during a short internship at{" "}
            <span className="purple">Ethio Telecom</span>, supporting network and system operations.
            <br />
            <br />
            Outside of coding, I enjoy activities that keep me creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Reading 📖
            </li>
            <li className="about-activity">
              <ImPointRight /> Watching Movies 🎬
            </li>
            <li className="about-activity">
              <ImPointRight /> Volunteering 🤝
            </li>
            <li className="about-activity">
              <ImPointRight /> Playing Football ⚽
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            Strive to build things that make a difference!
          </p>
          <footer className="blockquote-footer">Abdi</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
