const { getUserStore, respond, cors } = require("./shared/helpers");

exports.handler = async (event) => {
  const c = cors(event);
  if (c) return c;

  try {
    const params = event.queryStringParameters || {};
    let username = params.username;
    if (!username && event.httpMethod === "POST") {
      const body = JSON.parse(event.body || "{}");
      username = body.username;
    }
    if (!username) return respond({ error: "Username required." }, 400);

    const store = getUserStore();
    const user = await store.get(username, { type: "json" }).catch(() => null);
    if (!user) return respond({ error: "User not found." }, 404);

    const { password: _, ...safeUser } = user;
    return respond({ success: true, user: safeUser });
  } catch (e) {
    return respond({ error: "Server error: " + e.message }, 500);
  }
};
