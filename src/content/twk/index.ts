import type { BankMcq, BankTkp, ModuleContent, SubtesContent } from '../types'

const modules = import.meta.glob<ModuleContent>('./modules/*.ts', { eager: true, import: 'default' })
const bank = import.meta.glob<BankMcq[]>('./bank/*.ts', { eager: true, import: 'default' })

const content: SubtesContent = {
  modules: Object.values(modules),
  mcq: Object.values(bank).flat(),
  tkp: [] as BankTkp[],
}

export default content
