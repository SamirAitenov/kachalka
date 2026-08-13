import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TrainingGuide from './components/TrainingGuide'
import Nutrition from './components/Nutrition'
import Reviews from './components/Reviews'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <TrainingGuide />
        <Nutrition />
        <Reviews />
      </main>
      <Footer />
    </>
  )
}

export default App
