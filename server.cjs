
const path = require("node:path");
const jsonServer = require("json-server");
const seed = require("./mock/db.json");

const PORT = process.env.PORT || 4000;
const DIST = path.join(__dirname, "dist");

const ALLOWED = [
  { method: "GET", path: /^\/listings(\/\d+)?$/ },
  { method: "POST", path: /^\/listings$/ },
  { method: "POST", path: /^\/inquiries$/ },
  { method: "GET", path: /^\/users$/ },
  { method: "POST", path: /^\/users$/ },
];

const app = jsonServer.create();
app.use(jsonServer.defaults({ static: DIST, logger: false, noCors: true }));

app.use("/api", (req, res, next) => {
  const allowed = ALLOWED.some((rule) => rule.method === req.method && rule.path.test(req.path));
  if (allowed) next();
  else res.status(404).json({});
});

app.use("/api", jsonServer.router(structuredClone(seed)));

app.get("*", (req, res) => res.sendFile(path.join(DIST, "index.html")));

app.listen(PORT, () => console.log(`business.kz is running at http://localhost:${PORT}`));
