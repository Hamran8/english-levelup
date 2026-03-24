const { getUserStore, respond, cors } = require("./shared/helpers");

exports.handler = async (event) => {
  const c = cors(event);
  if (c) return c;
  if (event.httpMethod !== "POST") return respond({ error: "POST only" }, 405);

  try {
    const { username, globalState, levelStates } = JSON.parse(event.body);
    if (!username) return respond({ error: "Username required." }, 400);

    const store = getUserStore();
    const user = await store.get(username, { type: "json" }).catch(() => null);
    if (!user) return respond({ error: "User not found." }, 404);

    if (globalState) {
      user.globalState = globalState;
      user.name = globalState.studentName || user.name;
      user.stage = globalState.selectedStage || user.stage;
      user.level = globalState.selectedLevel || user.level;
    }
    if (levelStates) {
      user.levelStates = { ...user.levelStates, ...levelStates };
    }
    user.updatedAt = Date.now();

    await store.setJSON(username, user);
    return respond({ success: true });
  } catch (e) {
    return respond({ error: "Server error: " + e.message }, 500);
  }
};
