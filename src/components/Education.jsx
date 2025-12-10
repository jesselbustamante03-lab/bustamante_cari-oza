import { Paper, Typography, Box, Card, CardContent } from '@mui/material'
import SchoolIcon from '@mui/icons-material/School'

function Education() {
  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University Name',
      period: '2021 - 2025',
      description: 'Focused on software development, data structures, and algorithms. Dean\'s List recipient.'
    },
    {
      degree: 'Senior High School - STEM',
      school: 'High School Name',
      period: '2019 - 2021',
      description: 'Graduated with honors. Member of the Computer Club and participated in programming competitions.'
    }
  ]

  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <SchoolIcon sx={{ mr: 1, color: '#1976d2' }} />
        <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold' }}>
          Education
        </Typography>
      </Box>
      {education.map((edu, index) => (
        <Card key={index} sx={{ mb: 2, bgcolor: '#f5f5f5' }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              {edu.degree}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {edu.school} | {edu.period}
            </Typography>
            <Typography variant="body2">
              {edu.description}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Paper>
  )
}

export default Education