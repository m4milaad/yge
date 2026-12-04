export default function formatPolicy(): Response {
  return Response.json({ extensions: ['pdf', 'docx', 'xlsx'], maxBytes: 2 * 1024 * 1024 });
}
