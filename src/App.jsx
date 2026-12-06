import "./App.css";
import NavBar from "./components/navBar";
import { Route, Routes, useLocation } from "react-router-dom";
import HomePage from "./pages/homePage";
import AboutPage from "./pages/aboutPage";
import ContactPage from "./pages/contactPage";
import ProjectPage from "./pages/projectPage";
import Faq from "./components/faq";
import Footer from "./components/footer";
import AnimatedCursor from "./components/animatedCursor";
import { useEffect } from "react";

function App() {
  const location = useLocation();

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <AnimatedCursor />
      <NavBar />

<Routes>
  <Route path="/" element={<HomePage/>}/>

    <Route path="/about" element={<AboutPage/>}/>
      <Route path="/contact" element={<ContactPage/>}/>
      <Route path="/projects" element={<ProjectPage/>}/>

</Routes>
<Faq />
<Footer />
    </>
  );
}

export default App;
