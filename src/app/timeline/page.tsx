
import { Calendar, Clock, MapPin } from "lucide-react"

const schedule = [
  { time: "08:00 - 09:00", title: "Registration & Morning Coffee", type: "General" },
  { time: "09:00 - 09:30", title: "Opening Ceremony", type: "Ceremony" },
  { time: "09:30 - 10:30", title: "Keynote Session: The Future of Human-Centered AI", type: "Keynote" },
  { time: "10:30 - 10:45", title: "Coffee Break & Networking", type: "Break" },
  { time: "10:45 - 12:30", title: "Parallel Sessions: Track A (Digital), Track B (Social)", type: "Parallel" },
  { time: "12:30 - 13:30", title: "Lunch Break", type: "Break" },
  { time: "13:30 - 15:30", title: "Parallel Sessions: Track C (Science), Track D (Innovation)", type: "Parallel" },
  { time: "15:30 - 16:00", title: "Afternoon Refreshments", type: "Break" },
  { time: "16:00 - 17:00", title: "Panel Discussion: Shared Prosperity in AI Age", type: "Panel" },
  { time: "17:00 - 17:30", title: "Award Ceremony & Closing Statement", type: "Ceremony" },
]

export default function TimelinePage() {
  return (
    <div className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-secondary">Conference Timeline</h1>
            <p className="text-lg text-muted-foreground">Thursday, 23 July 2026. All times in GMT+7.</p>
          </div>

          <div className="space-y-4">
            {schedule.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border flex flex-col md:flex-row md:items-center gap-6 group hover:border-primary transition-all">
                <div className="md:w-48 shrink-0 flex items-center gap-2 text-primary font-headline font-bold">
                  <Clock className="h-5 w-5" />
                  {item.time}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                      item.type === 'Keynote' ? 'bg-primary text-white' : 
                      item.type === 'Parallel' ? 'bg-secondary text-white' : 
                      'bg-muted text-muted-foreground'
                    }`}>
                      {item.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-headline font-bold text-secondary group-hover:text-primary transition-colors">{item.title}</h3>
                </div>
                <div className="md:w-32 shrink-0 flex items-center gap-2 text-muted-foreground text-sm">
                  <MapPin className="h-4 w-4" />
                  Main Hall
                </div>
              </div>
            ))}
          </div>

          <div className="p-8 bg-secondary text-white rounded-3xl text-center space-y-6">
            <h2 className="text-2xl font-headline font-bold">Important Information</h2>
            <p className="text-white/70">Please note that the schedule is subject to minor changes. Registered participants will receive the final guidebook 1 week before the event.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
                <Calendar className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Add to Calendar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
