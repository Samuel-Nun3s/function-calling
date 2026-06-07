import OpenAI from "openai";
import readline from "readline";
import { tools } from "./definitions.js";
import { executeGetWeather, executeGetExchangeRate, executeSearchWeb } from "./handlers.js";

const client = new OpenAI();

// Histórico fora da função — persiste entre mensagens
const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [];

async function chat(userMessage: string): Promise<string> {
    messages.push({ role: "user", content: userMessage });

    while (true) {
        const response = await client.chat.completions.create({
            model: "gpt-4o",
            tools,
            messages
        });

        const choice = response.choices[0];

        // Modelo terminou — retorna a resposta final
        if (choice.finish_reason === "stop") {
            const text = choice.message.content ?? "";
            messages.push({ role: "assistant", content: text });
            return text;
        }

        // Modelo quer chamar tools
        if (choice.finish_reason === "tool_calls") {
            messages.push(choice.message);

            for (const toolCall of choice.message.tool_calls!) {
                if (toolCall.type !== "function") continue;

                const input = JSON.parse(toolCall.function.arguments);
                let result: string;

                switch (toolCall.function.name) {
                    case "get_weather":
                        result = executeGetWeather(input);
                        break;
                    case "get_exchange_rate":
                        result = String(await executeGetExchangeRate());
                        break;
                    case "search_web":
                        result = await executeSearchWeb(input);
                        break;
                    default:
                        result = "Tool não encontrada";
                }

                messages.push({
                    role: "tool",
                    tool_call_id: toolCall.id,
                    content: result
                });
            }
        }
    }
}

// Loop de chat no terminal
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function prompt() {
    rl.question("Você: ", async (userMessage: string) => {
        if (!userMessage.trim()) return prompt();

        const response = await chat(userMessage);
        console.log(`\nAssistente: ${response}\n`);
        prompt();
    });
}

console.log("Chat iniciado. Digite sua mensagem (Ctrl+C para sair).\n");
prompt();
