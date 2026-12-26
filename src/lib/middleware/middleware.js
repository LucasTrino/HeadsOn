// middleware.js
export default createMiddleware;

export function createMiddleware() {
  let middlewares = [];

  const chain = {
    use(middleware) {
      if (typeof middleware !== 'function') {
        throw new TypeError('Middleware must be a function');
      }

      middlewares.push(middleware);
      return chain;
    },

    async handle(context, onError) {
      let index = 0;
      const pipelines = [...middlewares];

      const next = async (error) => {
        if (error) {
          if (onError) {
            return await onError(error, context);
          }

          throw error;
        }

        if (index >= pipelines.length) {
          return;
        }

        const layer = pipelines[index++];

        try {
          await layer(context, next);
        } catch (err) {
          await next(err);
        }
      };

      return next();
    },

    clear() {
      middlewares = [];
      return chain;
    }
  };

  return chain;
}
