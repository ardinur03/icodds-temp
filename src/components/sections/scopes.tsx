
import { Laptop, Users, FlaskConical, Cpu, Globe, Zap, Shield, Briefcase, GraduationCap, Leaf } from "lucide-react"

const categories = [
  {
    title: "Digital",
    icon: Laptop,
    color: "bg-blue-500",
    items: [
      { name: "Artificial Intelligence (AI)", icon: Cpu },
      { name: "Digital Systems & Innovation", icon: Zap },
      { name: "Big Data & Smart Technology", icon: Laptop },
      { name: "Cybersecurity & Digital Ethics", icon: Shield },
    ]
  },
  {
    title: "Social",
    icon: Users,
    color: "bg-teal-500",
    items: [
      { name: "Digital Economy & Business", icon: Briefcase },
      { name: "Education & Society", icon: GraduationCap },
      { name: "Social Transformation", icon: Users },
      { name: "Digital Policy", icon: Globe },
    ]
  },
  {
    title: "Science",
    icon: FlaskConical,
    color: "bg-indigo-500",
    items: [
      { name: "Applied Science & Research", icon: FlaskConical },
      { name: "Sustainability", icon: Leaf },
      { name: "Global Development", icon: Globe },
      { name: "Inquiry-based Learning", icon: Zap },
    ]
  }
]

export function ScopesSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-secondary">Conference Scopes</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Exploring the intersection of technology, humanity, and scientific discovery.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div key={category.title} className="bg-white rounded-3xl p-8 shadow-xl shadow-secondary/5 border hover:border-primary transition-all group flex flex-col h-full">
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-4 rounded-2xl ${category.color} text-white shadow-lg`}>
                  <category.icon className="h-8 w-8" />
                </div>
                <h3 className="text-3xl font-headline font-bold text-secondary">{category.title}</h3>
              </div>
              
              <div className="space-y-4 flex-grow">
                {category.items.map((item) => (
                  <div key={item.name} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
                    <div className="p-2 bg-muted rounded-lg text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="font-medium text-secondary/80">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
