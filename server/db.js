import pg from "pg"
import dotenv from "dotenv"

dotenv.config();

//Now I need to create a "pool" for connection to database at supabase (that link in .env)
//don't forget that the word "Pool" after the pg. is with capital "P". - It is a class in the pg library

const db= new pg.Pool({
    connectionString: process.env.DB_CONN,
})

export default db;  // don't forget to export it if you are making this to be "reusable"!!!