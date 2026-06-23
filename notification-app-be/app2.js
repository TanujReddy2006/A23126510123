
const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3001;
const NOTIFICATIONS_API="http://4.224.186.213/evaluation-service/notifications";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2YWthZGF0YW51anJlZGR5LjIzLmNzZUBhbml0cy5lZHUuaW4iLCJleHAiOjE3ODIyMDA2NDksImlhdCI6MTc4MjE5OTc0OSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjNiZjQ0NjdmLTBmMjgtNGJhZS04OGY4LTljZmIxYjRiNWY1MiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZha2FkYSB0YW51aiByZWRkeSIsInN1YiI6IjAzMjdhN2FlLWIwMjEtNGY1YS1iMjdlLTllODA2OThmYjdhYSJ9LCJlbWFpbCI6InZha2FkYXRhbnVqcmVkZHkuMjMuY3NlQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJ2YWthZGEgdGFudWogcmVkZHkiLCJyb2xsTm8iOiJhMjMxMjY1MTAxMjMiLCJhY2Nlc3NDb2RlIjoiTVRxeGFyIiwiY2xpZW50SUQiOiIwMzI3YTdhZS1iMDIxLTRmNWEtYjI3ZS05ZTgwNjk4ZmI3YWEiLCJjbGllbnRTZWNyZXQiOiJuWnFFWUZwY0pTWnpLVUpDIn0.lygD6oJlakCT8gHWo8JQYKFJ1XiDbTICPLPu_B6-dos";
const weights = {
    "Placement": 3,
    "Result": 2,
    "Event": 1
};
async function getTop() {
    try {
        const response = await axios.get(NOTIFICATIONS_API, {
            headers: { Authorization: `Bearer ${TOKEN}` }
        });

        let notifications=response.data.notifications;
        notifications.sort((a, b) => {
            const weightA=weights[a.Type]||0;
            const weightB=weights[b.Type]||0;

            if (weightB!==weightA) {
                return weightB-weightA;
            }
            return new Date(b.Timestamp) - new Date(a.Timestamp);
        });
        return notifications.slice(0, 10);
    } catch (error) {
        console.error("Error fetching notifications:", error.message);
    }
}
app.get('/not')

// getTop().then(topNotifications => {
//     console.log("Top 10 Priority Notifications:");
//     console.log(JSON.stringify(topNotifications, null, 2));
// });