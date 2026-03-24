const { getUserStore, respond, cors } = require("./shared/helpers");

exports.handler = async (event) => {
  const c = cors(event);
  if (c) return c;
  if (event.httpMethod !== "POST") return respond({ error: "POST only" }, 405);

  try {
    const { username, password, name, grade, age } = JSON.parse(event.body);
    if (!username || !password || !name) {
      return respond({ error: "Username, password, and name are required." }, 400);
    }
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
      return respond({ error: "Username must be 3-20 characters (letters, numbers, underscore)." }, 400);
    }

    const store = getUserStore();
    const existing = await store.get(username, { type: "json" }).catch(() => null);
    if (existing) {
      return respond({ error: "Username already exists." }, 409);
    }

    const user = {
      username,
      password,
      name,
      grade: grade || "",
      age: age || "",
      level: "",
      stage: "",
      globalState: { studentName: name, selectedStage: "", selectedLevel: "", hasProfile: false },
      levelStates: {},
      createdAt: Date.now()
    };

    await store.setJSON(username, user);
    const { password: _, ...safeUser } = user;
    return respond({ success: true, user: safeUser });
  } catch (e) {
    return respond({ error: "Server error: " + e.message }, 500);
  }
};
