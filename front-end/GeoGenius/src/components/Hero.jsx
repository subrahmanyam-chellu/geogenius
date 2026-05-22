import { Box, Typography } from '@mui/material'
import React from 'react'
import SearchBox from './SearchBox'

const Hero = () => {
    return (
        <Box sx={{ padding: { xs: '25px', sm: '50px' } }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, maxWidth: '600px', margin: '0 auto' }}>
                <Typography variant='subtitle1' sx={{ textTransform: 'uppercase', textAlign: 'center', color:'gray' }}>Location discovery, reimagined</Typography>
                <Typography sx={{fontSize:{xs:'2.5rem', md:'4.5rem'}, textTransform: 'none', textAlign: 'center', fontWeight:'bolder', fontFamily:'-mox-initail' }}>Find your next somewhere.</Typography>
                <Typography sx={{fontSize:{xs:'1rem', md:'1.5rem'}, textTransform: 'none', textAlign: 'center', color:'FieldText', fontFamily:'-moz-initial' }}>Wander helps you discover cities, landmarks and hidden gems anywhere on Earth. Type a place and get instant, real-world suggestions powered by Openstreet Maps.</Typography>
                <SearchBox />
            </Box>
        </Box>
    )
}

export default Hero
