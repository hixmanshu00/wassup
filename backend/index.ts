import { connectDB } from "./src/config/database.ts";
import app from "./src/app.ts";

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
