const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
const PORT = 3000;

// 보안을 위해 여기에 본인의 API KEY를 넣으세요
const RIOT_API_KEY = 'RGAPI-0939d521-d777-48ac-8886-9a65d45b56de';

app.use(cors());
app.use(express.static('.')); // 현재 디렉토리의 정적 파일을 제공합니다.
app.use(express.json());

// 소환사 정보를 가져오는 엔드포인트
app.get('/api/summoner/:name', async (req, res) => {
    try {
        const summonerName = req.params.name;
        // 라이엇 API 호출 (Riot ID 도입으로 인해 호출 방식이 다를 수 있음)
        const response = await axios.get(`https://kr.api.riotgames.com/lol/summoner/v4/summoners/by-name/${encodeURIComponent(summonerName)}?api_key=${RIOT_API_KEY}`);
        res.json(response.data);
    } catch (error) {
        res.status(error.response?.status || 500).json({ error: '데이터를 가져오지 못했습니다.' });
    }
});

app.listen(PORT, () => {
    console.log(`서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});