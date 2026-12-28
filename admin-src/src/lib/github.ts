// Same mechanism the previous static admin.html used: the admin's own
// fine-grained GitHub personal access token (repo-scoped to Contents
// read/write), kept only in this browser's localStorage, talking straight
// to GitHub's REST Contents API. No server, no shared password.

export const OWNER = 'nachatshop3-maker'
export const REPO = 'zellora'
export const BRANCH = 'main'
const TOKEN_KEY = 'zl-admin-gh-token'

export function getGithubToken(): string {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function setGithubToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearGithubToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export class GithubApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

async function ghRequest<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const res = await fetch('https://api.github.com' + path, {
    ...opts,
    headers: {
      Authorization: 'Bearer ' + getGithubToken(),
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(opts.headers || {}),
    },
  })
  let body: unknown = null
  try {
    body = await res.json()
  } catch {
    /* no body */
  }
  if (!res.ok) {
    let message = 'Erreur GitHub ' + res.status
    if (body && typeof body === 'object' && 'message' in body) {
      message = String((body as { message: unknown }).message)
    }
    throw new GithubApiError(message, res.status)
  }
  return body as T
}

export async function checkRepoAccess(): Promise<string> {
  const info = await ghRequest<{ full_name: string }>(`/repos/${OWNER}/${REPO}`)
  return info.full_name
}

function b64EncodeUtf8(str: string): string {
  const bytes = new TextEncoder().encode(str)
  let bin = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(bin)
}

function b64DecodeUtf8(b64: string): string {
  const bin = atob(b64.replace(/\n/g, ''))
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
  return new TextDecoder('utf-8').decode(bytes)
}

export interface GithubFile<T> {
  data: T
  sha: string | null
}

export async function readJsonFile<T>(path: string): Promise<GithubFile<T>> {
  try {
    const res = await ghRequest<{ content: string; sha: string }>(
      `/repos/${OWNER}/${REPO}/contents/${path}?ref=${BRANCH}`,
    )
    return { data: JSON.parse(b64DecodeUtf8(res.content)) as T, sha: res.sha }
  } catch (err) {
    if (err instanceof GithubApiError && err.status === 404) {
      return { data: null as T, sha: null }
    }
    throw err
  }
}

export async function writeJsonFile(path: string, value: unknown, sha: string | null, message: string): Promise<string> {
  const content = b64EncodeUtf8(JSON.stringify(value, null, 2) + '\n')
  const body: Record<string, unknown> = { message, content, branch: BRANCH }
  if (sha) body.sha = sha
  const result = await ghRequest<{ content: { sha: string } }>(`/repos/${OWNER}/${REPO}/contents/${path}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  return result.content.sha
}
