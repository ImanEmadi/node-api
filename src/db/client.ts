import { ServerApiVersion } from "mongodb";
import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017/";
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
export const db_client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

db_client.on('commandStarted', e => {
    console.log('Connection start');
})

db_client.on('error', err => {
    console.error(err);
})
