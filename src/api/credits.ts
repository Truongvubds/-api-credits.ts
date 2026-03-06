export default async function handler(req: Request) {
  const clientId = process.env.2617f9b3-f2d7-4e7d-87b1-67cf1a684d57;
  const apiKey = process.env.33b0957a-f993-4b20-b628-cbc7acf8c62d;
  const checksum = process.env.b4317032bad070ef2733accd4cd5a1820f15f97bbd1d28044123154d82c65698;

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
