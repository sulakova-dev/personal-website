import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import ThemeToggle from "./ui/ThemeToggle/ThemeToggle";
import StarsBackground from "./ui/StarsBackground/StarsBackground";

function App() {
  return (
    <>
      <ThemeToggle className="desktop-theme-toggle" />
      <StarsBackground />

      <Header />

      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;