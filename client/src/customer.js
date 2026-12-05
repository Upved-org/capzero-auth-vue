export async function customer() {
  const result = await fetch("/api/me", {
    credentials: "same-origin",
    cache: "no-store",
  });
  if (result.status === 401) return null;
  if (!result.ok) throw new Error("The API is unavailable.");
  return (await result.json()).subject;
}
