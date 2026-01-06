import express from "express";
import mongoose from "mongoose";
import Thread from "./models/Thread.js";
import authRoutes from "./routes/auth.js";
import chatRoutes from "./routes/chat.js";
import "dotenv/config";
import cors from "cors";

const app = express();

const PORT = 8080;

app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api", chatRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
});

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, { family: 4 });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.log(err);
  }
};
// app.post("/test", async (req, res) => {
//   const options = {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
//     },
//     body: JSON.stringify({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "user",
//           content: req.body.message,
//         },
//       ],
//     }),
//   };
//   try {
//     const response = await fetch(
//       " https://api.openai.com/v1/chat/completions",
//       options
//     );
//     const data = await response.json();
//     console.log(data.choices[0].message.content);
//     res.send(data.choices[0].message.content);
//   } catch (err) {
//     console.log(err);
//   }
// });
