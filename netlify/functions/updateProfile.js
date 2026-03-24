const { getUserStore, respond, cors } = require("./shared/helpers");

exports.handler = async (event) => {
  const c = cors(event);
  if (c) return c;
  if (event.httpMethod !== "POST") return respond({ error: "POST only" }, 405);

  try {
    const { username, name, grade, age, level, stage } = JSON.parse(event.body);
    if (!username) return respond({ error: "Username required." }, 400);

    const store = getUserStore();
    const user = await store.get(username, { type: "json" }).catch(() => null);
    if (!user) return respond({ error: "User not found." }, 404);

    if (name !== undefined) user.name = name;
    if (grade !== undefined) user.grade = grade;
    if (age !== undefined) user.age = age;
    if (level !== undefined) user.level = level;
    if (stage !== undefined) user.stage = stage;
    user.updatedAt = Date.now();

    await store.setJSON(username, user);
    const { password: _, ...safeUser } = user;
    return respond({ success: true, user: safeUser });
  } catch (e) {
    return respond({ error: "Server error: " + e.message }, 500);
  }
};
