import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import RecentPlaces from "./components/RecentPlaces";
import HowItWorks from "./components/HowItWorks";
import Blog from "./components/Blog";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="overall">
      <Navbar />
      <Hero />
      <Categories />
      <RecentPlaces />
      <HowItWorks />
      <Blog />
      <Footer />
    </div>
  );
}

export default App;
