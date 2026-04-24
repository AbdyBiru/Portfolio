import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import icms from "../../Assets/Projects/icms.png";
import quizapp from "../../Assets/Projects/quizapp.jpg";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
          <Col md={6} lg={5} className="project-card" style={{ marginBottom: "30px" }}>
            <ProjectCard
              imgPath={icms}
              title="Web-Based Internship & Career Management System (ICMS)"
              description={[
                "Led my final year project team to design and develop a full-stack web application using React.js, Laravel, MySQL, Tailwind CSS, and REST APIs.",
                "Built 7 role-based dashboards, real-time chat, PDF letter generation, file uploads, and role-based authentication.",
                "Automated internship workflows, reduced manual processing, improved student-company matching, and centralized communication between students, departments, and employers.",
              ]}
              ghLink="https://github.com/AbdyBiru"
            />
          </Col>

          <Col md={6} lg={5} className="project-card" style={{ marginBottom: "30px" }}>
            <ProjectCard
              imgPath={quizapp}
              title="CS Exit Exam Quiz App"
              description={[
                "Designed and developed a mobile quiz application using Java and Android Studio to help students prepare for exit examinations.",
                "Built an interactive and user-friendly interface with real-time feedback.",
                "Improved student engagement and made exam preparation more effective.",
              ]}
              ghLink="https://github.com/AbdyBiru"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
