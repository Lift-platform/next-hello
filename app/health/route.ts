// The fast path a health check can use while the homepage is slow.
export function GET() {
  return new Response("ok");
}
