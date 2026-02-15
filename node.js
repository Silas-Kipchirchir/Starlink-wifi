const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());

app.post('/api/pay', async (req, res) => {
  const {phone, plan} = req.body;
  const payload = {
    platform: "mpesa",
    key1: "...",
    key2: "...",
    key3: "...",
    key4: "...",
    key5: "...",
    key6: "...",
    key7: "",
    priority: "1",
    phone: phone.replace(/^0/, '254'),
    amount: plan.price,
    plan: plan.title
  };

  try {
    const response = await fetch("https://app.billnasisolutions.com/selfcare/hotspot/", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    res.json(data);
  } catch(err){
    res.json({success:false, message:err.message});
  }
});

app.listen(3000, ()=>console.log("Server running on port 3000"));
