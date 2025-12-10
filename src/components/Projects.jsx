import { Paper, Typography, Box, Card, CardContent, CardActions, Button, Grid, Chip } from '@mui/material'
import FolderIcon from '@mui/icons-material/Folder'
import GitHubIcon from '@mui/icons-material/GitHub'
import LaunchIcon from '@mui/icons-material/Launch'

function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce application with user authentication, product management, and payment integration.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Task Management System',
      description: 'Group project for managing tasks and team collaboration with real-time updates.',
      technologies: ['React', 'Firebase', 'Material UI'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'A responsive weather application that displays current weather and forecasts using external APIs.',
      technologies: ['React', 'OpenWeather API', 'Chart.js'],
      github: '#',
      demo: '#'
    }
  ]

  return (
    <Paper id="projects" elevation={3} sx={{ p: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <FolderIcon sx={{ mr: 1, color: '#1976d2' }} />
        <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold' }}>
          Featured Projects
        </Typography>
      </Box>
      <Grid container spacing={3}>
        {projects.map((project, index) => (
          <Grid item xs={12} md={6} lg={4} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#1976d2' }}>
                  {project.title}
                </Typography>
                <Typography variant="body2" paragraph>
                  {project.description}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {project.technologies.map((tech, i) => (
                    <Chip key={i} label={tech} size="small" variant="outlined" />
                  ))}
                </Box>
              </CardContent>
              <CardActions>
                <Button size="small" startIcon={<GitHubIcon />} href={project.github}>
                  Code
                </Button>
                <Button size="small" startIcon={<LaunchIcon />} href={project.demo}>
                  Demo
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Paper>
  )
}

export default Projects
