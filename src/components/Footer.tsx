import { Box, Typography } from '@mui/material'

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        textAlign: 'center',
        backgroundColor: '#f5f5f5',
        mt: 'auto'
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} Job Portal. All rights reserved.
      </Typography>
    </Box>
  )
}

export default Footer
