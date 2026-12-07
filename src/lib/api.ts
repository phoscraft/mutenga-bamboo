import { apiEndpoint, siteEndpoint } from './../global';
import axios from 'axios'

const api = axios.create(
  {
    baseURL: siteEndpoint, //set the base url on .env file
    timeout: 5000
  }
)

export const getPosts = () : string => {
  /**
   * make your request here
   */
  return ''
}
/**
 * Fetches JSON from the stories API. Returns null instead of throwing when the
 * API is unreachable or answers with an error, so pages can render a fallback.
 */
export async function fetchApi<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${apiEndpoint}${path}`)
    if (!res.ok) return null
    return (await res.json()) as T
  } catch (error) {
    console.warn(`Stories API unavailable (${apiEndpoint}${path}):`, (error as Error).message)
    return null
  }
}
