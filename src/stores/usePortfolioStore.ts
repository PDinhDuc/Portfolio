import { defineStore } from 'pinia'

interface Project {
  id: number
  title: string
  description: string
  link: string
}

export const usePortfolioStore = defineStore('portfolio', {
  state: () => ({
    projects: [] as Project[]
  }),
  actions: {
    addProject(project: Project) {
      this.projects.push(project)
    }
  }
})
