import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import PersonIcon from '@mui/icons-material/Person'

function Header() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <AppBar position="sticky" sx={{ bgcolor: '#1976d2' }}>
      <Toolbar>
        <PersonIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          My Portfolio
        </Typography>
        <Box>
          <Button color="inherit" onClick={() => scrollToSection('about')}>About</Button>
          <Button color="inherit" onClick={() => scrollToSection('skills')}>Skills</Button>
          <Button color="inherit" onClick={() => scrollToSection('experience')}>Experience</Button>
          <Button color="inherit" onClick={() => scrollToSection('projects')}>Projects</Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Header