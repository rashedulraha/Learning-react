import "./App.css";
import FeatureSection from "./component/FeatureSection";
import HeroSection from "./component/HeroSection";
import Navbar from "./component/Navbar";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto pt-20 px-6">
        <HeroSection />
        <FeatureSection />
      </div>
    </>
  );
};

export default App;
