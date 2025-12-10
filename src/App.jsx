import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Interests from './components/Interests'
import Experience from './components/Experience'
import Education from './components/Education'
import Projects from './components/Projects'
import { Container, Box } from '@mui/material'

function App() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <Container maxWidth="lg" sx={{ flex: 1, py: 4 }}>
        <Hero />
        <About />
        <Skills />
        <Interests />
        <Experience />
        <Education />
        <Projects />
      </Container>
      <Footer />
    </Box>
  )
}

export default App