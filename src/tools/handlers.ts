import "dotenv/config";

// Simulação da função real — aqui você chamaria uma API de verdade
function executeGetWeather(input: { city: string; unit?: string }): string {
    const unit = input.unit ?? "celsius";
    return `25°C (${unit}), ensolarado em ${input.city}`;
}

async function executeGetExchangeRate() {
    const response = await fetch(`https://v6.exchangerate-api.com/v6/${process.env.EXCHANGE_RATE_API_KEY}/latest/USD`,
        {
            method: "GET",
        }
    )

    const data = await response.json();
    return data.conversion_rates.BRL;
}

async function executeSearchWeb(input: { query: string }): Promise<string> {
    const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(input.query)}&format=json&no_redirect=1`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.AbstractText) {
        return data.AbstractText;
    }

    if (data.RelatedTopics?.length > 0) {
        return data.RelatedTopics
            .slice(0, 3)
            .map((t: { Text?: string }) => t.Text)
            .filter(Boolean)
            .join("\n");
    }

    return "Nenhum resultado encontrado.";
}

export { executeGetWeather, executeGetExchangeRate, executeSearchWeb };