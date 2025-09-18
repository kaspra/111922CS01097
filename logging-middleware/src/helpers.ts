import { Logger } from './logger';
import { LogStack, LogPackage, LogLevel } from './types';

export class LoggerHelpers {
  constructor(private logger: Logger) {}

  /**
   * Log application startup
   */
  async logStartup(stack: LogStack): Promise<void> {
    await this.logger.info(stack, 'config', 'Application started successfully');
  }

  /**
   * Log application shutdown
   */
  async logShutdown(stack: LogStack): Promise<void> {
    await this.logger.info(stack, 'config', 'Application shutting down');
  }

  /**
   * Log API requests
   */
  async logApiRequest(method: string, endpoint: string, status: number): Promise<void> {
    const message = `${method} ${endpoint} - Status: ${status}`;
    const level: LogLevel = status >= 500 ? 'fatal' : status >= 400 ? 'error' : status >= 300 ? 'warn' : 'info';
    await this.logger.Log('backend', level, 'api', message);
  }

  /**
   * Log database operations
   */
  async logDbOperation(operation: string, table: string, success: boolean, executionTime?: number): Promise<void> {
    const timeStr = executionTime ? ` (${executionTime}ms)` : '';
    const message = `${operation} operation on ${table} ${success ? 'successful' : 'failed'}${timeStr}`;
    await this.logger.Log('backend', success ? 'info' : 'error', 'db', message);
  }

  /**
   * Log authentication events
   */
  async logAuth(event: string, userId?: string): Promise<void> {
    const message = userId ? `${event} for user ${userId}` : event;
    await this.logger.info('backend', 'auth', message);
  }

  /**
   * Log frontend component lifecycle
   */
  async logComponentLifecycle(componentName: string, event: 'mount' | 'unmount' | 'render' | 'error'): Promise<void> {
    await this.logger.debug('frontend', 'component', `${componentName}: ${event}`);
  }

  /**
   * Log frontend API calls
   */
  async logFrontendApiCall(endpoint: string, method: string, success: boolean, responseTime?: number): Promise<void> {
    const timeStr = responseTime ? ` (${responseTime}ms)` : '';
    const message = `${method} ${endpoint} ${success ? 'successful' : 'failed'}${timeStr}`;
    await this.logger.Log('frontend', success ? 'info' : 'error', 'api', message);
  }

  /**
   * Log URL shortener operations
   */
  async logUrlShortener(operation: 'create' | 'access' | 'delete', shortCode: string, originalUrl?: string): Promise<void> {
    let message = '';
    switch (operation) {
      case 'create':
        message = `Created short URL: ${shortCode} -> ${originalUrl}`;
        break;
      case 'access':
        message = `Accessed short URL: ${shortCode}`;
        break;
      case 'delete':
        message = `Deleted short URL: ${shortCode}`;
        break;
    }
    await this.logger.info('backend', 'service', message);
  }

  /**
   * Log errors with context
   */
  async logErrorWithContext(
    stack: LogStack,
    packageName: LogPackage,
    error: Error,
    context?: Record<string, any>
  ): Promise<void> {
    await this.logger.logWithContext(
      stack,
      'error',
      packageName,
      error.message,
      {
        errorName: error.name,
        errorStack: error.stack,
        ...context
      }
    );
  }

  /**
   * Log performance metrics
   */
  async logPerformance(
    stack: LogStack,
    operation: string,
    duration: number,
    additionalMetrics?: Record<string, any>
  ): Promise<void> {
    const message = `${operation} completed in ${duration}ms`;
    await this.logger.logWithContext(
      stack,
      'info',
      'utils',
      message,
      {
        duration,
        operation,
        ...additionalMetrics
      }
    );
  }

  /**
   * Log cache operations
   */
  async logCache(operation: 'hit' | 'miss' | 'set' | 'delete', key: string): Promise<void> {
    const message = `Cache ${operation}: ${key}`;
    const level: LogLevel = operation === 'miss' ? 'warn' : 'debug';
    await this.logger.Log('backend', level, 'cache', message);
  }

  /**
   * Log validation errors
   */
  async logValidationError(field: string, value: any, rule: string): Promise<void> {
    const message = `Validation failed for ${field}: ${rule}`;
    await this.logger.logWithContext(
      'backend',
      'warn',
      'handler',
      message,
      { field, value, rule }
    );
  }
}