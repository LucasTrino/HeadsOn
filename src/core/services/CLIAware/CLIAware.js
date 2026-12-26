
// TODO/OPTMIZE - 3.8.0
// CLIAware.js

import cliAdapter from '../../../lib/CLIAdapter/CLIAdapter.js';
import PluginOrchestrator from '../PluginOrchestrator/PluginOrchestrator.js';

export function createCLIAware() {

  // TODO/OPTMIZE - 3.8.1
  async function createCliInstance(context) {
    const cli = cliAdapter;

    cli.initialize();

    // TODO/OPTMIZE - 1.0.0
    try {
      // TODO/OPTMIZE - 3.1.0
      const pluginHandler = process.argv[2].split(':')[0];

      const pluginOrchestrator = PluginOrchestrator();
      pluginOrchestrator.init();

      await pluginOrchestrator.registerPlugin(pluginHandler, context);

    } catch (error) {
      throw new Error(`Failed to register plugin commands: ${error.message}`);
    }

    await cli.parse(process.argv);
  }

  // TODO/OPTMIZE - 3.8.1
  async function init(context) {
    await createCliInstance(context);
  }

  return Object.freeze({
    init,
  });
}

// Singleton
const CLIAware = createCLIAware();

export default CLIAware;
