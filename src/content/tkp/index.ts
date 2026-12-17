import type { BankMcq, BankTkp, ModuleContent, SubtesContent } from '../types'

const modules = import.meta.glob<ModuleContent>('./modules/*.ts', { eager: true, import: 'default' })
const bank = import.meta.glob<BankTkp[]>('./bank/*.ts', { eager: true, import: 'default' })

const content: SubtesContent = {
  modules: Object.values(modules),
  mcq: [] as BankMcq[],
  tkp: Object.values(bank).flat(),
}

export default content
