import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIAPIResponse from "../utils/openai.js";

const router = express.Router();
//test
router.post("/test", async (req, res) => {
  try {
    const thread = new Thread({
      threadId: "test",
      title: "testing new thread",
    });
    const savedThread = await thread.save();
    res.send(savedThread);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});
//getallthread
router.get("/thread", async (req, res) => {
  try {
    const threads = await Thread.find({}).sort({ updatedAt: -1 });
    //decensding order
    res.json(threads);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to fetch threads" });
  }
});

//get single thread
router.get("/thread/:threadId", async (req, res) => {
  const { threadId } = req.params;
  try {
    const thread = await Thread.findOne({ threadId });
    if (!thread) {
      return res.status(404).json({ error: "thread not found" });
    }
    res.json(thread.messages);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to fetch thread" });
  }
});
//delete thread
router.delete("/thread/:threadId", async (req, res) => {
  const { threadId } = req.params;
  try {
    const thread = await Thread.findOneAndDelete({ threadId });
    if (!thread) {
      return res.status(404).json({ error: "thread not found" });
    }
    res.json({ message: "thread deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to delete thread" });
  }
});

// //update thread
// router.put("/thread/:threadId", async (req, res) => {
//   const { threadId } = req.params;
//   const { title } = req.body;
//   try {
//     const thread = await Thread.findOneAndUpdate({ threadId }, { title });
//     if (!thread) {
//       return res.status(404).json({ error: "thread not found" });
//     }
//     res.json(thread);
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ error: "failed to update thread" });
//   }
// });
//post
router.post("/chat", async (req, res) => {
  const { threadId, message } = req.body;
  try {
    const thread = await Thread.findOne({ threadId });
    if (!thread) {
      thread = new Thread({
        threadId,
        title: message,
        messages: [
          {
            role: "user",
            content: message,
          },
        ],
      });
    } else {
      thread.messages.push({
        role: "user",
        content: message,
      });
    }
    const openaiResponse = await getOpenAIAPIResponse(message);
    thread.messages.push({
      role: "assistant",
      content: openaiResponse,
    });
    thread.updatedAt = Date.now();
    await thread.save();

    res.json({ reply: openaiResponse });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to save message" });
  }
});

export default router;
