import { dialog } from 'electron'
import { readFileSync } from 'fs'

export async function handleFileOpen() {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    title: 'Select a File',
    buttonLabel: 'Open',
    properties: ['openFile'], // Permissions
    filters: [{ name: 'PostDoc Projects', extensions: ['project'] }]
  })

  if (!canceled && filePaths.length > 0) {
    const data = JSON.parse(readFileSync(filePaths[0], 'utf-8'))
    data['path'] = filePaths[0].slice(0, filePaths[0].lastIndexOf('/'))
    return data
  }

  return null
}
