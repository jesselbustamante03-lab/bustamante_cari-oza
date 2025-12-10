import { Paper, Typography, Box } from '@mui/material'
import InfoIcon from '@mui/icons-material/Info'

function About() {
  return (
    <Paper id="about" elevation={3} sx={{ p: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <InfoIcon sx={{ mr: 1, color: '#1976d2' }} />
        <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold' }}>
          About Me
        </Typography>
      </Box>
      <Typography variant="body1" paragraph sx={{ lineHeight: 1.8 }}>
        I am a passionate developer with a strong foundation in web technologies. 
        I love creating intuitive and dynamic user experiences that solve real-world problems.
      </Typography>
      <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
        With a keen eye for detail and a commitment to excellence, I continuously 
        strive to learn new technologies and improve my craft. I believe in writing 
        clean, maintainable code and collaborating with teams to deliver exceptional results.
      </Typography>
    </Paper>
  )
}

export default About