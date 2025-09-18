import { Logger } from './logger';
import { LoggerHelpers } from './helpers';
import { LogLevel, LogStack, LogPackage, LogEntry, LogResponse, LogRequest } from './types';

const logger = new Logger();
const loggerHelpers = new LoggerHelpers(logger);

export {
  Logger,
  LoggerHelpers,
  logger,
  loggerHelpers,
  LogLevel,
  LogStack,
  LogPackage,
  LogEntry,
  LogResponse,
  LogRequest
};

export default logger;