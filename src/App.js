import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <span className="brand">Anne. Site</span>
      <div className="links">
        <Link to="/" className="link">Home</Link>
        <Link to="/about" className="link">About</Link>
        <Link to="/contact" className="link">Contact</Link>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div className="page">
      <div className="card">
        <h1>Hello! 👋</h1>
        <p>Welcome to my website.</p>
        <p>Use the menu above to go to different pages.</p>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="page">
      <div className="card">
        <h1>About 📖</h1>
        <p>This site was built using React and React Router.</p>
        <p>Created for ITPS205 Final Activity.</p>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <div className="page">
      <div className="card">
        <h1>Contact 📬</h1>
        <p>Feel Free to Reach Out!</p>
        <p>Email: lestergenton@email.com</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <footer className="footer">Made by Anne.</footer>
    </BrowserRouter>
  );
}

export default App;