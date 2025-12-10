const path = require("path");
const express = require("express");
const app = express();
const PORT = 8080;
const ROOT = path.join(__dirname, "public");

// ⚡️ COOP / COEP 必须
app.use((req, res, next) => {
  res.set("Cross-Origin-Opener-Policy", "same-origin");
  res.set("Cross-Origin-Embedder-Policy", "require-corp");
  next();
});

// 静态文件
app.use(express.static(ROOT));

// 开启根目录浏览（可选）
const serveIndex = require("serve-index");
app.use("/", serveIndex(ROOT));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

