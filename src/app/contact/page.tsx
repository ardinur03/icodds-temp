
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ContactPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Message Sent",
        description: "Our committee will respond to your inquiry within 24 hours.",
      })
    }, 1500)
  }

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-secondary">Contact Us</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Have questions about the conference? Our team is here to help.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-headline font-bold text-secondary">Get in Touch</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-secondary">Email</p>
                    <p className="text-muted-foreground">info@icodss.org</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-secondary">Phone</p>
                    <p className="text-muted-foreground">+62 812-3456-7890</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-secondary">Office</p>
                    <p className="text-muted-foreground">Jakarta International Expo Center, Indonesia</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-secondary p-8 rounded-3xl text-white space-y-4">
              <h3 className="text-xl font-headline font-bold flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                Live Support
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">Need instant help? Our WhatsApp support is available Monday to Friday, 9:00 - 17:00 (GMT+7).</p>
              <Button className="w-full bg-white text-secondary hover:bg-white/90 rounded-full font-bold">
                Chat with Committee
              </Button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <Card className="shadow-2xl border-primary/10 overflow-hidden">
              <CardHeader className="bg-primary/5 border-b">
                <CardTitle className="font-headline">Send us a Message</CardTitle>
                <CardDescription>Fill out the form below and we will get back to you as soon as possible.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleSend} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="John Smith" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="john@example.com" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="Submission Inquiry" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="How can we help you?" className="min-h-[150px]" required />
                  </div>
                  <Button type="submit" disabled={loading} className="w-full h-14 bg-primary hover:bg-primary/90 rounded-full text-lg shadow-xl shadow-primary/20">
                    {loading ? "Sending..." : "Send Message"}
                    <Send className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
