import React from 'react'
import { 
  Navbar, 
  Nav, 
  Container, 
  Row, 
  Col, 
  Card, 
  Button, 
  Badge, 
  Form 
} from 'react-bootstrap';
import Navigation from './Components/Navigation.jsx';
import Projects from './Components/Projects.jsx';
import Contact from './Components/Contact.jsx';
import Hero from './Components/Hero.jsx';
export default function App() {
  return (
    <div>
      <Navigation />
      <Hero />
      <Projects />
      <Contact />
    </div>
  )
}  