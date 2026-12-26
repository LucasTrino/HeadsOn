import chalk from 'chalk';

function yellow(message) {
  return chalk.yellow(message)
}

function blue(message) {
  return chalk.blue(message)
}

export default { yellow, blue }