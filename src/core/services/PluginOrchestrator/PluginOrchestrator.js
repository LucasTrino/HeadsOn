// PluginOrchestrator.js
import createMiddleware from "../../../lib/middleware/middleware.js";

import onError from "./services/onError.js";

import PluginLogger from "./middlewares/logger.middleware.js";
import ValidatorPlugin from "./middlewares/validationPlugin.middleware.js";
import RegisterPlugin from "./middlewares/registerPlugin.middleware.js";
import CommandAsserter from "./middlewares/commandAsserter.middleware.js";
import PluginImporter from "./middlewares/pluginImporter.middleware.js";

export default PluginOrchestrator;

export function PluginOrchestrator() {
  const middleware = createMiddleware();

  const pluginImporter = PluginImporter().handle;
  const logger = PluginLogger().handle;
  const validator = ValidatorPlugin().handle;
  const register = RegisterPlugin().handle;
  const commandAsserter = CommandAsserter().handle;

  function setupCoreMiddlewares() {
    middleware
      .use(pluginImporter)
      .use(validator)
      .use(logger)
      .use(register)
      .use(commandAsserter);
  }

  async function registerPlugin(plugin, appContext) {
    const context = { plugin, appContext };

    await middleware.handle(context, onError);
  }

  function getMiddlewareChain() {
    return middleware;
  }

  function init() {
    setupCoreMiddlewares();
  }

  return {
    registerPlugin,
    getMiddlewareChain,
    init
  };
}
