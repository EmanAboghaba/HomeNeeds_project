import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import "./index.css";
import HeroSection from "./components/HeroSection";
import ProductSlider from "./components/ProductSlider";
import ReviewSlider from "./components/ReviewSlider";
import Contact from "./components/Contact";
import Home from "./pages/Home";

export function App() {
  const Home = () => (
    <main>
      <section className=" relative w-full h-[600px] ">
        <HeroSection />
      </section>
      <section className="container relative w-full h-[600px] ">
        <ProductSlider />
      </section>
      <section className=" container relative w-full h-[500px] ">
        <ReviewSlider />
      </section>
      <section className=" container relative w-full h-[500px] ">
        <Contact />
      </section>
    </main>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <NavBar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
