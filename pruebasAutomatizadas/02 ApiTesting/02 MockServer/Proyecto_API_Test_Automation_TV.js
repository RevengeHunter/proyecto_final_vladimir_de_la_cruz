/*
 * Mock - Test Automation Demo API
 *
 * Respuesta por defecto: la feliz (2xx).
 * Para simular un error, envia el header:  x-mock-scenario: <codigo>
 *   valores: 400, 401, 403, 404  (segun el endpoint)
 */
const http = require("http");
const PORT = process.env.PORT || 4500;
const JSON_HEADER = { "Content-Type": "application/json" };

// Lee el body como JSON (o {} si viene vacio/invalido)
function readBody(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch { resolve({}); }
    });
  });
}

// Responde JSON con un codigo
function send(res, code, body) {
  res.writeHead(code, JSON_HEADER);
  res.end(JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  const method = req.method;
  const path = (req.url || "").split("?")[0];              // sin querystring
  const seg = path.split("/").filter(Boolean);            // ["api","users","578"]
  const scn = String(req.headers["x-mock-scenario"] || "").toLowerCase(); // escenario de error

  // ================= AUTHENTICATION =================
  // POST /api/auth/login
  if (method === "POST" && path === "/api/auth/login") {
    await readBody(req);
    if (scn === "400") return send(res, 400, { error: "Email and password are required" });
    if (scn === "401") return send(res, 401, { error: "Invalid credentials" });
    return send(res, 200, {
      message: "Login successful",
      user: { id: 577, email: "admin@testautomationtv.com", name: "QA Esquema User", role: "Administrator" }
    });
  }

  // GET /api/auth/status
  if (method === "GET" && path === "/api/auth/status") {
    if (scn === "401") return send(res, 401, { error: "Not authenticated" });
    return send(res, 200, {
      authenticated: true,
      user: { id: 577, email: "admin@testautomationtv.com", name: "QA Esquema User", role: "Administrator" }
    });
  }

  // ================= GUESTBOOK =================
  // POST /api/guestbook/bulk
  if (method === "POST" && path === "/api/guestbook/bulk") {
    await readBody(req);
    if (scn === "400") return send(res, 400, { error: "entries must not be empty" });
    return send(res, 201, {
      message: "2 entries created",
      entries: [
        { id: 370, name: "QA Esq 1", email: "esq1@test.com", message: "Lote 1" },
        { id: 371, name: "QA Esq 2", email: "esq2@test.com", message: "Lote 2" }
      ]
    });
  }

  // POST /api/guestbook
  if (method === "POST" && path === "/api/guestbook") {
    await readBody(req);
    if (scn === "400") return send(res, 400, { error: "name is required" });
    return send(res, 201, {
      message: "Entry created",
      entry: {
        id: 369, name: "QA Esquema", email: "qa.esquema@test.com", message: "Entrada de prueba",
        phone: "3001234567", created_at: "2026-12-09T17:10:21.937889",
        created_at_formatted: "2026-12-09 17:10:21", word_count: 3
      }
    });
  }

  // GET /api/guestbook
  if (method === "GET" && path === "/api/guestbook") {
    return send(res, 200, {
      total: 1,
      entries: [{
        id: 101, name: "QA Demo", email: "qa@test.com", message: "Hola mundo",
        phone: "3001234567", created_at: "2026-12-09T10:00:00.000000", word_count: 2
      }]
    });
  }

  // PUT /api/guestbook/:id
  if (method === "PUT" && seg[0] === "api" && seg[1] === "guestbook" && seg.length === 3) {
    await readBody(req);
    if (scn === "401") return send(res, 401, { error: "Authentication required" });
    if (scn === "403") return send(res, 403, { error: "Admin role required" });
    if (scn === "404") return send(res, 404, { error: "Entry not found" });
    return send(res, 200, { message: "Entry updated successfully" });
  }

  // DELETE /api/guestbook/:id
  if (method === "DELETE" && seg[0] === "api" && seg[1] === "guestbook" && seg.length === 3) {
    if (scn === "401") return send(res, 401, { error: "Authentication required" });
    if (scn === "403") return send(res, 403, { error: "Admin role required" });
    if (scn === "404") return send(res, 404, { error: "Entry not found" });
    return send(res, 200, { message: `Entry ${seg[2]} deleted successfully` });
  }

  // ================= USUARIOS =================
  // GET /api/users
  if (method === "GET" && path === "/api/users") {
    if (scn === "401") return send(res, 401, { error: "Authentication required" });
    if (scn === "403") return send(res, 403, { error: "Admin role required" });
    return send(res, 200, {
      total: 3,
      users: [{
        id: 577, email: "admin@testautomationtv.com", name: "QA Esquema User",
        role: "Administrator", active: true,
        created_at: "2026-12-07T00:00:31.761960", last_login: "2026-12-09T16:48:39.683721"
      }]
    });
  }

  // GET /api/users/:id
  if (method === "GET" && seg[0] === "api" && seg[1] === "users" && seg.length === 3) {
    if (scn === "404") return send(res, 404, { error: "User not found" });
    return send(res, 200, {
      id: Number(seg[2]) || 578, email: "user@testautomationtv.com", name: "QA Flujo Demo",
      role: "User", active: true,
      created_at: "2026-12-07T00:00:31.931523", last_login: "2026-12-09T16:39:47.284214"
    });
  }

  // PUT /api/user/:id
  if (method === "PUT" && seg[0] === "api" && seg[1] === "user" && seg.length === 3) {
    await readBody(req);
    if (scn === "403") return send(res, 403, { error: "You can only update your own profile" });
    if (scn === "404") return send(res, 404, { error: "User not found" });
    return send(res, 200, { message: "User updated successfully" });
  }

  // ================= VALIDATION =================
  // POST /api/validate-email
  if (method === "POST" && path === "/api/validate-email") {
    await readBody(req);
    return send(res, 200, { valid: true, message: "Email is valid" });
  }

  // ================= Default =================
  send(res, 404, { error: "Not found", method, path });
});

server.listen(PORT, () => console.log(`Mock Test Automation Demo API escuchando en ${PORT}`));// Source for this cloud mock is not available yet.
// Start typing to author the handler, then re-deploy from the toolbar.
