# API documentation

Base URL: `http://localhost:5000/api`

## Health

`GET /health`

Returns `200` when MongoDB is connected, or `503` while the API is running without a database connection.

```json
{
  "status": "ok",
  "database": {
    "status": "connected"
  }
}
```

The response's `status` is `degraded` and database status is `disconnected` when MongoDB is unavailable.
