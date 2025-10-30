import { writeFileSync } from 'fs'
import { join } from 'path'

const dataDir = join(__dirname, '../data')

writeFileSync(join(dataDir, 'boards.json'), '[]', 'utf8')
writeFileSync(join(dataDir, 'columns.json'), '[]', 'utf8')
writeFileSync(join(dataDir, 'tasks.json'), '[]', 'utf8')

console.log('JSON files initialized (no BOM)')