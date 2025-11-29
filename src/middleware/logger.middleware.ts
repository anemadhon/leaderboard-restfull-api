import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const start = Date.now();

    res.on('finish', () => {
      const duration = Date.now() - start;

      const logMessage = `${new Date().toISOString()} | ${req.ip} | ${req.method} ${
        req.originalUrl
      } | ${res.statusCode} | ${duration}ms\n`;

      const logDir = path.join(process.cwd(), 'logs');

      if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir);
      }

      const logPath = path.join(logDir, 'access.log');

      fs.appendFile(logPath, logMessage, (err) => {
        if (err) console.error('Error writing log:', err);
      });
    });

    next();
  }
}
