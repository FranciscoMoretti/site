interface Project {
  title: string
  description: string
  href: string
}

const projectsData: Project[] = [
  {
    title: 'ChatJS',
    description:
      'Give your agent tools like web search, image generation, and code execution. Each tool installs as editable source in your project.',
    href: 'https://chatjs.dev',
  },
] as const

export default projectsData
