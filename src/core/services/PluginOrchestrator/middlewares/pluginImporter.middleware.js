export default PluginImporter;

function PluginImporter() {

  async function handle(context, next) {
    try {
      const { handlerMap } = await import('../../../../plugins-system/handler-map.js');

      const { plugin } = context;

      const pluginKey = plugin;
      const pluginToLoad = handlerMap[pluginKey];

      context.plugin = { ...pluginToLoad };

    } catch (error) {
      throw new Error(`Handler ${context.plugin.handler} not found`);
    }

    await next();
  }

  return {
    handle,
  };
}
