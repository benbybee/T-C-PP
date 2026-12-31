/** Answers on its own (no key, no template, no outside service) so a host can tell the app is up. */
export function GET() {
  return Response.json({ status: "ok" });
}
