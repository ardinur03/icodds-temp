
import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-headline font-bold text-2xl tracking-tight">
              ICoDSS <span className="text-primary">2026</span>
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              3rd International Conference on Digital, Social, and Science. Advancing Digital Systems, Social Transformation, and Scientific Inquiry for Shared Prosperity.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors">
                <Facebook className="h-4 w-4" />
              </Link>
              <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors">
                <Twitter className="h-4 w-4" />
              </Link>
              <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors">
                <Instagram className="h-4 w-4" />
              </Link>
              <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors">
                <Linkedin className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-white/70 hover:text-primary transition-colors text-sm">About Conference</Link></li>
              <li><Link href="/speakers" className="text-white/70 hover:text-primary transition-colors text-sm">Keynote Speakers</Link></li>
              <li><Link href="/timeline" className="text-white/70 hover:text-primary transition-colors text-sm">Conference Timeline</Link></li>
              <li><Link href="/submit" className="text-white/70 hover:text-primary transition-colors text-sm">Call for Papers</Link></li>
              <li><Link href="/register" className="text-white/70 hover:text-primary transition-colors text-sm">Registration</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-headline font-semibold text-lg mb-6">Resources</h4>
            <ul className="space-y-3">
              <li><Link href="/submission/guidebook" className="text-white/70 hover:text-primary transition-colors text-sm">Submission Guidebook</Link></li>
              <li><Link href="/submission/abstract-template" className="text-white/70 hover:text-primary transition-colors text-sm">Abstract Template</Link></li>
              <li><Link href="/submission/review-process" className="text-white/70 hover:text-primary transition-colors text-sm">Peer Review Process</Link></li>
              <li><Link href="/contact" className="text-white/70 hover:text-primary transition-colors text-sm">Contact Support</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-headline font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span className="text-white/70 text-sm">Jakarta, Indonesia</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="text-white/70 text-sm">+62 812-3456-7890</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-white/70 text-sm">info@icodss.org</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-white/50 text-xs">
            © 2026 ICoDSS. Hosted by Ebizmark. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
