const express = require("express");
const cors = require("cors");       
const axios = require("axios");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(express.json());

// (선택) 프론트 개발용 도메인 허용
app.use(cors({ origin: ["https://ksoup34.cafe24.com"] }));
const get_page = require('./routes/get'); 


// health
app.get("/", (req, res, next) => {
    console.log("health check");
    res.json("안녕하세요.");
    next();
});

// OAuth callback (카페24)
app.use('/get_page', get_page); 

// OAuth callback (카페24)
app.get("/auth/callback", async (req, res) => {
    const { code, mall_id } = req.query;
    try {
        const tokenRes = await axios.post(`https://${mall_id}.cafe24api.com/api/v2/oauth/token`, null, {
        params: {
            grant_type: "authorization_code",
            code,
            redirect_uri: process.env.REDIRECT_URI,
            client_id: process.env.CAFE24_CLIENT_ID,
            client_secret: process.env.CAFE24_CLIENT_SECRET,
        },
        });
        // TODO: DB 저장 등 처리
        return res.json({ success: true, token: tokenRes.data });
    } catch (e) {
        return res.status(400).json({ success: false, error: e.response?.data || e.message });
    }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));