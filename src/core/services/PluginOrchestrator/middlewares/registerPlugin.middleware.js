import getPluginManager from '../../pluginManager/pluginManager.js';

export default RegisterPlugin;

function RegisterPlugin() {
  async function handle(context, next) {
    const pluginManager = getPluginManager;
    const { plugin, appContext } = context;

    await pluginManager.registerPlugin(plugin, appContext);

    await next();
  }

  return {
    handle
  };
}
