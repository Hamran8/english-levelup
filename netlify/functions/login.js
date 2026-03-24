const { getUserStore, respond, cors } = require("./shared/helpers");

exports.handler = async (event) => {
  const c = cors(event);
  if (c) return c;
  if (event.httpMethod !== "POST") return respond({ error: "POST only" }, 405);

  try {
    const { username, password } = JSON.parse(event.body);
    if (!username || !password) return respond({ error: "Username and password required." }, 400);

    const store = getUserStore();
    const user = await store.get(username, { type: "json" }).catch(() => null);
    if (!user) return respond({ error: "User not found." }, 404);
    if (user.password !== password) return respond({ error: "Incorrect password." }, 401);

    const { password: _, ...safeUser } = user;
    return respond({ success: true, user: safeUser });
  } catch (e) {
    return respond({ error: "Server error: " + e.message }, 500);
  }
};
