import { Paper, Typography, Box, Chip, Grid } from '@mui/material'
import CodeIcon from '@mui/icons-material/Code'

function Skills() {
  const skills = [
    'JavaScript', 'React', 'Node.js', 'Python',
    'HTML5', 'CSS3', 'Material UI', 'Git',
    'MongoDB', 'Express.js', 'REST APIs', 'Vite'
  ]

  return (
    <Paper id="skills" elevation={3} sx={{ p: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <CodeIcon sx={{ mr: 1, color: '#1976d2' }} />
        <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold' }}>
          Skills
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {skills.map((skill, index) => (
          <Grid item key={index}>
            <Chip 
              label={skill} 
              color="primary" 
              variant="outlined"
              sx={{ fontSize: '1rem', py: 2.5 }}
            />
          </Grid>
        ))}
      </Grid>
    </Paper>
  )
}

export default Skills