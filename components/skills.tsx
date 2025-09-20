import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Wrench, Layers, Monitor, Terminal } from "lucide-react"

export function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: ["Python", "JavaScript", "TypeScript", "Java", "Kotlin", "C/C++", "Rust", "SQL", "Bash"],
    },
    {
      title: "Frameworks & Libraries",
      icon: Layers,
      skills: ["Spring", "Django", "FastAPI", "PyTorch", "React", "React Native"],
    },
    {
      title: "Databases",
      icon: Database,
      skills: ["PostgreSQL", "SQL", "Database Design", "Query Optimization"],
    },
    {
      title: "Tools & Technologies",
      icon: Wrench,
      skills: ["vim", "git", "zsh/bash", "nvim", "LaTeX", "Docker"],
    },
    {
      title: "Operating Systems",
      icon: Monitor,
      skills: ["Linux", "Windows", "Unix Systems"],
    },
    {
      title: "Specializations",
      icon: Terminal,
      skills: ["AI/ML", "Deep Learning", "Audio Processing", "Voice Quality Prediction", "Full-Stack Development"],
    },
  ]

  return (
    <section id="skills" className="py-20 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">Technical Skills</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and the technologies I work with
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="h-5 w-5 text-secondary" />
                    </div>
                    <span className="text-primary">{category.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="outline"
                        className="border-secondary/20 text-foreground hover:bg-secondary/10 transition-colors"
                      >
                        {skill}
                      </Badge>
                    ))}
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
