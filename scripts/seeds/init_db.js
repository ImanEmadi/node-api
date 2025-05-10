const flight_data = require('./flights.json');
const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = "mongodb://localhost:27017/";
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
}
);

async function run() {
    try {
        await client.connect();
        // Sends a ping to confirm a successful connection
        const db = client.db("nodify");
        const flights_col = db.collection('flights');
        const count = await flights_col.countDocuments({}, { limit: 1 });
        if (count > 0) return console.log('flights data already exists.');
        const r = await flights_col.insertMany(flight_data);
        console.log('Done inserting');
        console.dir(r);
    } finally {
        await client.close();
    }
}
run().catch(console.dir);