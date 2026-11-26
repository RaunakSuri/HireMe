import { app } from "./app.js";
import { connectDB } from "./db/db.js";
import { userRouter } from "./routes/user.route.js";

app.use("/api/v1/user", userRouter);

app.listen(process.env.PORT || 8000, () => {
  connectDB();
  console.log(`Sever Listening at ${process.env.PORT}`);
});
