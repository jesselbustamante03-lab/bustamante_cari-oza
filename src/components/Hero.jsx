import { Box, Typography, Avatar } from '@mui/material'

function Hero() {
  return (
    <Box 
      sx={{ 
        textAlign: 'center', 
        py: 8,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 2,
        color: 'white',
        mb: 4
      }}
    >
      <Avatar
        sx={{ 
          width: 150, 
          height: 150, 
          margin: '0 auto 20px',
          border: '4px solid white'
        }}
        alt="Your Name"
        src="/profile.jpg"
      >
        YN
      </Avatar>
      <Typography variant="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
       Jessel Bustamante
      </Typography>
      <Typography variant="h5" sx={{ opacity: 0.9 }}>
        Full Stack Developer | Tech Enthusiast
      </Typography>
    </Box>
  )
}

export default Hero