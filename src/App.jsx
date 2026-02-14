import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from "./components/Header/Header"
import NavMenu from "./components/NavMenu/NavMenu"
import Hero from "./components/Hero/Hero"
import About from "./components/About/About"
import Expertise from "./components/Expertise/Expertise"
import Consulting from "./components/Consulting/Consulting"
import Clinic from "./components/Clinic/Clinic"
import FAQ from "./components/FAQ/FAQ"
import Contact from "./components/Contact/Contact"
import Footer from "./components/Footer/Footer"
import Gallery from "./components/Gallery/Gallery"

// Home page component that contains all the main sections
function HomePage() {
    return (
        <>
            <Hero />
            <About />
            <Expertise />
            <Consulting />
            <Clinic />
            <FAQ />
            <Contact />
        </>
    )
}

export default function App() {
    return (
        <Router>
            <div className="viewport">
                <Header />
                <NavMenu />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/gallery" element={<Gallery />} />
                </Routes>
                <Footer />
            </div>
        </Router>
    )
}