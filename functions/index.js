const functions = require("firebase-functions");
const {Configuration, OpenAIApi} = require("openai");

// Load API key securely from Firebase config
const configuration = new Configuration({
  apiKey: functions.config().openai.key,
});

const openai = new OpenAIApi(configuration);

// Cloud Function: AI Document Generator
exports.generateDoc = functions.https.onRequest(async (req, res) => {
  try {
    const prompt = req.body.prompt || "Write a simple document";

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{role: "user", content: prompt}],
    });

    res.json({
      result: response.choices[0].message.content,
    });
  } catch (error) {
    console.error("OpenAI API Error:", error);
    res.status(500).send("Error generating document");
  }
});
