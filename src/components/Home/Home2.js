import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/abdi.png";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m a Computer Science graduate with a CGPA of 3.98 and Gold Medal distinction. I have a strong academic foundation and have successfully passed the national exit exam.
              <br />
              <br />
              I’m proficient in
              <i>
                <b className="purple">
                  {" "}
                  Java, Python, MySQL, C++, JavaScript, Node.JS, PHP, and Laravel{" "}
                </b>
              </i>
              — and I enjoy working on full-stack web development and mobile applications.
              <br />
              <br />
              My key areas of interest include developing
              <i>
                <b className="purple">
                  {" "}
                  Web Applications, Android Apps,{" "}
                </b>
              </i>
              and solving real-world problems through software.
              <br />
              <br />
              Whenever possible, I love building projects with
              <b className="purple"> Laravel </b> and modern frameworks like{" "}
              <i>
                <b className="purple">React.js</b> and{" "}
                <b className="purple">Android Studio</b>.
              </i>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
