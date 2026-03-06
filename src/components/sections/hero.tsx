
import Image from "next/image"
import { PlaceHolderImages } from "@/app/lib/placeholder-images"
import { Button } from "@/components/ui/button"
import { Countdown } from "@/components/countdown"
import Link from "next/link"

export function HeroSection() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-conference')
  const hostImg = PlaceHolderImages.find(img => img.id === 'ebizmark-logo')

  return (
    <section className="relative min-h-[90vh] flex items-center pt-10 pb-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-primary/5 skew-x-12 -translate-x-1/4 -z-10" />
      
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        {/* Image Content (Now on the Left) */}
        <div className="relative animate-in fade-in zoom-in duration-1000 delay-200 order-2 lg:order-1">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            {heroImg && (
              <Image 
                src={heroImg.imageUrl} 
                alt="Conference Visual" 
                width={1200} 
                height={600}
                className="w-full h-auto object-cover"
                data-ai-hint="digital network"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
          </div>
          
          {/* Floating Stats Card */}
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border animate-bounce-slow z-20">
            <p className="text-3xl font-headline font-bold text-primary">100+</p>
            <p className="text-sm text-muted-foreground font-medium">International Speakers</p>
          </div>
        </div>

        {/* Text Content (Now on the Right) */}
        <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-700 order-1 lg:order-2">
          <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full text-primary text-sm font-semibold">
            <span>3rd International Conference</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-headline font-bold text-secondary leading-[1.1]">
            ICoDSS <span className="text-primary">2026</span>
          </h1>

          <div className="space-y-4">
            <h2 className="text-2xl lg:text-3xl font-headline font-semibold text-secondary/80 max-w-xl">
              Human-Centered AI for Shared Prosperity
            </h2>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Advancing Digital Systems, Social Transformation, and Scientific Inquiry in the era of artificial intelligence.
            </p>
          </div>

          <div className="flex flex-col space-y-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white rounded-xl shadow-sm border">
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Conference Date</p>
                <p className="text-xl font-headline font-bold text-secondary">Thursday, 23 July 2026</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="flex flex-col">
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Hosted by</p>
                {hostImg && (
                  <Image 
                    src={hostImg.imageUrl} 
                    alt="Ebizmark" 
                    width={100} 
                    height={40} 
                    className="opacity-80 grayscale hover:grayscale-0 transition-all"
                  />
                )}
              </div>
            </div>

            <div className="pt-4">
              <Countdown />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full px-8 h-12 text-base" asChild>
              <Link href="/submit">Submit Abstract</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary/5 rounded-full px-8 h-12 text-base" asChild>
              <Link href="/register">Register as Participant</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
