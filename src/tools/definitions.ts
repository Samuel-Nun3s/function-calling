import OpenAI from "openai";

// 1. Definição das tools — name, description, parameters (JSON Schema)
export const tools: OpenAI.Chat.ChatCompletionTool[] = [
    {
        type: "function",
        function: {
            name: "get_weather",
            description: "Retorna o clima atual de uma cidade. Use quando o usuário perguntar sobre o tempo.",
            parameters: {
                type: "object",
                properties: {
                    city: {
                        type: "string",
                        description: "Nome da cidade, ex: 'São Paulo, BR'"
                    },
                    unit: {
                        type: "string",
                        enum: ["celsius", "fahrenheit"],
                        description: "Unidade de temperatura"
                    }
                },
                required: ["city"]
            }
        }
    },
    {
        type: "function",
        function: {
            name: "get_exchange_rate",
            description: "Retorna o preço o Dolar. Use quando o usuario perguntar o preço do dolar"
        }
    },
    {
        type: "function",
        function: {
            name: "search_web",
            description: "Retorne pesquisas feitas na internet. Use quando o usuario te pedir para pesquisar algo na internet",
            parameters: {
                type: "object",
                properties: {
                    q: {
                        type: "string",
                        description: "O texto ou termo que sera usado para fazer a pesquisa"
                    }
                }
            }
        }
    }
];