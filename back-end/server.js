const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
require('dotenv').config({ quiet: true });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: process.env.FRONTEND_URL
}));

app.use(bodyParser.json());
app.use(bodyParser.text({ type: "*/*" }));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/gettoken', async (req, res) => {
    const url = "https://outpost.mappls.com/api/security/oauth/token";
    const params = new URLSearchParams();
    params.append('grant_type', 'client_credentials');
    params.append('client_id', process.env.CLIENT_ID);
    params.append('client_secret', process.env.CLIENT_SECRET);
    try {
        const response = await axios.post(url, params);
        const result = response.data.access_token;
        console.log("Access Token:", result);
        res.json({ access_token: result });
    } catch (err) {
        console.error(err);
    }
});

app.get('/suggestions', async (req, res) => {
    const query = req.query.query;
    const accessToken = req.query.access_token;

    try {
        const response = await axios.get(
            "https://atlas.mappls.com/api/places/search/json",
            {
                params: { query: query, region: "IND" },
                headers: { Authorization: `bearer ${accessToken}` }
            });
        res.json(response.data.suggestedLocations || []);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch place details" });
    }
});

app.get("/place_details", async (req, res) => {
    const url =
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent";

    const headers = {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_KEY,
    };

    const body = {
        contents: [
            {
                parts: [
                    {
                        text: `Return ONLY a valid JSON object with the following structure for the place. it's place name is ${req.query.name}, latitude is ${req.query.lat} and longitude is ${req.query.lon}. The JSON object should be in the following format and should contain realistic values relevant to the place.

 {
  "place_details": {
    "name": "...",
    "location": "...",
    "description": "...", // A brief description of the place, text only
    "category": "...",
    "coordinates": {
      "latitude": ...,
      "longitude": ...
    }
  },
  "images": {
    "interior": ["..."],   // At least one image and it can any image but looks like interior if possible it relevant to the place
    "exterior": ["..."],   // At least one image and it can any image but looks like exterior if possible it relevant to the place
    "general": ["..."]     // At least one image and it can any image but looks like general if possible it relevant to the place
  },
  "ratings": {
    "average_rating": ...,
    "total_reviews": ...,
    "total_ratings": ...
    "latest_10_reviews": [
      {
        "reviewer_name": "...",
        "review_text": "...",
        "sentiment": "positive/neutral/negative"
                    }]},
  "nearby_places": [
    {
      "name": "...",
      "distance": "... km",
      "type": "..."
    }
  ]
  "sentiment_analysis": {
    "positive_count": ..., // for reviews only not for ratings
    "neutral_count": ...,  // for reviews only not for ratings
    "negative_count": ..., // for reviews only not for ratings
    "overall_sentiment": "positive/neutral/negative",
    "total_reviews": ...,
    "summary_of_reviews": "..." // A brief summary of the reviews mainly feedback and keyhilights, text only
  },
  "structured_information": {
    "opening_hours": "...",
    "contact_details": {"phone": "...", "email": "...", "website": "..."},
    "amenities": ["...", "...", "..."],
    "price_range": "...",
     }
}

⚠️ Rules:
- Output must be **only** the JSON object, no extra text, no slashes or escape characters.
- Ensure **images** contain at least one entry for each type (interior, exterior, general).
- Fill all fields with realistic values relevant to the place.
- Do not include explanations, markdown, or commentary — just the JSON.
`,
                    },
                ],
            },
        ],
        generationConfig: {
            response_mime_type: "application/json",
        },
    };

    try {
        const response = await axios.post(url, body, { headers });

        const generatedText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

        const jsonObject = JSON.parse(generatedText);

        res.json(jsonObject);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch place details" });
    }
});

app.get("/auto_complete", async (req, res) => {
    const url = `https://nominatim.openstreetmap.org/search?q=${req.query.place}&format=json&addressdetails=1&limit=${req.query.limit||10}&countrycodes=in`;
    const headers = {
        "User-Agent": "geogenius/1.0"
    };
    try {
        const response = await axios.get(url, { headers });
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch autocomplete suggestions" });
    }
});

app.get("/coordinates", async (req, res) => {
    const url = `https://nominatim.openstreetmap.org/search?q=${req.query.place}&format=json&addressdetails=1&limit=1&countrycodes=in`;
    const headers = {
        "User-Agent": "geogenius/1.0"
    };
    try {
        const response = await axios.get(url, { headers });
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch autocomplete suggestions" });
    }
});

// app.get("/nearby_places", async (req, res) => {
//     const url = `https://overpass-api.de/api/interpreter`;
//     body = `[out:json][timeout:25];
// area["name"=${req.query.city}]->.searchArea;
// (
//   node["amenity"=${req.query.category}](area.searchArea);
//   znode[${req.query.type}](area.searchArea);
// ) ->.places;
// out center 10;`;

//     try {
//         const response = await axios.post(url, body, {
//             headers: { "Content-Type": "text/plain" },
//         });
//         res.json(response.data);
//     } catch (error) {
//         console.error("Error fetching nearby places:", error.message);
//         res.status(500).json({ error: "Failed to fetch nearby places" });
//     }
// });

app.post("/nearby_places", async (req, res) => {
    const url = `https://overpass-api.de/api/interpreter`;
    const body = req.body;

    try{
        const response = await axios.post(url, body, {
            headers: { "Content-Type": "text/plain",
                       "User-Agent": "geogenius/1.0"    
             },
        });
        res.json(response.data);

    }catch(error){
        res.status(500).json({ error: `Failed to fetch nearby places - ${error.message}` });
        console.error("Error fetching nearby places:", error.message);
    }
});

app.get("/tile_url", (req, res) => {
  const { lat, lon, zoom = 13 } = req.query;
  res.json({
    urlTemplate: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: "© OpenStreetMap contributors",
    center: [parseFloat(lat), parseFloat(lon)],
    zoom: parseInt(zoom),
    maxZoom: 19,
  });
});


app.listen(process.env.PORT || 5000, () => { console.log("Server Started......") });