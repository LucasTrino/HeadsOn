
import getPluginManager from '../../pluginManager/pluginManager.js';

export default ValidatorPlugin;

function ValidatorPlugin() {

  async function handle(context, next) {
    const pluginManager = getPluginManager;
    const { plugin } = context;

    try {
      const validationResult = await pluginManager.validatePlugin(plugin);

      if (!validationResult.isValid) {
        const errorMessage = `Plugin validation failed for "${plugin.name}":\n${validationResult.errors.join('\n')}`;
        throw new Error(errorMessage);
      }
    } catch (error) {
      if (error instanceof Error) {
        console.warn(`Plugin validation error: ${error.message}`);
      } else {
        console.warn('Unknown plugin validation error occurred');
      }

      throw error;
    }

    await next();
  }

  return {
    handle,
  };
}
