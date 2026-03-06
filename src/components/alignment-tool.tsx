
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { checkSubmissionAlignment, type SubmissionAlignmentOutput } from "@/ai/flows/author-submission-alignment-check-flow"
import { Loader2, CheckCircle2, AlertCircle, Sparkles } from "lucide-react"

const conferenceScopes = [
  "Artificial Intelligence (AI)",
  "Digital Systems & Innovation",
  "Big Data & Smart Technology",
  "Cybersecurity & Digital Ethics",
  "Digital Economy & Business",
  "Education & Society in the Digital Era",
  "Applied Science & Research",
  "Sustainability & Global Development"
]

export function AlignmentTool() {
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SubmissionAlignmentOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleCheck = async () => {
    if (!content.trim()) return
    setLoading(true)
    setError(null)
    try {
      const output = await checkSubmissionAlignment({
        submissionContent: content,
        conferenceScopes
      })
      setResult(output)
    } catch (err) {
      setError("Failed to analyze alignment. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full shadow-2xl border-primary/20 bg-white/50 backdrop-blur">
      <CardHeader className="text-center">
        <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <Sparkles className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-2xl font-headline">Submission Alignment Tool</CardTitle>
        <CardDescription>
          Paste your abstract or paper text below to see how well it aligns with ICoDSS 2026 scopes.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Textarea 
          placeholder="Enter your submission content here..." 
          className="min-h-[200px] text-base"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        
        <Button 
          onClick={handleCheck} 
          disabled={loading || !content.trim()} 
          className="w-full bg-primary hover:bg-primary/90 h-12 text-base rounded-full"
        >
          {loading ? (
            <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing Submission...</>
          ) : (
            "Check Thematic Alignment"
          )}
        </Button>

        {error && (
          <div className="p-4 bg-destructive/10 text-destructive rounded-xl flex items-center gap-3 border border-destructive/20">
            <AlertCircle className="h-5 w-5" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {result && (
          <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-headline font-bold text-lg">Overall Alignment Score</h4>
                <span className="text-3xl font-headline font-black text-primary">{result.overallAlignmentScore}%</span>
              </div>
              <Progress value={result.overallAlignmentScore} className="h-3" />
            </div>

            <div className="grid gap-4">
              <h4 className="font-headline font-bold flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                Scope Analysis
              </h4>
              <div className="grid gap-3">
                {result.alignmentDetails.map((detail, idx) => (
                  <div key={idx} className="p-4 bg-white rounded-xl border group hover:border-primary transition-colors">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-secondary">{detail.scope}</span>
                      <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">{detail.alignmentScore}%</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{detail.explanation}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-secondary text-white rounded-2xl shadow-xl">
              <h4 className="font-headline font-bold text-lg mb-3 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Suggestions for Improvement
              </h4>
              <p className="text-white/80 text-sm leading-relaxed">{result.suggestionsForImprovement}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
