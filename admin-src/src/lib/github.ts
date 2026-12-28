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

function slugifyFileStem(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      resolve(result.slice(result.indexOf(',') + 1))
    }
    reader.onerror = () => reject(new Error('Impossible de lire le fichier'))
    reader.readAsDataURL(file)
  })
}

// Uploads an image under assets/uploads/ and returns its repo-relative path,
// ready to drop straight into a product/offer/banner "image" field.
export async function uploadImageFile(file: File, folder = 'assets/uploads'): Promise<string> {
  const dot = file.name.lastIndexOf('.')
  const ext = dot >= 0 ? file.name.slice(dot).toLowerCase() : ''
  const stem = slugifyFileStem(dot >= 0 ? file.name.slice(0, dot) : file.name) || 'image'
  const path = `${folder}/${Date.now()}-${stem}${ext}`
  const content = await fileToBase64(file)
  await ghRequest<{ content: { sha: string } }>(`/repos/${OWNER}/${REPO}/contents/${path}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: `Upload image: ${path} (via admin)`, content, branch: BRANCH }),
  })
  return path
}
