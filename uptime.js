import { WebApp } from 'meteor/webapp'

/** @private */
const timestamp = () => new Date().toISOString()
/** @private */
const toStatus = ({ code = 200, available = true, status = 'ok' } = {}) => ({
  code, available, status, since: timestamp()
})

/** @private */
const internal = {
  initialized: false,
  endpoint: '/health',
  status: toStatus()
}

/**
 * this sets up the health endpoint at the given relative path
 * @param path {string} relative URL path, such as /health
 */
const init = ({ path }) => {
  if (internal.initialized) {
    throw new Error(`${path} already initialized als health endpoint`)
  }
  internal.endpoint = path
  WebApp.handlers.get(internal.endpoint, (req, res) => {
    const current = getStatus()
    res
      .status(current.code)
      .set("Cache-Control", "no-store")
      .json({
        status: current.status,
        available: current.available,
        since: current.since,
      });
  })
}

/**
 * Sets the current status that is to be returned
 * @param code {number} a valid http status code
 * @param available {boolean} boolean flag to indicate availability
 * @param status {string} status message
 */
const setStatus = ({ code, available, status }) => {
  internal.status = toStatus({ code, available, status })
}

/**
 * returns a copy of the current status that is to be returned
 * @return {{code: number, available: boolean, status: string, since: string}}
 */
const getStatus = () => ({ ...internal.status })

/**
 * Minimal uptime endpoint.
 * Creates a WebApp (express) GET endpoint that returns a simple status response:
 * @example
 * curl http://localhost:3000/health
 * {"status":"ok","available":true,"since":"2026-08-20T08:46:52.856Z"}
 * @type {{init: init, setStatus: setStatus, getStatus: getStatus }}
 */
export const Uptime = { init, setStatus, getStatus }
