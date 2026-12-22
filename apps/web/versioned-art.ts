import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, sep } from 'node:path'
import type { Plugin } from 'vite'

/** Puts `/art/<version>` before every path in `code` that starts in one of the art's `folders`. */
export function versionPaths(code: string, folders: readonly string[], version: string): string {
  if (folders.length === 0) return code
  return code.replace(
    new RegExp(`(["'\`(])/(${folders.join('|')})/`, 'g'),
    (_, open: string, folder: string) => `${open}/art/${version}/${folder}/`,
  )
}

// The folders of `public` are the art; its loose files (robots.txt) keep their address.
function readArt(root: string): { folders: string[]; version: string } {
  if (!root || !existsSync(root)) return { folders: [], version: '' }
  const folders = readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
  const files = folders.flatMap((folder) =>
    readdirSync(join(root, folder), { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => join(entry.parentPath, entry.name)),
  )
  const hash = createHash('sha256')
  // The same name on Windows and on the build image, whatever order the disk lists.
  const named = files.map((file) => ({
    file,
    name: file.slice(root.length).split(sep).join('/'),
  }))
  named.sort((a, b) => (a.name < b.name ? -1 : 1))
  for (const { file, name } of named) hash.update(name).update('\0').update(readFileSync(file))
  return { folders, version: hash.digest('hex').slice(0, 10) }
}

/**
 * Gives the built site's art an address that changes with the art, so it is cached for good. The
 * files stay where `public` has them: whoever serves the site takes the prefix off, and
 * `art-version.txt` says which version it holds. The path has to start with its folder in the
 * source (`/icons/${name}.webp`), or it is left out and revalidated on every load.
 */
export function versionedArt(): Plugin {
  let art: ReturnType<typeof readArt> = { folders: [], version: '' }
  return {
    name: 'dmi:versioned-art',
    apply: (_config, { command, isPreview }) => command === 'build' || Boolean(isPreview),
    enforce: 'pre',
    configResolved(config) {
      art = readArt(config.publicDir)
    },
    // `vite preview` serves the built site, so it takes the prefix off as the real servers do.
    configurePreviewServer(server) {
      server.middlewares.use((request, _response, next) => {
        request.url = request.url?.replace(/^\/art\/[^/]+(?=\/)/, '')
        next()
      })
    },
    transform(code, id) {
      if (id.includes('node_modules')) return null
      const versioned = versionPaths(code, art.folders, art.version)
      return versioned === code ? null : { code: versioned, map: null }
    },
    transformIndexHtml: {
      // After Vite, which would look for the new address on disk.
      order: 'post',
      handler: (html) => versionPaths(html, art.folders, art.version),
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'art-version.txt', source: art.version })
    },
  }
}
