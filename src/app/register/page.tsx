
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { CheckCircle2, ShieldCheck, CreditCard } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function RegisterPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Registration Submitted",
        description: "You will receive a confirmation email with payment details shortly.",
      })
    }, 1500)
  }

  return (
    <div className="py-20 bg-muted/20 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-secondary">Participant Registration</h1>
          <p className="text-muted-foreground">Secure your spot at the 3rd International Conference on Digital, Social, and Science.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {[
            { type: "Presenter", price: "$250", desc: "For accepted authors who will present their work." },
            { type: "Participant", price: "$150", desc: "For attendees joining the sessions and network." },
            { type: "Student", price: "$75", desc: "Discounted rate for active postgraduate/undergraduate students." },
          ].map((tier, idx) => (
            <Card key={idx} className={`border-2 ${idx === 1 ? 'border-primary shadow-xl scale-105' : ''}`}>
              <CardHeader className="text-center">
                <CardTitle className="font-headline text-xl">{tier.type}</CardTitle>
                <div className="text-3xl font-headline font-black text-primary py-2">{tier.price}</div>
                <CardDescription>{tier.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <Card className="shadow-2xl border-primary/10">
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Registration Form</CardTitle>
              <CardDescription>Enter your professional details as you want them to appear on your certificate.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullname">Full Name (with Titles)</Label>
                  <Input id="fullname" placeholder="Prof. Dr. Jane Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="jane@university.edu" required />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="institution">Institution / University</Label>
                  <Input id="institution" placeholder="Stanford University" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="id">Indonesia</SelectItem>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                      <SelectItem value="sg">Singapore</SelectItem>
                      <SelectItem value="my">Malaysia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <Label>Participation Type</Label>
                <RadioGroup defaultValue="participant" className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2 border p-3 rounded-xl cursor-pointer hover:bg-muted">
                    <RadioGroupItem value="presenter" id="p1" />
                    <Label htmlFor="p1">Presenter</Label>
                  </div>
                  <div className="flex items-center space-x-2 border p-3 rounded-xl cursor-pointer hover:bg-muted">
                    <RadioGroupItem value="participant" id="p2" />
                    <Label htmlFor="p2">Participant</Label>
                  </div>
                  <div className="flex items-center space-x-2 border p-3 rounded-xl cursor-pointer hover:bg-muted">
                    <RadioGroupItem value="student" id="p3" />
                    <Label htmlFor="p3">Student</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 border-t pt-6">
              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-xl w-full">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground">
                  By clicking register, you agree to our conference ethics statement and privacy policy. Your information will be stored securely for conference purposes only.
                </p>
              </div>
              <Button type="submit" disabled={loading} className="w-full h-14 rounded-full text-lg bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                {loading ? "Processing..." : "Complete Registration"}
              </Button>
              <p className="text-center text-sm text-muted-foreground flex items-center justify-center gap-2">
                <CreditCard className="h-4 w-4" /> Secure Payment Gateway Enabled
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
