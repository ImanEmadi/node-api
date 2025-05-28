import { db_client } from "@/db/client";
import { Application } from "express";
import { Collection, Document, Filter } from "mongodb";

export class NodeAPI<D extends Document = Document> {

    method?: "all" | "get" | "post" | "put" | "delete" | "patch" | "options" | "head"
    resource_name?: string
    list_columns?: string[]
    page_size?: number
    private collection: Collection<D>

    public constructor(col: Collection<D>) {
        this.collection = col
    }

    public handler(app: Application): void {
        // mandatory fields
        if (!this.resource_name)
            throw new Error(`class ${this.constructor.name} is missing resource_name property.`);
        if (!this.list_columns)
            throw new Error(`class ${this.constructor.name} is missing list_columns property.`);
        if (!this.collection)
            throw new Error(`class ${this.constructor.name} is missing collection property.`);

        const method = this.method || "get"
        const page_size = this.page_size || 25
        const doc = this.list_columns.reduce<Record<string, any>>((prev, curr) => { prev[curr] = 1; return prev; }, { _id: 0 })

        app[method](this.resource_name, (req, res) => {
            this.collection.find({}, { limit: page_size, projection: doc }).toArray().then(data => {
                res.json({ ok: 1, message: "", payload: data });
            }).catch(err => {
                console.error(err);
                res.json({ ok: 0, message: "Server Error." });
            })

        })

    }
}