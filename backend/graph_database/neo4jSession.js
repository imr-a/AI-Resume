const neo4j = require('neo4j-driver');
require("dotenv").config({ path: "../secret.env" });

const USER_NAME = process.env.NEO4J_USER;
const PASSWORD = process.env.NEO4J_PASSWORD;
const NEO4J_URI = process.env.NEO4J_URI;

let driver;
if (!USER_NAME || !PASSWORD || !NEO4J_URI) {
    console.warn('Neo4j environment variables are not set; graph database features disabled.');
    driver = {
        session: () => ({
            run: async () => ({ records: [] }),
            writeTransaction: async () => {},
            close: async () => {},
        }),
        close: async () => {},
    };
} else {
    driver = neo4j.driver(
       NEO4J_URI,
       neo4j.auth.basic(USER_NAME, PASSWORD)
    );
}

module.exports = driver;