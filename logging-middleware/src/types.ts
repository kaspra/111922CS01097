export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';

export type LogStack = 'backend' | 'frontend';

export type LogPackage = 
  // Backend only packages
  | 'cache' | 'controller' | 'cron_job' | 'db' | 'domain' 
  | 'handler' | 'repository' | 'route' | 'service'
  // Frontend only packages  
  | 'api' | 'component' | 'hook' | 'page' | 'state' | 'style'
  // Shared packages
  | 'auth' | 'config' | 'middleware' | 'utils';

export interface LogEntry {
  stack: LogStack;
  level: LogLevel;
  package: LogPackage;
  message: string;
  timestamp?: Date;
  context?: Record<string, any>;
}

export interface LogResponse {
  logID: string;
  message: string;
}

export interface LogRequest {
  stack: LogStack;
  level: LogLevel;
  package: LogPackage;
  message: string;
}