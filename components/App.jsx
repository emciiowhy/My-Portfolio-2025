import "../styles/main.css";
import Header from "./Header";
import Navbar from "./Navbar";
import Hero from "./Hero";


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
