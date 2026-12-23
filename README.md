# Day 6 – Tool Calling in LLM


## What is Tool Calling?

Tool Calling allows an LLM to use external functions to get information or perform tasks.

An LLM cannot directly access our JavaScript functions.

Our application executes the function on behalf of the LLM.

## Why Do We Need Tool Calling?

LLMs do not automatically know real-time information.

For example:
- Current date
- Current time
- Live weather
- Latest stock prices

An LLM generates responses using the information available to it. It does not automatically know the current time.

We use tools to provide real-time information.

## How Does Tool Calling Work?

In this project, we created a custom tool called `getCurrentTime()`.

The flow is:

1. User asks a question.
2. LLM checks whether a tool is required.
3. If required, LLM sends a tool request.
4. Our JavaScript application reads the tool name.
5. JavaScript executes the requested function.
6. The function returns the result.
7. We send the result back to the LLM.
8. LLM generates the final answer.

## How Do We Call a Tool?

We define a JavaScript function:

```javascript
function getCurrentTime() {
    return new Date().toLocaleTimeString();
}
```

The LLM does not execute this function.

It only requests the tool by returning:

```xml
<tool>getCurrentTime</tool>
```

Our JavaScript application reads the tool name and executes the function.

Then we send the result back:

```xml
<tool_response>08:30:00 PM</tool_response>
```

The LLM uses this result to generate the final answer.

## What Is Custom Tool Calling?

In this project, we use a custom tool-calling approach.

We instruct the LLM to return a specific text format.

For example:

```xml
<tool>getCurrentTime</tool>
```

We extract the tool name using JavaScript.

Then we execute the corresponding function.

This approach helps us understand how tool calling works internally.

## What Is Built-in (Native) Tool Calling?

Most modern LLM APIs support native tool calling.

Instead of returning a tool name as plain text, the LLM returns a structured tool-call response.

Example:

```javascript
{
    name: "getCurrentTime",
    arguments: {}
}
```

Our application reads the tool call and executes the function.

The result is sent back to the LLM.

The LLM then generates the final response.

**Important:** Even with native tool calling, the LLM does not execute our JavaScript function. Our application executes it.

## Custom vs Native Tool Calling

| Custom Tool Calling | Native Tool Calling |
|---|---|
| Uses text-based signals | Uses structured tool calls |
| We extract tool names manually | API provides tool-call details |
| We define our own response format | API defines the format |
| We handle execution | We handle execution |

## Technologies Used

- Node.js
- JavaScript
- OpenAI SDK
- Groq API
- LLM (GPT OSS 20B)

## Key Learnings

- LLMs do not automatically know real-time information.
- LLMs can request external tools.
- JavaScript executes the requested functions.
- Tool results are sent back to the LLM.
- The LLM uses tool results to generate answers.
- Native tool calling provides a structured way to request tools.

## Project Goal

The goal of this project is to understand how LLMs request tools and how our application executes those tools to build a simple AI agent.

![alt text](<Screenshot 2026-12-23 at 8.01.58 PM.png>)