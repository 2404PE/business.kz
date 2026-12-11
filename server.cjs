// Serves the built application and the mock REST API from one process.
const path = require("node:path");
const jsonServer = require("json-server");
const seed = require("./mock/db.json");

const PORT = process.env.PORT || 4000;
const DIST = path.join(__dirname, "dist");

// Writable endpoints. Inquiries hold contact details, so they can never be read back.
const ALLOWED = [
  { method: "GET", path: /^\/listings(\/\d+)?$/ },
  { method: "POST", path: /^\/listings$/ },
  { method: "POST", path: /^\/inquiries$/ },
];

const app = jsonServer.create();
app.use(jsonServer.defaults({ static: DIST, logger: false, noCors: true }));

app.use("/api", (req, res, next) => {
  const allowed = ALLOWED.some((rule) => rule.method === req.method && rule.path.test(req.path));
  if (allowed) next();
  else res.status(404).json({});
});
// The seed is copied, so the database lives in memory and resets on restart.
app.use("/api", jsonServer.router(structuredClone(seed)));

// Any other address belongs to React Router.
app.get("*", (req, res) => res.sendFile(path.join(DIST, "index.html")));

app.listen(PORT, () => console.log(`business.kz is running at http://localhost:${PORT}`));
