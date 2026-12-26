// TODO/OPTMIZE - 3.8.3

// TODO/QUESTION - 3.6.0
export function isPluginCommand(obj) {
  if (typeof obj !== 'object' || obj === null) return false;

  const cmd = obj;

  if (typeof cmd.name !== 'string' || !cmd.name.trim()) return false;

  if (typeof cmd.description !== 'string' || !cmd.description.trim()) return false;

  if (typeof cmd.action !== 'function') return false;

  if (cmd.options !== undefined) {
    if (!Array.isArray(cmd.options)) return false;

    for (const option of cmd.options) {
      if (typeof option !== 'string' && typeof option !== 'object') return false;
    }
  }

  return true;
}

export function validateCommand(command) {
  if (!isPluginCommand(command)) {
    throw new TypeError(
      `Invalid plugin command object${
        command &&
        typeof command === 'object' &&
        'name' in command
          ? `: "${command.name}"`
          : ''
      }. Expected properties: name (non-empty string), description (non-empty string), action (function).`
    );
  }
}
