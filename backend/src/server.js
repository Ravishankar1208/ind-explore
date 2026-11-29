import app from './app.js';
import { connectDatabase } from './config/database.js';
import { environment } from './config/environment.js';

const server = app.listen(environment.port, () => {
  console.info(`JacExplore API listening on http://localhost:${environment.port}`);
});

if (environment.mongoUri) {
  connectDatabase(environment.mongoUri).catch((error) => {
    console.error('MongoDB connection failed:', error.message);
  });
} else {
  console.warn('MONGO_URI is not set; starting API without a database connection.');
}

function shutdown(signal) {
  console.info(`${signal} received; closing API server.`);
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
