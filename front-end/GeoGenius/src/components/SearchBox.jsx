import React, { useEffect, useRef, useState } from 'react'
import { Box, CircularProgress, Typography } from '@mui/material';
import Suggestion from './Suggestion';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const SearchBox = () => {

    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [recents, setRecents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [accessToken, setAccessToken] = useState({});
    const [recent, setRecent] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // const tokenData = JSON.parse(localStorage.getItem('token'));
        // if (tokenData && tokenData.access_token) {
        //     const expiryTime = tokenData.date + tokenData.expiresIn;
        //     if (Date.now() < expiryTime) {
        //         setAccessToken(tokenData.access_token);
        //     } else {
        //         getAccessToken();
        //     }
        // } else {
        //     getAccessToken();
        // }

        // if(localStorage.getItem('token')){
        //     const tokenData = JSON.parse(localStorage.getItem('token'));
        //     const expiryTime = tokenData.date + tokenData.expiresIn;
        //     if (Date.now() < expiryTime) {
        //         setAccessToken(tokenData.access_token);
        //     }else{
        //         getAccessToken();
        //     }
        // }else{
        //     getAccessToken();
        // }
        
        // setSuggestions(JSON.parse(localStorage.getItem("recents")));
        // console.log(suggestions);

        setRecents(JSON.parse(localStorage.getItem("recents"))||[]);

        const handler = setTimeout(async () => {
            if (query.trim().length >= 3) {
                setLoading(true);
                const results = await fetchSuggestions(query);
                setSuggestions(results);
                setLoading(false);
            } else {
                setSuggestions([]);
            }
        }, 300);

        return () => clearTimeout(handler);
    }, [query]);

    useEffect(()=>{
        if(loading||suggestions.length>0){
            setRecent(false);
        }
    },[loading, suggestions]);

    const handleClick = (suggestion) => {
        setQuery(suggestion);
        setSuggestions([]);
    };

    const fetchSuggestions = async (query) => {
        if (!query.trim()) return [];

        const token = accessToken || await getAccessToken();
        if (token) {
            try {
                // const response = await axios.get(
                //     `${import.meta.env.VITE_BACKEND_URL}/suggestions`,
                //     {
                //         params: { query: query, access_token: token }
                //     }
                // );

                const response = await axios.get(
                    `${import.meta.env.VITE_BACKEND_URL}/auto_complete`,
                    {
                        params: { place: query }
                    }
                );
                return response.data || [];
            } catch (err) {
                console.error(err);
                return [];
            }
        } else {
            await getAccessToken();
            return [];
        }
    };

    async function getAccessToken() {
        const url = `${import.meta.env.VITE_BACKEND_URL}/gettoken`;
        const response = await axios.get(url);

        const token = {
            "access_token": `${response.data.access_token}`,
            "date": `${Date.now()}`,
            "expiresIn": "86100000" // 23h 55m in ms
        };

        setAccessToken(token.access_token);
        localStorage.setItem('token', JSON.stringify(token));

        return token.access_token;
    }

    const handleRecents = (data) => {

        if (!recents.some(item => item.name === data.name)) {
            recents.unshift(data);
            if (recents.length > 5) recents.pop();
            localStorage.setItem("recents", JSON.stringify(recents));
            setRecents(recents);
        }
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxHeight: '400px' }} >
            <Box sx={{ display: 'flex', alignItems: 'center', maxWidth: { xs: '300px', sm: '360px' }, maxHeight: '35px', borderRadius: (suggestions.length > 0 || loading)||recent ? '8px 8px 0 0' : '8px', padding: '3px', border: '2px solid #302e2e6e', "&:focus-within": { borderColor: '#0f85c5' }, mb: 0 }}>
                <input type='text' placeholder='search locations' value={query} onChange={(e) => setQuery(e.target.value)} onFocus={()=>{setRecent(true)}} onBlur={()=>{setTimeout(()=>setRecent(false),)}} style={{ border: "none", outline: 'none', width: '360px', height: '35px', fontFamily: '-moz-initial', fontSize: 16, fontWeight: 'bold' }}></input>
                {/* <Box component="img" src='src/assets/search.svg' alt='search' sx={{ widows: '24px', height: '24px', mr: 1, "&:hover": { cursor: 'pointer' } }} onClick={() => { handleRecents(suggestions[0]); navigate(`/details`, { state: { data: suggestions[0] } }); }}></Box> */}
                <Box sx={{ widows: '24px', height: '24px', mr: 1, "&:hover": { cursor: 'pointer' } }} onClick={() => { handleRecents(suggestions[0]); navigate(`/details`, { state: { data: suggestions[0] } }); }}><Typography sx={{fontSize:'1.2rem'}}>🔍</Typography></Box>
            </Box>
            {(loading && suggestions.length == 0) &&
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: { xs: '300px', sm: '360px' }, maxHeight: '365px', borderRadius: '0 0 8px 8px', padding: '3px', border: '2px solid #0f85c5', "&:focus-within": { borderColor: '#0f85c5' } }}>
                    <CircularProgress sx={{ width: { xs: '16px', sm: '32px' }, height: { xs: '16px', sm: '24px' } }} />
                    <Typography variant='body2' color='error'>Loading...</Typography>
                </Box>
            }
            {(suggestions.length > 0) &&
                <Box sx={{ display: 'flex', flexDirection: 'column', overflowY: 'auto', overflowX: 'hidden', alignItems: 'flex-start', width: { xs: '300px', sm: '360px' }, maxHeight: '365px', borderRadius: '0 0 8px 8px', padding: '3px', border: '2px solid #0f85c5', "&:focus-within": { borderColor: '#0f85c5' } }} >
                    {suggestions.map((item, index) => (
                        //<Suggestion key={index} location={item.placeName} address={item.placeAddress} eLoc={item.eLoc} click={handleClick} />
                        <Suggestion key={index} location={item.name} address={item.display_name} eLoc={item} click={handleClick} recent={handleRecents} onClick={() => { handleRecents(item) }} />
                    ))}
                    {(recent && recents.length>0) && recents.map((item, index) => (
                        //<Suggestion key={index} location={item.placeName} address={item.placeAddress} eLoc={item.eLoc} click={handleClick} />
                        <Suggestion key={index} location={item.name} eLoc={item} click={handleClick} recent={handleRecents} onClick={() => { handleRecents(item) }} />
                    ))}
                </Box>
            }
            {(recent && recents.length>0) &&
                <Box sx={{ display: 'flex', flexDirection: 'column', overflowY: 'auto', overflowX: 'hidden', alignItems: 'flex-start', width: { xs: '300px', sm: '360px' }, maxHeight: '365px', borderRadius: '0 0 8px 8px', padding: '3px', border: '2px solid #0f85c5', "&:focus-within": { borderColor: '#0f85c5' } }}>
                    <Typography variant='body2' sx={{color: '#302e2e', fontFamily:'sans-serif' }}>Recents...</Typography>
                    { recents.map((item, index) => (
                        //<Suggestion key={index} location={item.placeName} address={item.placeAddress} eLoc={item.eLoc} click={handleClick} />
                        <Suggestion key={index} location={item.name} eLoc={item} click={handleClick} recent={handleRecents} onClick={() => { handleRecents(item) }} />
                    ))}
                </Box>
            }
        </Box>
    )
}

export default SearchBox
