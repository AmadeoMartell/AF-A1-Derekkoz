export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export function createApiClient({ baseUrl = '/api', getHeaders = () => ({}) } = {}) {
  async function request(method, path, body, signal) {
    const response = await fetch(baseUrl + path, {
      method,
      signal,
      headers: { 'Content-Type': 'application/json', ...getHeaders() },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    const data = await response.json().catch(() => null)
    if (!response.ok) throw new ApiError(response.status, data?.message ?? response.statusText)
    return data
  }

  return {
    get: (path, signal) => request('GET', path, undefined, signal),
    post: (path, body) => request('POST', path, body),
    patch: (path, body) => request('PATCH', path, body),
  }
}
