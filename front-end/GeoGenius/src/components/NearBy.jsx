import { Box, Button, CircularProgress, Typography } from '@mui/material'
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { CompareContext } from './CompareContext';
import BasicTable from './BasicTable';

const NearBy = ({ data, placeData }) => {
  const [places, setPlaces] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const noPlace = "No related places found";
  const navigate = useNavigate();
  const [compare, setCompare] = useState(false);
  const columns = [{ field: 'name', headerName: 'Name', width: 200 },
  { field: 'rating', headerName: 'Rating', width: 200 },
  { field: 'sentiment', headerName: 'Sentiment', width: 300 },
  { field: 'price', headerName: 'Price range', width: 200 },
  { field: 'hours', headerName: 'Opening hours', width: 200 },]
  const { compareList, addToCompare, resetCompare } = useContext(CompareContext);

  useEffect(() => {
    const fetchNearBy = async () => {
      setLoading(true);
      const url = `${import.meta.env.VITE_BACKEND_URL}/nearby_places`;
      const body = `[out:json];area[name="${data?.address.city}"]->.searchArea;node[${data?.class}=${data?.type}](area.searchArea);out 5;`;

      try {
        const response = await axios.post(url, body);
        setPlaces(response.data.elements || []);
      } catch (error) {
        console.error("Error fetching nearby places:", error.response?.status, error.message);
        setPlaces([]); // ensure UI shows "No places"
        if (error.response?.status >= 500) {
          setTimeout(fetchNearBy, 2000); // retry after delay
        }
      } finally {
        setLoading(false);
      }
    };

    if (data && !places) {
      fetchNearBy();
    }
  }, [data]);

  const add = (data, placeData) => {
    const obj = {
      "name": data.name,
      "rating": placeData.ratings.average_rating,
      "sentiment": placeData.sentiment_analysis.overall_sentiment,
      "price": placeData.structured_information.price_range,
      "hours": placeData.structured_information.opening_hours
    }

    addToCompare(obj);

  };

  const setCompares = (compare) => {
    setCompare(!compare)
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: { xs: '90%', sm: '70%', md: '50%' }, p: 2, gap: 2, boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)', "&:hover": { boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.2)' }, borderRadius: '8px' }}>
      <Typography variant='h5' sx={{ fontWeight: 'bold' }}><i className="fas fa-store"></i> Similar nearby places & Compare</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2, flexWrap: 'wrap' }}>
        {
          loading ? <CircularProgress sx={{alignSelf:'center'}}></CircularProgress> : places ? places.map((item, index) => (
            <Typography variant='subtitle1' key={index} sx={{ width: 'auto', p: 1, border: '2px solid black', borderRadius: '25px', textAlign: 'center', fontWeight: 'bold', "&:hover": { cursor: 'pointer' } }} onClick={() => { navigate(`/details`, { state: { name: item.tags?.name, data: "" } }); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>📍 {item.tags?.name || noPlace}</Typography>
          )) : <Typography variant='subtitle1' sx={{ width: 'auto', p: 1, border: '2px solid black', borderRadius: '25px', textAlign: 'center', fontWeight: 'bold' }}>📍 {noPlace}</Typography>
        }
      </Box>

      { placeData && <Box sx={{ display: 'flex', justifyContent: 'space-around', gap: 1 }}>
        {compareList.length <= 3 && <Button variant='contained' color='primary' onClick={() => { add(data, placeData); }} sx={{ borderRadius: '25px', textTransform: 'none' }}>Compare this</Button>}
        {compareList.length > 0 && <Button variant='contained' color='error' onClick={() => { resetCompare(); }} sx={{ borderRadius: '25px', textTransform: 'none' }}>Reset</Button>}
        {compareList.length >= 2 && <Button variant='contained' color='success' onClick={() => { setCompares(compare) }} sx={{ borderRadius: '25px', textTransform: 'none' }}>{compare ? "Close" : `Compare ${compareList.length > 0 ? compareList.length : "Compare"}`}</Button>}
      </Box>}
      {
        (compare && compareList.length>1) &&
        <Box>
          <BasicTable compareList={compareList} />
        </Box>
      }
    </Box>
  )
}

export default NearBy
