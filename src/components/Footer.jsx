import { Box, Typography, Container } from '@mui/material'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <Box 
      component="footer" 
      sx={{ 
        bgcolor: '#1976d2', 
        color: 'white', 
        py: 3, 
        mt: 'auto' 
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="body1" align="center">
          © {currentYear} Created by Jessel Bustamante | All Rights Reserved
        </Typography>
      </Container>
    </Box>
  )
}

export default Footer