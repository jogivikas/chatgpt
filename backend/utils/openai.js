import "dotenv/config";

const getOpenAIAPIResponse = async (message) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: message,
        },
      ],
    }),
  };

  try {
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      options
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`OpenAI API Error: ${response.status} - ${errorText}`);

      if (response.status === 401) {
        return "Authentication Error: The OpenAI API key is invalid or missing. Please check your backend .env file.";
      } else if (response.status === 429) {
        return "Rate Limit Exceeded: You have hit the usage limits for the OpenAI API.";
      } else if (response.status >= 500) {
        return "OpenAI Server Error: The AI service is currently experiencing issues. Please try again later.";
      }

      return "Sorry, I'm having trouble connecting to the AI brain right now. Please check the server logs.";
    }

    const data = await response.json();
    return data.choices[0].message.content; //reply
  } catch (err) {
    console.error("Error in getOpenAIAPIResponse:", err);
    return "An internal error occurred while processing your request.";
  }
};

export default getOpenAIAPIResponse;
