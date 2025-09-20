import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Store, Code } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "Store Management System",
      description:
        "A comprehensive store management system featuring a React frontend for user interfaces and a robust Java backend for business logic. Includes inventory management, sales tracking, and customer management features.",
      technologies: ["React", "Java", "Spring", "PostgreSQL", "REST API"],
      icon: Store,
      links: {
        github: "https://github.com/rafaelform/store-management",
        demo: "#",
      },
    },
    {
      title: "Personal GitHub Repository",
      description:
        "A comprehensive collection of diverse implementations ranging from algorithms and data structures to full-stack systems. Showcases various programming paradigms, design patterns, and technology stacks.",
      technologies: ["Python", "JavaScript", "Java", "Algorithms", "Full-Stack"],
      icon: Code,
      links: {
        github: "https://github.com/rafaelform",
        demo: "#",
      },
    },
    {
      title: "Voice Quality Prediction Models",
      description:
        "Deep learning models for predicting voice quality using advanced neural networks. Part of research work at AKCIT focusing on audio processing and machine learning applications in telecommunications.",
      technologies: ["Python", "PyTorch", "Deep Learning", "Audio Processing", "Research"],
      icon: Code,
      links: {
        github: "#",
        demo: "#",
      },
    },
    {
      title: "Text-to-Speech Systems",
      description:
        "Backend systems and APIs for text-to-speech conversion developed during research at UFRN. Includes audio processing pipelines and web interfaces for easy access to TTS functionality.",
      technologies: ["Python", "Audio Processing", "FastAPI", "Research", "Backend"],
      icon: Code,
      links: {
        github: "#",
        demo: "#",
      },
    },
  ]

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">Featured Projects</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A selection of projects that showcase my skills in software development, AI research, and system design
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow group">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                      <IconComponent className="h-5 w-5 text-secondary" />
                    </div>
                    <span className="text-primary">{project.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-secondary/10 text-secondary hover:bg-secondary/20"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </a>
                    </Button>
                    {project.links.demo !== "#" && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
