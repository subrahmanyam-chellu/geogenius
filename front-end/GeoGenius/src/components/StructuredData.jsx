import { Box, Card, CardContent, Typography } from '@mui/material'
import React from 'react'

const StructuredData = ({ data }) => {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: { xs: '98%', sm: '70%', md: '50%' }, p: 2, gap: 2, boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)', "&:hover": { boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.2)' }, borderRadius: '8px' }}>
            <Typography variant='h5' sx={{ fontWeight: 'bold' }}><i className="fas fa-clock"></i> Structured info</Typography>
            <Card>
                <CardContent>
                    <Typography><span style={{ fontSize: '20px', fontWeight: 'bold' }}>🕐 Opening hours:</span> {data?.structured_information.opening_hours}</Typography>
                    <Typography><span style={{ fontSize: '20px', fontWeight: 'bold' }}>☎️ Phone:</span> {data?.structured_information.contact_details.phone}</Typography>
                    <Typography><span style={{ fontSize: '20px', fontWeight: 'bold' }}>📧 Email:</span> {data?.structured_information.contact_details.email}</Typography>
                    <Typography><span style={{ fontSize: '20px', fontWeight: 'bold' }}>🌐 Website:</span> {data?.structured_information.contact_details.website}</Typography>
                    <Typography><span style={{ fontSize: '20px', fontWeight: 'bold' }}>✨ Amenities:</span> </Typography>
                    <Box sx={{display:'felx', flexDirection:'row'}}>
                        {
                            data?.structured_information.amenities?.map((item, index) => (
                                <Typography key={index}>{item}, </Typography>
                            ))
                        }
                    </Box>
                    <Typography><span style={{ fontSize: '20px', fontWeight: 'bold' }}>💰 Price range:</span>{data?.structured_information.price_range}</Typography>
                </CardContent>
            </Card>
        </Box>
    )
}

export default StructuredData
