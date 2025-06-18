import pino from "pino";
import pinoHttp, { Options } from "pino-http";
import { IncomingMessage, ServerResponse } from "http";

const logger = pino({
  transport: {
    target: "pino-pretty",
    options: {
      translateTime: "SYS:standard",
      colorize: true,
    },
  },
});

// Middleware pino-http avec typage strict
const options: Options<IncomingMessage, ServerResponse<IncomingMessage>> = {
  logger,
  customLogLevel: (req, res, err?: Error) => {
    console.log(res.statusCode);
    if (res.statusCode >= 500 || (err && err instanceof Error)) return "error";
    if (res.statusCode >= 400) return "warn";
    return "info";
  },

  customSuccessMessage: (req, res) =>
    `${req.method} ${req.url} -> ${res.statusCode}`,

  customErrorMessage: (req, res, error) =>
    `${req.method} ${req.url} -> ${res.statusCode} | ${error.message}`,
  serializers: {
    req(req) {
      return {
        id: req.id,
        method: req.method,
        url: req.url,
        headers: req.headers,
      };
    },
    res(res) {
      return {
        statusCode: res.statusCode,
      };
    },
  },
};

const loggerMiddleware = pinoHttp(options);

export { logger, loggerMiddleware };
