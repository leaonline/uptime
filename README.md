# Uptime

A simple Meteor package for uptime monitoring integration.

## Installation

```bash
meteor add leaonline:uptime
```

## Usage

The package is **sever-side only**.
Import and initialize the package in your server code:

```javascript
import { Uptime } from 'meteor/leaonline:uptime'

Uptime.init({
  path: Meteor.settings.uptime.path
});
```

This creates a HTTP GET endpoint that returns a simple status message for uptime monitors.
Make sure to configure the `uptime.path` setting in your Meteor `settings.json`:

```json
{
  "uptime": {
    "path": "/your-monitoring-endpoint"
  }
}
```

The default status is 200, returning the following JSON response:

```json
{
  "status": "ok",
  "available": true,
  "since": "2026-08-20T10:10:39.211Z"
}
```

The `since` field represents the timestamp of the last change of the status, which
is by default the call to `Uptime.init`.

You can obtain the current status by calling `Uptime.getStatus()`.

To set a new status (for whatever reason) you can call `Uptime.getStatus`:

```js
Uptime.setStatus({
  code: 503,
  available: false,
  status: 'unavailable'  
})
```

It is advised to use valid http status codes.

## License

MIT, see license file
