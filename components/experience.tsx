import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Building } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      title: "AI Developer",
      company: "Hubbi",
      location: "Natal, IMD",
      period: "September 2024 - Present",
      description:
        "AI Developer at Hubbi startup, working on-site at LabCo MU located at Instituto Metropole Digital (IMD) at Universidade Federal do Rio Grande do Norte. Responsible for developing and deploying AI models, plus full-stack development with Django and React Native, integrating solutions for the automotive market and business optimizations.",
      technologies: ["AI/ML", "Django", "React Native", "Python", "Full-Stack Development"],
    },
    {
      title: "Developer",
      company: "AKCIT, UFG",
      location: "Remote",
      period: "June 2024 - Present",
      description:
        "Researcher at AKCIT, a company associated with the Center of Excellence in Artificial Intelligence (CEIA) at Universidade Federal de Goiás (UFG). Working as a researcher on voice quality prediction models using deep learning techniques. Also developing and deploying AI model instances for third-party use as a paid scholarship recipient.",
      technologies: ["Deep Learning", "Voice Processing", "AI Research", "Python", "PyTorch"],
    },
    {
      title: "Research Assistant",
      company: "UFRN",
      location: "Natal, RN",
      period: "July 2023 - August 2024",
      description:
        "Scientific initiation researcher at Universidade Federal do Rio Grande do Norte (UFRN) in the Department of Informatics and Applied Mathematics (DIMAP). Focused on audio processing for speech and text-to-speech conversion, plus developing backend systems to make created tools easily accessible online.",
      technologies: ["Audio Processing", "Text-to-Speech", "Backend Development", "Research", "Python"],
    },
  ]

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">Professional Experience</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            My journey in software engineering and AI research across different organizations
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl text-primary">{exp.title}</CardTitle>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center space-x-1">
                        <Building className="h-4 w-4 text-secondary" />
                        <span className="text-secondary font-medium">{exp.company}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4 text-muted" />
                        <span className="text-muted text-sm">{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-muted">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">{exp.period}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted mb-4 leading-relaxed">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className="bg-secondary/10 text-secondary hover:bg-secondary/20"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
