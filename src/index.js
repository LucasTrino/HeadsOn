import coreApp from "./core/coreApp.js"

try {
  const main = coreApp;
  await main.init()
} catch (error) {
  console.error('Application failed to start:', error);
  process.exit(1);
}