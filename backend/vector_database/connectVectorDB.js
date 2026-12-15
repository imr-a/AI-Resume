const { Index } = require('@upstash/vector');
require("dotenv").config({ path: "../secret.env" });

const url = process.env.VECDB_URI || process.env.UPSTASH_VECTOR_REST_URL;
const token = process.env.VECDB_TOKEN || process.env.UPSTASH_VECTOR_REST_TOKEN;

let index;
if (!url || !token) {
    console.warn("Upstash Vector credentials are not set; vector database features disabled.");
    index = {
        query: async () => [],
        upsert: async () => null,
    };
} else {
    index = new Index({
        url,
        token
    });
}

module.exports = { index };
