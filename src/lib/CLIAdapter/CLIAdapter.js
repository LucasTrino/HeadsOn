
// TODO/OPTMIZE - 3.8.0
// CLIAdapter.js

import { Command } from 'commander';

// TODO/OPTMIZE - 3.8.3
import { validateCommand } from './helpers/commandValidation.js';

// TODO/OPTIMIZE - 3.3.0
function CreateCLIAdapter() {
  const program = new Command();
  const registeredCommands = new Map();

  // TODO/OPTMIZE - 3.7.0
  function initialize() {
    program
      .name('HeadsOn')
      .description('CLI para minha aplicação')
      .version('1.0.0');

    return program;
  }

  function parse(argv) {
    if (!Array.isArray(argv)) {
      throw new Error('CLIAdapter: parse expects an array of arguments');
    }

    return program.parseAsync(argv);
  }

  function getCommander() {
    return program;
  }

  function getCommand(commandKey) {
    return registeredCommands.has(commandKey)
      ? registeredCommands.get(commandKey)
      : undefined;
  }

  function applyOptionToCommand(cmdInstance, option) {
    if (!option || !cmdInstance) {
      throw new TypeError("'option' and/or 'cmdInstance' parameters must be passed.");
    }

    if (typeof option === 'string') {
      cmdInstance.option(option);
    } else if (option.flags) {
      cmdInstance.option(
        option.flags,
        option.description,
        option.defaultValue
      );
    }

    return cmdInstance;
  }

  async function registerOptions(cmdInstance, options) {
    if (typeof options === 'undefined' || options.length === 0) {
      throw new TypeError("Command's 'options' must to be a non-empty array.");
    }

    for (const option of options) {
      applyOptionToCommand(cmdInstance, option);
    }

    return cmdInstance;
  }

  async function registerCommand(command, appContext, handler) {
    let cmdInstance, context;

    try {
      validateCommand(command);

      const { name, options, description, action } = command;

      const commandKey = typeof handler !== 'undefined'
        ? `${handler}:${name}`
        : name;

      if (registeredCommands.has(commandKey)) {
        throw new Error(`Command ${commandKey} already registered.`);
      }

      cmdInstance = program.command(commandKey);

      cmdInstance.description(description);

      cmdInstance.hook('preAction', (thisCommand) => {
        thisCommand.coreContext = appContext;
      });

      cmdInstance.action(async (...args) => {
        try {
          await action(...args);
        } catch (error) {
          console.error(`Error executing command ${commandKey}: ${error}`);
          throw error;
        }
      });

      if (typeof options !== 'undefined') {
        await registerOptions(cmdInstance, options);
      }

      context = { commandKey, command, cmdInstance };

      registeredCommands.set(commandKey, context);

      return context;

    } catch (error) {
      throw error;
    }
  }

  // TODO/OPTMIZE - 3.8.2
  async function registerPlugin(plugin, appContext) {
    const { handler, commands } = plugin;

    if (typeof handler !== 'string' || handler.trim().length === 0) {
      throw new TypeError("Command's 'handler' must be a non-empty string.");
    }

    if (!handler || !commands) {
      throw new Error("Plugin must have handler and commands.");
    }

    const commandsEntries = Object.entries(commands);

    if (!commandsEntries.length) {
      throw new Error(`No commands provided in the plugin: ${handler}`);
    }

    const results = await Promise.allSettled(
      commandsEntries.map(([name, config]) =>
        registerCommand({ name, ...config }, appContext, handler)
      )
    );

    for (const result of results) {
      if (result.status === 'rejected') {
        console.warn(
          `Failed to register plugin commands for ${handler}:`,
          result.reason
        );
      }
    }

    return plugin;
  }

  return Object.freeze({
    initialize,
    parse,
    getCommander,
    getCommand,
    applyOptionToCommand,
    registerOptions,
    registerCommand,
    registerPlugin
  });
}

// Singleton
const CLIAdapter = CreateCLIAdapter();

export default CLIAdapter;
