import React, { useEffect, useState } from 'react'
import ButtonAppBar from '../components/ButtonAppBar'
import AutoSuggestSearch from '../components/AutoSuggestSearch'
import SearchBox from '../components/SearchBox'
import Suggestion from '../components/Suggestion'
import axios from 'axios'
import Hero from '../components/Hero'
import TopEscapes from '../components/TopEscapes'
import Map from '../components/Map'
import Footer from '../components/Footer'
import { Box } from '@mui/system'
import MapView from '../components/MapView'

const Home = () => {
  const [lat, setLat] = useState();
  const [lon, setLon] = useState();

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLat(pos.coords.latitude);
        setLon(pos.coords.longitude);
      });
    }
  }, [lat, lon]);

  return (
    <Box>
      <ButtonAppBar />
      <Hero />
      <TopEscapes />
      <MapView lat={lat || 19.076} lon={lon || 72.8777} zoom={5} />
      <Footer />

    </Box>
  )
}

export default Home
