// const express=require('express');
// const {Logging}=require('../logging-middleware/Logging');
// const axios=require('axios');
// app=express();
// app.use(express.json());
// token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2YWthZGF0YW51anJlZGR5LjIzLmNzZUBhbml0cy5lZHUuaW4iLCJleHAiOjE3ODIxOTgzNDEsImlhdCI6MTc4MjE5NzQ0MSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjMxZDJiY2E5LWIxNTctNDgwNy1iMWJjLTMwNjA0NTgyZDcxYSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZha2FkYSB0YW51aiByZWRkeSIsInN1YiI6IjAzMjdhN2FlLWIwMjEtNGY1YS1iMjdlLTllODA2OThmYjdhYSJ9LCJlbWFpbCI6InZha2FkYXRhbnVqcmVkZHkuMjMuY3NlQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJ2YWthZGEgdGFudWogcmVkZHkiLCJyb2xsTm8iOiJhMjMxMjY1MTAxMjMiLCJhY2Nlc3NDb2RlIjoiTVRxeGFyIiwiY2xpZW50SUQiOiIwMzI3YTdhZS1iMDIxLTRmNWEtYjI3ZS05ZTgwNjk4ZmI3YWEiLCJjbGllbnRTZWNyZXQiOiJuWnFFWUZwY0pTWnpLVUpDIn0.qcJ13nmv3ZRS8tC4d00f36tit-R8SpnW3eHBGHE0Udo";
// async function getmechanics(){
// try{
//     const mechanics=await axios.get('http://4.224.186.213/evaluation-service/depots',
//     {headers:{

//         Authorization:`Bearer ${token}`
// }})
// return mechanics.data
// }catch(error){
//     console.error(error)

// }
// }
// mechanics=getmechanics();
// async function getveichles(){
// try{
//     const veichles=await axios.get('http://4.224.186.213/evaluation-service/vehicles',
//     {headers:{

//         Authorization:`Bearer ${token}`
// }})
// return veichles.data
// }catch(error){
//     console.error(error)

// }
// }async function main() {
//     const vehicles = await getveichles();

//     console.log("Type:", typeof vehicles);
//     console.log("Is Array:", Array.isArray(vehicles));

//     vehicles.vehicles.sort((a, b) => b.impact - a.impact);

//     console.log(vehicles);
// }
// main();
const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3000;

const TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2YWthZGF0YW51anJlZGR5LjIzLmNzZUBhbml0cy5lZHUuaW4iLCJleHAiOjE3ODIxOTk3MDcsImlhdCI6MTc4MjE5ODgwNywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjcyZTQxYzU5LTNjZWQtNGM0MS05YTY4LTIwYWFiMzhmOTEwNCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZha2FkYSB0YW51aiByZWRkeSIsInN1YiI6IjAzMjdhN2FlLWIwMjEtNGY1YS1iMjdlLTllODA2OThmYjdhYSJ9LCJlbWFpbCI6InZha2FkYXRhbnVqcmVkZHkuMjMuY3NlQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJ2YWthZGEgdGFudWogcmVkZHkiLCJyb2xsTm8iOiJhMjMxMjY1MTAxMjMiLCJhY2Nlc3NDb2RlIjoiTVRxeGFyIiwiY2xpZW50SUQiOiIwMzI3YTdhZS1iMDIxLTRmNWEtYjI3ZS05ZTgwNjk4ZmI3YWEiLCJjbGllbnRTZWNyZXQiOiJuWnFFWUZwY0pTWnpLVUpDIn0.Adx4brkCxu5hGJXDp8Rtn9jAxq-hkKYPuAFfNUMYHXg";

const DEPOTS_API="http://4.224.186.213/evaluation-service/depots";
const VEHICLES_API="http://4.224.186.213/evaluation-service/vehicles";

const authHeader = { headers: { Authorization: `Bearer ${TOKEN}` } };

function getOptimalSchedule(capacity, items) {
    const n = items.length;
    const dp = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));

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
            const maxImpact = getOptimalSchedule(depot.MechanicHours, vehicleRes.data.vehicles);
            return { depotID: depot.ID, maxImpact };
        });

        res.json({ status: "success", data: results });
    } catch (error) {
        console.error("Error details:", error.response?.data || error.message);
        res.status(500).json({ error: "Failed to fetch or process data" });
    }
});

app.listen(PORT, () => console.log(`Scheduler running on port ${PORT}`));