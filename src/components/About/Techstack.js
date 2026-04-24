import React from "react";
import { Col, Row } from "react-bootstrap";
import { BiCodeAlt, BiAtom, BiServer, BiMobileAlt, BiWrench } from "react-icons/bi";
import { FaDatabase, FaBrain } from "react-icons/fa";

const skills = [
  {
    icon: BiCodeAlt,
    title: "Programming Languages",
    items: "Python, Java, JavaScript, PHP, C++",
  },
  {
    icon: BiAtom,
    title: "Frontend Development",
    items: "HTML, CSS, JavaScript, React.js, Tailwind CSS",
  },
  {
    icon: BiServer,
    title: "Backend Development",
    items: "Laravel (PHP), REST APIs, MVC Architecture",
  },
  {
    icon: BiMobileAlt,
    title: "Mobile Development",
    items: "Android Development (Java), Android Studio",
  },
  {
    icon: FaDatabase,
    title: "Database Management",
    items: "MySQL, Database Design, SQL Queries",
  },
  {
    icon: BiWrench,
    title: "Tools & Technologies",
    items: "Git, GitHub, XAMPP, Visual Studio Code, Android Studio",
  },
  {
    icon: FaBrain,
    title: "Software Engineering Concepts",
    items: "OOP, SDLC, MVC Design Pattern, Data Structures & Algorithms",
  },
];

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {skills.map((skill) => {
        const Icon = skill.icon;
        return (
          <Col xs={12} md={6} lg={4} key={skill.title} className="skill-card-col">
            <div className="tech-icons skill-card">
              <div className="skill-card-icon">
                <Icon />
              </div>
              <div className="skill-card-body">
                <h4>{skill.title}</h4>
                <p>{skill.items}</p>
              </div>
            </div>
          </Col>
        );
      })}
    </Row>
  );
}

export default Techstack;
