import "dotenv/config";

async function main() {
  const url = process.env.MEMOREX_API_URL;
  const apiKey = process.env.MEMOREX_API_KEY;

  if (!url || !apiKey) {
    throw new Error("Missing MemoRex API configuration");
  }
  console.log({
    url,
    keyLoaded: Boolean(apiKey),
    keyLength: apiKey.length,
  });
  const response = await fetch(`${url.replace(/\/$/, "")}/v1/inference/health`, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });

  if (!response.ok) {
    throw new Error(`${response.status}: ${await response.text()}`);
  }

  console.log(await response.json());
}

main().catch(console.error);
