export function formatApiError(error) {
  if (!error) return "Something went wrong. Please try again.";

  // RTK Query error shape
  const payload = error?.data || error?.error || error;

  if (typeof payload === "string") return payload;
  if (Array.isArray(payload)) return payload.join(" ");

  if (typeof payload === "object") {
    // Flatten serializer-style errors: { field: ["msg1", "msg2"] }
    const messages = Object.values(payload)
      .flat()
      .map((msg) => (typeof msg === "string" ? msg : JSON.stringify(msg)));
    if (messages.length) return messages.join(" ");
  }

  return "Unexpected error. Please try again.";
}
