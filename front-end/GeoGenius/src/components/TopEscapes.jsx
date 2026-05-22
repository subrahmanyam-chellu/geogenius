import { Box, Card, Divider, Typography } from '@mui/material'
import React, { useState } from 'react';
import restuarant from '../assets/restaurant.svg';
import bank from '../assets/bank.svg';
import beauty from '../assets/beauty.svg';
import education from '../assets/education.svg';
import entertainment from '../assets/entertainment.svg';
import government from '../assets/government.svg';
import park from '../assets/park.svg';
import shoppingmall from '../assets/shoppingmall.svg';
import temple from '../assets/temple.svg';

const TopEscapes = () => {
  const [topEscapes] = useState([
    { img: restuarant, name: "Restaurants" },
    { img: entertainment, name: "Entertainment halls" },
    { img: park, name: "Parks" },
    { img: shoppingmall, name: "Shopping malls" },
    { img: beauty, name: "Beauty parlours" },
    { img: bank, name: "Bank" },
    { img: temple, name: "Temple" },
    { img: government, name: "Government offices" },
    { img: education, name: "Education institutes" }
  ]);

  return (
    <Box sx={{ padding: { xs: '25px', sm: '50px' }, display:'flex', flexDirection:'column', justifyContent:'center', background:'linear-gradient(180deg, #f8ecec 0%, #5f5959d4 100%)' }}>
      <Typography variant='h4' sx={{textAlign:'flex-start', fontWeight: 'bolder', fontFamily: '-moz-initial', mb: 3, color:'FieldText' }}>Top escapes</Typography>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, flexWrap: 'wrap', gap: 2, justifyContent: 'center', alignItems: 'center' }}>
        {topEscapes.map((item, index) => (
          <Card key={index} sx={{ width: 300, height: 250, p: 1, "&:hover":{cursor:'pointer', transform:"scale(1.05)"} }}>
            <img
              src={item.img}
              alt={item.name}
              style={{ width: '99%', height: '180px', objectFit: 'contain', border:'2px solid gray', borderRadius:'4px' }}
            />
            <Divider sx={{ borderBottomWidth:3, borderColor:'gray' }} />
            <h3 style={{textAlign:'center'}}>{item.name}</h3>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default TopEscapes;
