
const ctxError = {
  plugin: 'plugin',
  initialize: 'plugin.initialize',
  commands: 'plugin.commands',

  command: (name) => `plugin.commands.${name}`,

  options: (cmd) => `plugin.commands.${cmd}.options`,

  option: (cmd, i) =>
    `plugin.commands.${cmd}.options[${i}]`,

  optionField: (cmd, i, field) =>
    `plugin.commands.${cmd}.options[${i}].${field}`,

  commandField: (cmd, field) =>
    `plugin.commands.${cmd}.${field}`
};

export default ctxError;
