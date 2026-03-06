export default async function handler(req: Request) {
  const clientId = process.env.PAYOS_CLIENT_ID;
  const apiKey = process.env.PAYOS_API_KEY;
  const checksum = process.env.PAYOS_CHECKSUM_KEY;

  return new Response(
    JSON.stringify({
      PAYOS_CLIENT_ID: clientId,
      PAYOS_API_KEY: apiKey,
      PAYOS_CHECKSUM_KEY: checksum
    }),
    {
      headers: { "Content-Type": "application/json" }
    }
  );
}
