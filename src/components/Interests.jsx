import { Paper, Typography, Box, List, ListItem, ListItemIcon, ListItemText } from '@mui/material'
import FavoriteIcon from '@mui/icons-material/Favorite'
import SportsEsportsIcon from '@mui/icons-material/SportsEsports'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import MusicNoteIcon from '@mui/icons-material/MusicNote'
import CameraAltIcon from '@mui/icons-material/CameraAlt'

function Interests() {
  const interests = [
    { icon: <SportsEsportsIcon />, text: 'Gaming and Game Development' },
    { icon: <MenuBookIcon />, text: 'Reading Tech Blogs and Books' },
    { icon: <MusicNoteIcon />, text: 'Listening to Music' },
    { icon: <CameraAltIcon />, text: 'Photography' }
  ]

  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <FavoriteIcon sx={{ mr: 1, color: '#1976d2' }} />
        <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold' }}>
          Interests
        </Typography>
      </Box>
      <List>
        {interests.map((interest, index) => (
          <ListItem key={index}>
            <ListItemIcon sx={{ color: '#1976d2' }}>
              {interest.icon}
            </ListItemIcon>
            <ListItemText primary={interest.text} />
          </ListItem>
        ))}
      </List>
    </Paper>
  )
}

export default Interests