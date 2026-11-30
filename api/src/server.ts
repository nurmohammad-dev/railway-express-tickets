import app from "./app.ts";
import { connectToMongoDB } from "./config/db.ts";

console.log("Server is running on port 5000");
app.listen(5000, () => {
    connectToMongoDB();
});