import { app } from "./app.js";
import { connectDB } from "./db/db.js";
import { userRouter } from "./routes/user.route.js";
import { companyRouter } from "./routes/company.route.js";
import { jobRouter } from "./routes/job.route.js";
import { applicationRouter } from "./routes/application.route.js";

app.use("/api/v1/user", userRouter);
app.use("/api/v1/company", companyRouter);
app.use("/api/v1/job", jobRouter);
app.use("/api/v1/application", applicationRouter);

connectDB().then(() => {
  app.listen(process.env.PORT || 8000, () => {
    console.log(`Server Listening at ${process.env.PORT || 8000}`);
  });
});
