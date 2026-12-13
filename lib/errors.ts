// Turns whatever RTK Query throws into a readable message for the UI.

interface ApiErrorBody {
  message: string;
  details?: unknown;
}

const isApiErrorBody = (value: unknown): value is ApiErrorBody =>
  typeof value === 'object' &&
  value !== null &&
  'message' in value &&
  typeof value.message === 'string';

// express-validator errors look like [{ path: 'email', msg: 'Invalid value' }, ...]
const extractFieldErrors = (details: unknown): string[] => {
  if (!Array.isArray(details)) {
    return [];
  }
  return details.flatMap((item: unknown) =>
    typeof item === 'object' && item !== null && 'path' in item && 'msg' in item
      ? [`${String(item.path)}: ${String(item.msg)}`]
      : [],
  );
};

export function getErrorMessage(error: unknown): string {
  if (typeof error !== 'object' || error === null) {
    return 'Something went wrong';
  }

  if ('status' in error) {
    if (error.status === 'FETCH_ERROR') {
      return 'Cannot reach the server. Is the backend running?';
    }
    if ('data' in error && isApiErrorBody(error.data)) {
      const fields = extractFieldErrors(error.data.details);
      return fields.length > 0
        ? `${error.data.message} (${fields.join(', ')})`
        : error.data.message;
    }
    return 'Something went wrong';
  }

  if ('message' in error && typeof error.message === 'string') {
    return error.message;
  }
  return 'Something went wrong';
}
