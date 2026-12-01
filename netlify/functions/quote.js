exports.handler = async function () {
  try {
    const r = await fetch("https://zenquotes.io/api/today");
    const j = await r.json();
    if (!Array.isArray(j) || !j[0] || !j[0].q) throw new Error("bad response");
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=3600" },
      body: JSON.stringify({ q: j[0].q, a: j[0].a })
    };
  } catch (e) {
    return { statusCode: 502, headers: { "Content-Type": "application/json" }, body: "{}" };
  }
};
