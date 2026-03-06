import Image from "next/image"
import { PlaceHolderImages } from "@/app/lib/placeholder-images"
import { Linkedin, Twitter } from "lucide-react"

const speakers = [
  {
    name: "Prof. Sarah Johnson",
    role: "Expert in Human-Centered AI",
    org: "Stanford University",
    bio: "Sarah leads the Human-AI Interaction lab and has published over 200 papers on ethical technology systems.",
    imgId: "speaker-1"
  },
  {
    name: "Dr. Ahmed Mansour",
    role: "Digital Transformation Specialist",
    org: "Global Tech Institute",
    bio: "Ahmed specializes in social transformation through digital systems in developing nations.",
    imgId: "speaker-2"
  },
  {
    name: "Dr. Chen Wei",
    role: "Head of AI Ethics",
    org: "Innovate Cyber Labs",
    bio: "Chen is a pioneer in cybersecurity frameworks that prioritize human agency and transparency.",
    imgId: "speaker-1"
  },
  {
    name: "Prof. Elena Rossi",
    role: "Social Science Researcher",
    org: "University of Milan",
    bio: "Elena's work explores the psychological impacts of digital economy integration on diverse populations.",
    imgId: "speaker-2"
  }
]

export function SpeakersSection() {
  return (
    <section id="speakers" className="py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-secondary">Keynote Speakers</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Meet the world-class researchers and industry leaders headlining ICoDSS 2026.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, idx) => {
            const img = PlaceHolderImages.find(i => i.id === speaker.imgId)
            return (
              <div key={idx} className="bg-white rounded-3xl overflow-hidden border hover:border-primary transition-all group">
                <div className="aspect-square relative overflow-hidden">
                  {img && (
                    <Image 
                      src={img.imageUrl} 
                      alt={speaker.name} 
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                    <button className="p-2 bg-white rounded-full shadow-lg hover:bg-primary hover:text-white transition-colors">
                      <Linkedin className="h-4 w-4" />
                    </button>
                    <button className="p-2 bg-white rounded-full shadow-lg hover:bg-primary hover:text-white transition-colors">
                      <Twitter className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-headline font-bold text-secondary">{speaker.name}</h3>
                  <p className="text-primary font-medium text-sm">{speaker.role}</p>
                  <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest">{speaker.org}</p>
                  <p className="text-sm text-muted-foreground line-clamp-3 pt-4">{speaker.bio}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
