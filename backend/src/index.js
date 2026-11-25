import { app } from "./app.js";
import { connectDB } from "./db/db.js";

app.listen(process.env.PORT || 8000, () => {
  connectDB();
  console.log(`Sever Listening at ${process.env.PORT}`);
});
