const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

const url = "mongodb+srv://pranaykadam2025_db_user:VV6mn8TkC2AjGddq@ssapp.ivkwceu.mongodb.net/?appName=ssapp";
const client = new MongoClient(url);


app.post("/save", async (req, res) => {
  try {
    await client.connect();

    const db = client.db("ss30dec25");
    const coll = db.collection("student");

    const doc = {
      name: req.body.name,
      company: req.body.company,
      ctc: req.body.ctc
    };

    const result = await coll.insertOne(doc);
    res.send(result);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// START SERVER
app.listen(9000, () => {
  console.log("ready to serve @ 9000");
});
