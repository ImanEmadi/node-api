import { NodeAPI } from "@/core";
import { FlightInfo } from "./types/flights";
import { Collection } from "mongodb";


export class LastFlights extends NodeAPI<FlightInfo> {

    public constructor(col: Collection<FlightInfo>) {
        super(col);
        this.resource_name = "/last-flights"
        this.method = "post"

        this.list_columns = [
            "id",
            "airline",
            "origin",
            "destination"
        ]

        this.page_size = 25
    }

}