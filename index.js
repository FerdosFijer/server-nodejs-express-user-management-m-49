const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('I am get data and I will show you on browser ');
})

const users =[
    {id:1, name: 'Shakil', email:'shakil@example.com'},
    {id:2, name: 'Rafiaa', email:'rafi@example.com'},
    {id:3, name: 'Rafitt', email:'rafitt@example.com'},
]
app.get('/users', (req, res) => {
    res.send(users)
})

app.post('/users', (req, res) => {
  console.log('data in the request', req.body);

  const newUsera = req.body;
  newUsera.id = users.length + 1 ;
  users.push(newUsera);
  res.send({success:true, data:newUsera, message:'post method is working'});
});



app.listen(port, () => {
  console.log(`Server or express app running on cmd port ${port}`)
})