import { AppBar, Toolbar, Button, Typography, Box } from '@mui/material'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        {/* App Title */}
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Job Portal
        </Typography>

        {/* Navigation Links */}
        <Box>
          <Button
            color="inherit"
            component={NavLink}
            to="/"
          >
            Jobs
          </Button>

          <Button
            color="inherit"
            component={NavLink}
            to="/saved"
          >
            Saved Jobs
          </Button>

          <Button
            color="inherit"
            component={NavLink}
            to="/applied"
          >
            Applied
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
