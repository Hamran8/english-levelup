const { getStore } = require("@netlify/blobs");

function getUserStore() {
  return getStore({ name: "users", consistency: "strong" });
}

const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS"
};

function respond(body, status = 200) {
  return { statusCode: status, headers, body: JSON.stringify(body) };
}

function cors(event) {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers, body: "" };
  return null;
}

module.exports = { getUserStore, respond, cors };
