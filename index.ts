import express from 'express'
import ip from 'ip'
const app=express();


app.get('/', (req, res) => {
    const ipAddress = ip.address();
    res.send(`server IP=${ipAddress}`);
});
app.listen(3000, () => {
    console.log('Server started on port 3000');
   }); 