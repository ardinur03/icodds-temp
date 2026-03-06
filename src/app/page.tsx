import { HeroSection } from "@/components/sections/hero"
import { PreviousStatsSection } from "@/components/sections/previous-stats"
import { ScopesSection } from "@/components/sections/scopes"
import { SpeakersSection } from "@/components/sections/speakers"
import { AlignmentTool } from "@/components/alignment-tool"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { PlaceHolderImages } from "@/app/lib/placeholder-images"
import { Countdown } from "@/components/countdown"

export default function Home() {
  const posterImg = PlaceHolderImages.find(img => img.id === 'conference-poster')
  const hostImg = PlaceHolderImages.find(img => img.id === 'ebizmark-logo')

  return (
    <div className="flex flex-col">
      <HeroSection />

      {/* Theme Highlight Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-headline font-bold text-secondary leading-tight">
                "Human-Centered AI for Shared Prosperity: Advancing Digital Systems, Social Transformation, and Scientific Inquiry"
              </h2>
              <div className="h-1.5 w-24 bg-primary mx-auto rounded-full" />
              <p className="text-lg text-muted-foreground leading-relaxed">
                ICoDSS 2026 brings together international experts to discuss the crucial role of human-centric design in artificial intelligence, ensuring that technological advancement leads to inclusive growth and scientific breakthroughs.
              </p>
            </div>
            
            <div className="pt-8 border-t border-muted space-y-10">
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Conference Date</p>
                  <p className="text-2xl font-headline font-bold text-secondary">Thursday, 23 July 2026</p>
                </div>
                <div className="hidden md:block h-12 w-px bg-border" />
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Hosted by</p>
                  {hostImg && (
                    <Image 
                      src={hostImg.imageUrl} 
                      alt="Ebizmark" 
                      width={1200} 
                      height={80} 
                      className="h-10 w-auto opacity-90 grayscale hover:grayscale-0 transition-all mx-auto"
                      data-ai-hint="corporate logo"
                    />
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Event Starts In</p>
                <Countdown />
              </div>
            </div>
          </div>
        </div>
      </section>

      <PreviousStatsSection />

      <ScopesSection />

      <SpeakersSection />

      {/* Overview & AI Tool Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-headline font-bold text-secondary">Call for Abstracts</h2>
                <p className="text-lg text-muted-foreground">
                  We invite researchers, academics, and practitioners to submit their original work. All accepted papers will be published in conference proceedings.
                </p>
              </div>

              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
                {posterImg && (
                  <Image 
                    src={posterImg.imageUrl} 
                    alt="ICoDSS 2026 Poster" 
                    width={800} 
                    height={1200}
                    className="w-full h-auto transition-transform group-hover:scale-[1.02] duration-500"
                    data-ai-hint="academic poster"
                  />
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </div>
            </div>

            <div className="space-y-12">
              <div className="space-y-6">
                <h3 className="text-3xl font-headline font-bold text-secondary">Are you ready to submit?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Use our intelligent alignment tool to verify if your research topic fits our conference scopes perfectly before you officially submit.
                </p>
                <AlignmentTool />
              </div>

              <div className="bg-white p-8 rounded-3xl border shadow-sm space-y-6">
                <h3 className="text-2xl font-headline font-bold text-secondary">Important Deadlines</h3>
                <div className="space-y-4">
                  {[
                    { label: "Abstract Submission", date: "April 15, 2026", color: "text-primary" },
                    { label: "Notification of Acceptance", date: "May 20, 2026", color: "text-secondary" },
                    { label: "Full Paper Deadline", date: "June 10, 2026", color: "text-secondary" },
                    { label: "Conference Date", date: "July 23, 2026", color: "text-primary font-bold" },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-3 border-b border-muted last:border-0">
                      <span className="font-medium text-muted-foreground">{item.label}</span>
                      <span className={`font-headline ${item.color}`}>{item.date}</span>
                    </div>
                  ))}
                </div>
                <Button className="w-full bg-secondary hover:bg-secondary/90 h-12 rounded-full" asChild>
                  <Link href="/timeline">View Full Schedule</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-headline font-bold">Join the Global Innovation Network</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Reserve your spot today to participate in the most influential digital and social conference of 2026.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-bold h-14 px-10 rounded-full text-lg shadow-xl" asChild>
              <Link href="/register">Register Now</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 h-14 px-10 rounded-full text-lg" asChild>
              <Link href="/contact">Inquire for Partnerships</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
