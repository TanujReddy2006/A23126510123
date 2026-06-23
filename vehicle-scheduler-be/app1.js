
const express = require('express');
const axios = require('axios');
const {Logging}=require('../logging-middleware/Logging')
const app = express();
const PORT = 3001;

const TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2YWthZGF0YW51anJlZGR5LjIzLmNzZUBhbml0cy5lZHUuaW4iLCJleHAiOjE3ODIyMDE4MzMsImlhdCI6MTc4MjIwMDkzMywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjNmMDEwM2UwLTZkNjktNDRmMC04M2U4LWIzNTllYTFiMDk1ZSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZha2FkYSB0YW51aiByZWRkeSIsInN1YiI6IjAzMjdhN2FlLWIwMjEtNGY1YS1iMjdlLTllODA2OThmYjdhYSJ9LCJlbWFpbCI6InZha2FkYXRhbnVqcmVkZHkuMjMuY3NlQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJ2YWthZGEgdGFudWogcmVkZHkiLCJyb2xsTm8iOiJhMjMxMjY1MTAxMjMiLCJhY2Nlc3NDb2RlIjoiTVRxeGFyIiwiY2xpZW50SUQiOiIwMzI3YTdhZS1iMDIxLTRmNWEtYjI3ZS05ZTgwNjk4ZmI3YWEiLCJjbGllbnRTZWNyZXQiOiJuWnFFWUZwY0pTWnpLVUpDIn0.1AELbIlHNl-Za5ZxT0_YxzrA5Kaj7pRDXBWD14EAH9U";

const DEPOTS_API="http://4.224.186.213/evaluation-service/depots";
const VEHICLES_API="http://4.224.186.213/evaluation-service/vehicles";

const authHeader = { headers: { Authorization: `Bearer ${TOKEN}` } };

function getOptimal(capacity, items) {
    const n = items.length;
    const dp = Array.from({ length: n + 1 },()=>Array(capacity + 1).fill(0));
    for (let i = 1; i <= n; i++) {
        const duration = parseInt(items[i - 1].Duration);
        const impact = parseInt(items[i - 1].Impact);
        
        for (let w = 0; w <= capacity; w++) {
            if (duration <= w) {
                dp[i][w] = Math.max(impact + dp[i - 1][w - duration], dp[i - 1][w]);
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }
    return dp[n][capacity];
}

app.get('/calculate-schedule', async (req, res) => {
    try {
        const [depotRes, vehicleRes] = await Promise.all([
            axios.get(DEPOTS_API, authHeader),
            axios.get(VEHICLES_API, authHeader)
        ]);

        const results = depotRes.data.depots.map(depot => {
            const maxImpact = getOptimal(depot.MechanicHours, vehicleRes.data.vehicles);
            return { depotID: depot.ID, maxImpact };
        });
        Logging("backend","info","handler","calculate schedule api");
        res.json({ status: "success", data: results });
    } catch (error) {
        console.error("Error details:", error.response?.data || error.message);
        Logging("backend","error","handler"," error occured in calculate schedule api");
        res.status(500).json({ error: "Failed to fetch or process data" });
    }
});

app.listen(PORT, () => console.log(`Scheduler running on port ${PORT}`));