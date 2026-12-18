import { constants, copyFileSync, lstatSync, mkdirSync, readdirSync, realpathSync, symlinkSync } from 'node:fs'
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = realpathSync(dirname(fileURLToPath(import.meta.url)))
const target = process.argv[2]
if (!target || !isAbsolute(target) || process.argv.length !== 3)
  throw Error('Usage: node setup.mjs <absolute project path>')

const stat = path => lstatSync(path, { throwIfNoEntry: false })
const fail = path => { throw Error('Conflicting path, kept unchanged: ' + path) }

if (stat(join(source, '.git'))) throw Error('Run from a freshly extracted template ZIP')

// Resolve existing ancestors before creating any missing directories.
let parent = resolve(target)
while (!stat(parent)) {
  if (parent === dirname(parent)) fail(parent)
  parent = dirname(parent)
}
const root = resolve(realpathSync(parent), relative(parent, resolve(target)))
function contains(base, path) {
  const rel = relative(base, path)
  return !isAbsolute(rel) && rel !== '..' && !rel.startsWith('..' + sep)
}
if (contains(source, root) || contains(root, source)) fail(root)
mkdirSync(root, { recursive: true })

function ensureDirectory(path) {
  if (!stat(path)) mkdirSync(path)
  if (!stat(path).isDirectory()) fail(path)
  return path
}

function deploy(from, to) {
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const name = entry.name
    if (['.git', '.gitignore', '.gitattributes', '.gitkeep'].includes(name)) continue
    if (from === source && ['setup.mjs', 'README.md'].includes(name)) continue
    const src = join(from, name)
    const dest = join(to, name)
    if (entry.isDirectory()) {
      deploy(src, ensureDirectory(dest))
    } else if (entry.isFile()) {
      if (!stat(dest)) copyFileSync(src, dest, constants.COPYFILE_EXCL)
      if (!stat(dest).isFile()) fail(dest)
    } else {
      fail(src)
    }
  }
}

deploy(source, root)
const matt = join(root, '_agent', 'matt')
const skills = ensureDirectory(join(ensureDirectory(join(matt, '.agents')), 'skills'))
const claude = ensureDirectory(join(matt, '.claude'))
const link = join(claude, 'skills')
if (!stat(link)) {
  try {
    symlinkSync(relative(claude, skills), link, 'dir')
  } catch (error) {
    if (process.platform !== 'win32' || !['EPERM', 'EACCES'].includes(error.code)) throw error
    symlinkSync(skills, link, 'junction')
    console.warn('Windows junction uses an absolute target:', skills)
  }
}
if (!stat(link).isSymbolicLink() || realpathSync(link) !== realpathSync(skills)) fail(link)
console.log('Project layout ready:', root)
