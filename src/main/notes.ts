import { existsSync, promises, readFileSync } from 'fs'
import { writeFileSync } from 'node:original-fs'

export async function getNotes(directory: string | null) {
  if (!directory) return []
  try {
    const all_files = await promises.readdir(`${directory}/notes`, { recursive: true })
    return all_files.filter((f) => !f.startsWith('.') && f.endsWith('.md'))
  } catch (err) {
    console.error('Error reading directory:', err)
  }
  return []
}

export function saveNote(directory: string, filename: string, content: string) {
  try {
    const noteFile = `${directory}/notes/${filename}`
    writeFileSync(noteFile, content)
  } catch (err) {
    console.error('Error saving note:', err)
  }
}

export function readNote(directory: string, filename: string) {
  try {
    const noteFile = `${directory}/notes/${filename}`
    if (existsSync(noteFile)) {
      return readFileSync(noteFile, 'utf8')
    }
    return ''
  } catch (err) {
    console.error('Error reading note:', err)
  }
  return ''
}
