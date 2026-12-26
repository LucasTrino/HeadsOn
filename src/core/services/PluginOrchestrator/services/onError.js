export default onError;

async function onError(error, context) {
  console.error(error);

  throw error;
}
