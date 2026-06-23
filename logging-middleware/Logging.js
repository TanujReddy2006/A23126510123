const axios = require('axios');
token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2YWthZGF0YW51anJlZGR5LjIzLmNzZUBhbml0cy5lZHUuaW4iLCJleHAiOjE3ODIxOTM2MTksImlhdCI6MTc4MjE5MjcxOSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjY5ODRhYzBmLTFiNzItNDllYy1iMDI0LWUzMzA5YjE2YzRhZCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZha2FkYSB0YW51aiByZWRkeSIsInN1YiI6IjAzMjdhN2FlLWIwMjEtNGY1YS1iMjdlLTllODA2OThmYjdhYSJ9LCJlbWFpbCI6InZha2FkYXRhbnVqcmVkZHkuMjMuY3NlQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJ2YWthZGEgdGFudWogcmVkZHkiLCJyb2xsTm8iOiJhMjMxMjY1MTAxMjMiLCJhY2Nlc3NDb2RlIjoiTVRxeGFyIiwiY2xpZW50SUQiOiIwMzI3YTdhZS1iMDIxLTRmNWEtYjI3ZS05ZTgwNjk4ZmI3YWEiLCJjbGllbnRTZWNyZXQiOiJuWnFFWUZwY0pTWnpLVUpDIn0.876i1dg4Wcttm8oCyqBdBhMwWCNCAerUQfVUqa2OQtQ";
exports.Logging =async(stack,level,package,message)=>{
    try{
    await axios.post('http://4.224.186.213/evaluation-service/logs',
        {
            stack,
            level,
            package,
            message
        },
        {
            headers:{
                Authorization: `Bearer ${token}`
            }

        }
    
    )
    console.log ("log sent sucessfully")
}
catch(error){
    console.error(error.message)
}
}