export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const name = (url.searchParams.get("name") || "").trim();
  if (!/^[A-Za-z0-9_]{3,16}$/.test(name)) {
    return json({ status: "uncertain", error: "Invalid Minecraft username format." }, 400);
  }
  try {
    const response = await fetch(
      `https://api.mojang.com/users/profiles/minecraft/${encodeURIComponent(name)}`,
      { headers: { "Accept": "application/json", "User-Agent": "MinecraftUsernameFinder-MUF/1.0" } }
    );
    if (response.ok) {
      const profile = await response.json();
      return json({ status: profile?.id ? "taken" : "uncertain", username: profile?.name || name });
    }
    if (response.status === 404 || response.status === 204) return json({ status: "potential" });
    return json({ status: "uncertain", error: `Profile service returned ${response.status}.` });
  } catch {
    return json({ status: "uncertain", error: "Profile service could not be reached." });
  }
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: {
    "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store"
  }});
}
