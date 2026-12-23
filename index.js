import dotenv from "dotenv";
import OpenAi from "openai";
import readline from "readline";

dotenv.config({ quiet: true });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false,
});

const client = new OpenAi({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});


async function chat(messages) {
  try {
    while (true) {
      const response = await client.chat.completions.create({
        messages,
        model: "openai/gpt-oss-20b",
        tool_choice: "none",
      });

      const llmResponse = response.choices[0].message.content;

      console.log("Assistant==>", llmResponse);

      // Check whether LLM requested a tool
      if (llmResponse.includes("<tool>")) {

        const toolName = llmResponse
          .split("<tool>")[1]
          .split("</tool>")[0]
          .trim();

        // Execute the requested tool
        if (toolName === "getCurrentTime") {
          const timeNow = new Date().toLocaleTimeString();

          // Store assistant's tool request
          messages.push({
            role: "assistant",
            content: llmResponse,
          });

          // Send tool response back to LLM
          messages.push({
            role: "user",
            content: `<tool_response>${timeNow}</tool_response>`,
          });
        } else {
          console.log("Unknown tool:", toolName);
          break;
        }

        // Continue loop so LLM can process tool response
        continue;
      }

      // Check whether LLM returned final answer
      if (llmResponse.includes("<answer>")) {
        const finalAnswer = llmResponse
          .split("<answer>")[1]
          .split("</answer>")[0];

        console.log("Final Answer:", finalAnswer);
        break;
      }

      console.log("Unexpected response format.");
      break;
    }
  } catch (error) {
    console.log("Error in Catch block:", error.message);
  }
}


async function main() {
  const messages = [
    {
      role: "system",
      content: `You are a helpful assistant.

            You have access to the following custom tools:

            - getCurrentTime(): Returns the current time.

            IMPORTANT RULES:
            1. Never use native function calling.
            2. Never invoke an actual API tool.
            3. Only communicate tool requests through plain text.
            4. If you need the current time, return exactly:

            <tool>getCurrentTime</tool>

            5. If no tool is required, return:

            <answer>Your response</answer>
            6. time will be sent into <tool_response>time</tool_response>
            `,
    },
  ];
  rl.question("You=>", async (userQ) => {
    const questionObj = {
      role: "user",
      content: userQ,
    };
    messages.push(questionObj);
    chat(messages);
    rl.close();
  });
}

main();
