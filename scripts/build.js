// Copies the static page, the ISO and the v86 emulator files into dist/.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");
const v86 = path.join(root, "node_modules", "v86");

function copy(from, to) {
  if (!fs.existsSync(from)) {
    console.error("Missing file: " + from);
    process.exit(1);
  }
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  console.log("copied " + path.relative(root, from) + " -> " + path.relative(root, to));
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const f of fs.readdirSync(path.join(root, "public"))) {
  copy(path.join(root, "public", f), path.join(dist, f));
}

copy(path.join(v86, "build", "libv86.js"), path.join(dist, "v86", "libv86.js"));
copy(path.join(v86, "build", "v86.wasm"), path.join(dist, "v86", "v86.wasm"));
copy(path.join(v86, "bios", "seabios.bin"), path.join(dist, "v86", "seabios.bin"));
copy(path.join(v86, "bios", "vgabios.bin"), path.join(dist, "v86", "vgabios.bin"));
console.log("Build complete.");
