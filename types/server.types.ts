// Request Exception
export class RequestError extends Error {
  code: number;
  details?: string;

  constructor(
    message: string = "Internal server error",
    code: number = 500,
    details?: string,
  ) {
    super(message);
    this.name = "RequestError";
    this.code = code;
    this.details = details;
  }
}

// CRUD Request Exceptions
export class LoadError extends RequestError {
  constructor(
    details?: string,
    code?: number,
    name: string = "object",
    message: string = `Unable to load ${name}/s`,
  ) {
    if (code === 404) {
      message = `No ${name}/s found`;
    }
    super(message, code, details);
    this.name = "LoadError";
  }
}
export class CreateError extends RequestError {
  constructor(
    details?: string,
    code?: number,
    name: string = "object",
    message: string = `Unable to create ${name}/s`,
  ) {
    super(message, code, details);
    this.name = "CreateError";
  }
}
export class UpdateError extends RequestError {
  constructor(
    details?: string,
    code?: number,
    name: string = "object",
    message: string = `Unable to update ${name}/s`,
  ) {
    super(message, code, details);
    this.name = "UpdateError";
  }
}
export class DeleteError extends RequestError {
  constructor(
    details?: string,
    code?: number,
    name: string = "object",
    message: string = `Unable to delete ${name}/s`,
  ) {
    super(message, code, details);
    this.name = "DeleteError";
  }
}

// Catch Request Error
export function catchRequestError(err: unknown) {
  if (err instanceof RequestError) {
    // Return error response
    return {
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
    };
  }
  return {
    error: {
      code: 500,
      message: "Internal server error",
    },
  };
}

// Response Details class
// export class ResponseDetails<T> {
//     status: number;
//     data?: T;
//     message?: string;
//     code?: unknown;

//     constructor(
//       status: number = 500,
//       message?: string,
//       code?: unknown,
//       data?: T
//     ) {
//       this.status = status;
//       this.message = message;
//       this.code = code;
//       this.data = data;
//     }

//     static success<T>(status: number = 200, data?: T, message?: string): ResponseDetails<T> {
//       return new ResponseDetails(status, message, undefined, data);
//     }

//     static error(status: number, message?: string, code?: unknown): ResponseDetails<void> {
//       return new ResponseDetails(status, message, code, undefined);
//     }
// }

// Response Details interface
export interface ResponseDetails<T = unknown> {
  status: number;
  data?: T;
  message?: string;
  code?: unknown;
}

// Response Details static methods
export const ResponseDetails = {
  success<T>(
    status: number = 200,
    data?: T,
    message?: string,
  ): ResponseDetails<T> {
    return { status, message, data };
  },

  error(
    status: number,
    message?: string,
    code?: unknown,
  ): ResponseDetails<void> {
    return { status, message, code };
  },
};
