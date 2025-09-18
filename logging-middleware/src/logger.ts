import { LogLevel, LogStack, LogPackage, LogEntry, LogResponse, LogRequest } from './types';

export class Logger {
  private testServerUrl: string;
  private isEnabled: boolean;

  constructor(testServerUrl: string = 'http://20.244.56.144/evaluation-service/logs') {
    this.testServerUrl = testServerUrl;
    this.isEnabled = true;
  }

  /**
   * Main logging function that matches the required signature
   * Log(stack, level, package, message)
   */
  public async Log(
    stack: LogStack, 
    level: LogLevel, 
    packageName: LogPackage, 
    message: string
  ): Promise<LogResponse | null> {
    if (!this.isEnabled) {
      return null;
    }

    const logEntry: LogEntry = {
      stack,
      level,
      package: packageName,
      message,
      timestamp: new Date()
    };

    return this.sendToTestServer(logEntry);
  }

  /**
   * Convenience methods for different log levels
   */
  public async debug(stack: LogStack, packageName: LogPackage, message: string): Promise<LogResponse | null> {
    return this.Log(stack, 'debug', packageName, message);
  }

  public async info(stack: LogStack, packageName: LogPackage, message: string): Promise<LogResponse | null> {
    return this.Log(stack, 'info', packageName, message);
  }

  public async warn(stack: LogStack, packageName: LogPackage, message: string): Promise<LogResponse | null> {
    return this.Log(stack, 'warn', packageName, message);
  }

  public async error(stack: LogStack, packageName: LogPackage, message: string): Promise<LogResponse | null> {
    return this.Log(stack, 'error', packageName, message);
  }

  public async fatal(stack: LogStack, packageName: LogPackage, message: string): Promise<LogResponse | null> {
    return this.Log(stack, 'fatal', packageName, message);
  }

  /**
   * Enhanced logging with context
   */
  public async logWithContext(
    stack: LogStack,
    level: LogLevel,
    packageName: LogPackage,
    message: string,
    context?: Record<string, any>
  ): Promise<LogResponse | null> {
    if (!this.isEnabled) {
      return null;
    }

    const logEntry: LogEntry = {
      stack,
      level,
      package: packageName,
      message,
      timestamp: new Date(),
      context
    };

    return this.sendToTestServer(logEntry);
  }

  /**
   * Send log entry to the test server
   */
  private async sendToTestServer(logEntry: LogEntry): Promise<LogResponse | null> {
    try {
      const requestBody: LogRequest = {
        stack: logEntry.stack,
        level: logEntry.level,
        package: logEntry.package,
        message: logEntry.message
      };

      // Use different fetch implementations based on environment
      const fetchImpl = this.getFetchImplementation();
      
      const response = await fetchImpl(this.testServerUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (response.ok) {
        const result = await response.json();
        
        // Also log to console for development
        this.consoleLog(logEntry);
        
        return {
          logID: result.logID || 'unknown',
          message: result.message || 'Log sent successfully'
        };
      } else {
        console.error('Failed to send log to test server:', response.statusText);
        // Fallback to console logging
        this.consoleLog(logEntry);
        return null;
      }
    } catch (error) {
      console.error('Error sending log to test server:', error);
      // Fallback to console logging
      this.consoleLog(logEntry);
      return null;
    }
  }

  /**
   * Get appropriate fetch implementation based on environment
   */
  private getFetchImplementation(): typeof fetch {
    // Browser environment
    if (typeof window !== 'undefined' && typeof window.fetch !== 'undefined') {
      return window.fetch.bind(window);
    }
    
    // Node.js environment
    if (typeof global !== 'undefined') {
      try {
        // Try to use node-fetch if available
        const nodeFetch = require('node-fetch');
        return nodeFetch.default || nodeFetch;
      } catch (error) {
        // If node-fetch is not available, try built-in fetch (Node.js 18+)
        if (typeof fetch !== 'undefined') {
          return fetch;
        }
        throw new Error('No fetch implementation available. Please install node-fetch for Node.js environments.');
      }
    }
    
    throw new Error('No fetch implementation available');
  }

  /**
   * Console logging fallback
   */
  private consoleLog(logEntry: LogEntry): void {
    const timestamp = logEntry.timestamp?.toISOString() || new Date().toISOString();
    const logMessage = `[${timestamp}] [${logEntry.stack.toUpperCase()}] [${logEntry.level.toUpperCase()}] [${logEntry.package}] ${logEntry.message}`;
    
    switch (logEntry.level) {
      case 'debug':
        console.debug(logMessage, logEntry.context || '');
        break;
      case 'info':
        console.info(logMessage, logEntry.context || '');
        break;
      case 'warn':
        console.warn(logMessage, logEntry.context || '');
        break;
      case 'error':
      case 'fatal':
        console.error(logMessage, logEntry.context || '');
        break;
      default:
        console.log(logMessage, logEntry.context || '');
    }
  }

  /**
   * Enable/disable logging
   */
  public setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
  }

  /**
   * Check if logging is enabled
   */
  public getEnabled(): boolean {
    return this.isEnabled;
  }

  /**
   * Update test server URL
   */
  public setTestServerUrl(url: string): void {
    this.testServerUrl = url;
  }
}