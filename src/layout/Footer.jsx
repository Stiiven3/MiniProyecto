import React from 'react'

import { Box, Container, Divider, IconButton, Link, Stack, Typography } from '@mui/material'
import { GitHub, LinkedIn } from '@mui/icons-material'
import DevChallengesIcon from '../components/DevChallengesIcon'

export default function Footer() {


  return (
    <Box component="footer" sx={{ marginTop: 'auto' }}>
      <Divider />
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            py: 4,
          }}
        />
         
            
            
          
      </Container>
    </Box>
  )
}
