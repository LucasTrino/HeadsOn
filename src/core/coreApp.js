// TODO/OPTMIZE - 3.8.0
// coreApp.js

export function createCoreApp() {
  let initialized = false;

  // TODO/OPTIMIZE - 3.0.0
  async function init() {
    if (initialized) return;

    initialized = true;
  }

  return Object.freeze({
    init,
  });
}

// Singleton export
const coreApp = createCoreApp();

export default coreApp;
