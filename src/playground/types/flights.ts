import { Document } from "mongodb";

export interface FlightInfo {

    id: string;
    origin: string;
    destination: string;
    airline: string;
    fuel: number; // in kg
    flight_time: number; // in minutes
    flight_date: string; // ISO 8601 date string
    flight_status: 'CNL' | 'ARR' | 'SCH' | 'ABR'; // enumerated values
    souls_onboard: number;
    aircraft_type: string;
    callsign: string;

};

