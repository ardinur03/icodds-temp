
import Image from "next/image"
import { PlaceHolderImages } from "@/app/lib/placeholder-images"
import { Users, Globe, FileText, UserCheck, GraduationCap, Building2, UserCircle, Play } from "lucide-react"

const stats = [
  { icon: Users, value: "794", label: "Registrants" },
  { icon: UserCircle, value: "8", label: "Speakers" },
  { icon: Globe, value: "10", label: "Countries" },
  { icon: FileText, value: "142", label: "Papers" },
  { icon: UserCheck, value: "369", label: "Presenters" },
  { icon: Users, value: "332", label: "Audience" },
  { icon: GraduationCap, value: "28", label: "Reviewers" },
  { icon: Building2, value: "12", label: "Institutions" },
]

export function PreviousStatsSection() {
  const prevVideoImg = PlaceHolderImages.find(img => img.id === 'previous-event')

  return (
    <section className="py-24 bg-secondary text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-headline font-bold">Take a Look Our Previous ICoDSS 2025!</h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">Reviewing the success of our second international conference which gathered minds from across the globe.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative group cursor-pointer">
            <div className="relative rounded-3xl overflow-hidden aspect-video border-4 border-white/10 shadow-2xl">
              {prevVideoImg && (
                <Image 
                  src={prevVideoImg.imageUrl} 
                  alt="ICoDSS 2025 Recap" 
                  width={800} 
                  height={450}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="h-8 w-8 text-white fill-white" />
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-white/50 text-sm font-medium">Click to watch conference highlights</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors text-center group">
                <div className="inline-flex p-3 bg-primary/20 rounded-xl mb-4 group-hover:bg-primary transition-colors">
                  <stat.icon className="h-6 w-6 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-3xl font-headline font-bold block mb-1">{stat.value}</h3>
                <p className="text-xs text-white/50 uppercase tracking-widest font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
