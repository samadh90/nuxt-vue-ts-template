export function useApi() {
  const config = useRuntimeConfig()
  const headers: Record<string, string> = {}

  // Add a token if needed:
  // headers['Authorization'] = `Bearer ${config.public.apiToken}`

  function get<T>(url: string) {
    return useFetch<T>(url, { headers })
  }

  function post<T>(url: string, body: Record<string, unknown>) {
    return $fetch<T>(url, { method: 'POST', headers, body })
  }

  function patch<T>(url: string, body: Record<string, unknown>) {
    return $fetch<T>(url, { method: 'PATCH', headers, body })
  }

  function del<T>(url: string) {
    return $fetch<T>(url, { method: 'DELETE', headers })
  }

  return { get, post, patch, del }
}
