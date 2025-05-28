import { Document } from "mongodb";

export interface FlightInfo extends Document {
    id: string;
    timestamp: string; // ISO datetime
    airline: string;
    plane_type: string;
    souls_onboard: number;
    origin: string;
    destination: string;
    flight_number: string;
    gate: string;
    status: string;
    altitude_ft: number;
    speed_knots: number;
    latitude: number;
    longitude: number;
    departure_time: string; // ISO datetime
    arrival_time: string;   // ISO datetime
    fuel_percentage: number;
    cargo_weight_kg: number;
    tail_number: string;
    pilot_name: string;
    copilot_name: string;
    weather_conditions: string;
    maintenance_status: string;
    air_traffic_control_clearance: boolean;
    wifi_enabled: boolean;
    emergency_equipment_onboard: boolean;
    last_maintenance: string; // ISO date
    flight_duration_minutes: number;
    meal_service: string;
    in_flight_entertainment: boolean;
    seat_capacity: number;
    crew_members: number;
};

