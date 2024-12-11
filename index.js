const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
require('dotenv').config();

const port = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.g4p4k.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// console.log(uri)

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

    const myDB = client.db("myDB");
    const equipmentCollection = myDB.collection('equipmentCollection');
    const userCollection = myDB.collection('users');

    // read-all-Equipment from db
    app.get('/equipments', async (req, res) => {
      const cursor = equipmentCollection.find().limit(6)
;
      const result = await cursor.toArray();
      res.send(result)
    })
    // read-specific-Equipment from db
    // app.get('/equipments', async (req, res) => {
    //   console.log(req.query);

    //   const { search } = req.query;
    //   console.log(search)
    //   let option = {};
    //   if (search) {
    //     let option = { userEmail: search }
    //   }

    //   const cursor = equipmentCollection.find(option);
    //   const result = await cursor.toArray();
    //   console.log(result);
    //   res.send(result);

    // })

    // read-specific-Equipment from db
    app.get('/equipments/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await equipmentCollection.findOne(query);
      res.send(result)
    })

       // add-Equipment to db
    app.post('/equipments', async (req, res) => {

      const newEquipment = req.body;
      console.log("new equipment:", newEquipment);
      const result = await equipmentCollection.insertOne(newEquipment);
      res.send(result)
    })

    //update-equipment-in-DB

    app.put('/equipments/:id', async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: true };
      const updatedDoc = {
        $set: req.body,
      }
      const result = await equipmentCollection.updateOne(filter, updatedDoc, options);
      res.send(result);
    })


    // delete
    app.delete('/equipments/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await equipmentCollection.deleteOne(query);
      res.send(result)
    })
    // users

    // app.get('/users', async (req, res) => {
    //   const cursor = userCollection.find();
    //   const result = await cursor.toArray();
    //   res.send(result);
    // })
    // app.get('/users/:id', async (req, res) => {
    //   const id = req.params.id;
    //   const query = { _id: new ObjectId(id) };
    //   const result = await userCollection.findOne(query);
    //   res.send(result)
    // })

    // app.post('/users', async (req, res) => {
    //   const newUser = req.body;
    //   console.log("newUser:", newUser);

    //   const result = await userCollection.insertOne(newUser)
    //   res.send(result);
    // })

    // app.put('/users/:id', async (req, res) => {
    //   const id = req.params.id;
    //   const filter = { _id: new ObjectId(id) };
    //   const options = { upsert: true };
    //   const updatedDoc = {
    //     $set: req.body,
    //   }
    //   const result = await userCollection.updateOne(filter, updatedDoc, options);
    //   res.send(result);
    // })


  }




  finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);















app.get('/', (req, res) => {
  res.send("sports-store-server starts!")
})
app.listen(port, () => {
  console.log(`port is running on port no.: ${port}! ! :)`)
})