export function errorMiddleware(error, _request, response, _next) {
  const statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;

  if (statusCode >= 500) {
    console.error(error);
  }

  response.status(statusCode).json({
    status: 'error',
    message: statusCode >= 500 ? 'Internal server error.' : error.message,
  });
}
