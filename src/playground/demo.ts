import { db_client } from '@/db/client';
import express from 'express';
import { LastFlights } from './last-flights';
import { FlightInfo } from './types/flights';

const app = express();
app.get("/", (req, res) => { res.send("Healthy!") })

const flights_db = db_client.db("nodeapi").collection<FlightInfo>("flights")

const LFInstance = new LastFlights(flights_db);
LFInstance.handler(app);

app.listen(3000, err => {
    if (err) console.error(err);
    console.log('Demo running')
});
