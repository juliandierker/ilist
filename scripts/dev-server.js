import { spawn, execSync } from "child_process";

const POSTGRES_SERVICE = "postgresql@16";

function runSync(cmd) {
  try {
    execSync(cmd, { stdio: "inherit" });
  } catch (e) {
    // ignore if brew not found or service fails
  }
}

async function startPostgres() {
  console.log("Starting PostgreSQL…");
  runSync(`brew services start ${POSTGRES_SERVICE}`);
  await new Promise((r) => setTimeout(r, 2000));
}

function stopPostgres() {
  console.log("Stopping PostgreSQL…");
  runSync(`brew services stop ${POSTGRES_SERVICE}`);
}

async function main() {
  await startPostgres();

  const server = spawn("node", ["server/index.js"], {
    stdio: "inherit",
  });

  const cleanup = () => {
    server.kill();
    stopPostgres();
    process.exit(0);
  };

  process.on("SIGINT", cleanup);
  process.on("SIGTERM", cleanup);
  server.on("exit", (code) => {
    stopPostgres();
    process.exit(code ?? 0);
  });
}

main().catch((err) => {
  console.error(err);
  stopPostgres();
  process.exit(1);
});
