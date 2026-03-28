declare var process: {
  argv: string[];
  exit(code?: number): never;
};

declare var console: {
  log(...args: any[]): void;
  error(...args: any[]): void;
  warn(...args: any[]): void;
};
