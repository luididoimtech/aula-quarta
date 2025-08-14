import express from 'express';

const app = express();
const port: number = 3000;


app.listen(port, () => {
    console.log("Api iniciada na porta: " + port);
});

//http://localhost:3000/index
app.get('/index', (req, res)=> {
   res.send('OFERTAS MM!!!!!!!    CHEGA MAIS QUERO MEU EMPREGO')
})


