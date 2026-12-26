
export default PluginLogger;

function PluginLogger() {
  async function handle(context, next) {
    console.log('Registrando plugin:', context.plugin.handler);

    await next();
  }

  return {
    handle
  };
}
