import { Paper, Typography, Box, Card, CardContent } from '@mui/material'
import WorkIcon from '@mui/icons-material/Work'

function Experience() {
  const experiences = [
    {
      title: 'Frontend Developer Intern',
      company: 'Tech Company Inc.',
      period: '2024 - Present',
      description: 'Developed responsive web applications using React and Material UI. Collaborated with design team to implement user-friendly interfaces.'
    },
    {
      title: 'Freelance Web Developer',
      company: 'Self-Employed',
      period: '2023 - 2024',
      description: 'Created custom websites for small businesses. Managed client relationships and delivered projects on time.'
    }
  ]

  return (
    <Paper id="experience" elevation={3} sx={{ p: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <WorkIcon sx={{ mr: 1, color: '#1976d2' }} />
        <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold' }}>
          Experience
        </Typography>
      </Box>
      {experiences.map((exp, index) => (
        <Card key={index} sx={{ mb: 2, bgcolor: '#f5f5f5' }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              {exp.title}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {exp.company} | {exp.period}
            </Typography>
            <Typography variant="body2">
              {exp.description}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Paper>
  )
}

export default Experience