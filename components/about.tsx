import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Calendar, Heart, Coffee, Waves, Trophy } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-20 bg-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">About Me</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get to know more about my background, interests, and what drives my passion for technology
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-slate-900">Personal Info</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-purple-600" />
                  <span className="text-slate-600">21 years old</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-purple-600" />
                  <span className="text-slate-600">Natal, RN, Brazil</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Heart className="h-5 w-5 text-purple-600" />
                  <span className="text-slate-600">Single</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Coffee className="h-5 w-5 text-purple-600" />
                  <span className="text-slate-600">Coffee enthusiast</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-slate-900">Education</h3>
              <Card className="bg-white border-slate-200">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-slate-900">Bachelor of Information Technology</h4>
                  <p className="text-purple-600">Universidade Federal do Rio Grande do Norte (UFRN)</p>
                  <p className="text-sm text-slate-500">March 2022 - Present</p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-slate-900">Languages</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-900">Portuguese</span>
                  <span className="text-slate-600">Native</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-900">English</span>
                  <span className="text-slate-600">Fluent (Reading & Writing)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-900">Spanish</span>
                  <span className="text-slate-600">Basic</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-slate-900">Interests & Hobbies</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card className="hover:shadow-lg transition-shadow bg-white border-slate-200">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                        <Heart className="h-6 w-6 text-purple-600" />
                      </div>
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">Daily Essentials</h4>
                    <p className="text-sm text-slate-600">Physical exercise and daily reading</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow bg-white border-slate-200">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                        <Waves className="h-6 w-6 text-purple-600" />
                      </div>
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">Adventure Sports</h4>
                    <p className="text-sm text-slate-600">Surfing and Jiu-Jitsu</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow bg-white border-slate-200">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                        <Trophy className="h-6 w-6 text-purple-600" />
                      </div>
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">Learning</h4>
                    <p className="text-sm text-slate-600">Discovering new technologies</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow bg-white border-slate-200">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                        <Coffee className="h-6 w-6 text-purple-600" />
                      </div>
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">Family & Coffee</h4>
                    <p className="text-sm text-slate-600">Quality time with loved ones</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
