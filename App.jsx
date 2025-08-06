import "./styles/main.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="hero-header">
      <div className="wrapper">
        <header>
          <Header />
          <Navbar />
        </header>
        <Hero />
      </div>
    </div>
  );
}

export default App;
