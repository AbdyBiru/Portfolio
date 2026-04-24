import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { AiOutlineMail, AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { IoMdCall } from "react-icons/io";
import { GoLocation } from "react-icons/go";

function Contact() {
  return (
    <Container fluid className="contact-section" id="contact">
      <Container className="contact-content">
        <Row className="justify-content-center">
          <Col lg={8} className="contact-hero text-center">
            <h1 className="heading">Contact Me</h1>
            <p className="contact-lead">
              I’m available for new opportunities, freelance work, and collaboration.
              Reach out by phone, email, LinkedIn, or GitHub, or send a direct message below.
            </p>
          </Col>
        </Row>

        <Row className="contact-links-row">
          <Col md={3} sm={6} className="contact-link-card">
            <div className="contact-link-icon">
              <IoMdCall />
            </div>
            <h4>Phone</h4>
            <p>
              <a href="tel:+251947100941">+251 947 100 941</a>
            </p>
          </Col>
          <Col md={3} sm={6} className="contact-link-card">
            <div className="contact-link-icon">
              <AiOutlineMail />
            </div>
            <h4>Email</h4>
            <p>
              <a href="mailto:abdibiru777@gmail.com">abdibiru777@gmail.com</a>
            </p>
          </Col>
          <Col md={3} sm={6} className="contact-link-card">
            <div className="contact-link-icon">
              <AiFillGithub />
            </div>
            <h4>GitHub</h4>
            <p>
              <a
                href="https://github.com/AbdyBiru"
                target="_blank"
                rel="noreferrer"
              >
                github.com/AbdyBiru
              </a>
            </p>
          </Col>
          <Col md={3} sm={6} className="contact-link-card">
            <div className="contact-link-icon">
              <FaLinkedinIn />
            </div>
            <h4>LinkedIn</h4>
            <p>
              <a
                href="https://www.linkedin.com/in/abdybiru"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/abdybiru
              </a>
            </p>
          </Col>
        </Row>

        <Row className="justify-content-center contact-form-row">
          <Col lg={8}>
            <div className="contact-form-box">
              <h2>Leave a Message</h2>
              <p>
                Share your project idea, ask a question, or request a quote. I’ll get back to you quickly.
              </p>
              <Form
                action="mailto:abdibiru777@gmail.com"
                method="post"
                encType="text/plain"
              >
                <Form.Group className="mb-3" controlId="contactForm.Name">
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" placeholder="Your name" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="contactForm.Email">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Your email" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="contactForm.Message">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={6}
                    placeholder="Describe your project or question"
                  />
                </Form.Group>

                <Button type="submit" className="contact-submit-btn">
                  Send Message
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Contact;
