import dotenv from "dotenv";
import OpenAi from "openai";
import readline from "readline";

dotenv.config({ quiet: true });


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal:false
});


const client = new OpenAi({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});


async function chat(messages){
try {
    
    const response = await client.chat.completions.create({
    messages:messages,
    model: "openai/gpt-oss-20b",
  });

  console.log("Assistant==>", response.choices[0].message.content);

} catch (error) {
    console.log("Errorin Catch block")
}

}

async function main(){
    const messages =[];
    rl.question('You=>',async (userQ)=>{
        const questionObj ={
            role:'user',
            content:userQ
        }
        messages.push(questionObj);
        chat(messages)
        rl.close();
    })

}

main()