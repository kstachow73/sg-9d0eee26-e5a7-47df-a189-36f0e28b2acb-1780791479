
import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import ClientSideGoogleMap from "@/components/map/ClientSideGoogleMap";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2024);
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-sage-50 border-t border-sage-200">
      {/* Rainbow divider with animation */}
      <div 
        className="h-1 w-full bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 rainbow-animate" 
        role="presentation"
        aria-label="Decorative rainbow divider"
      />
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: About */}
          <div>
            <h3 className="text-xl font-semibold text-sage-900 mb-4">A Healthier You</h3>
            <p className="text-sage-700 mb-4 optimal-reading-width">
              Providing compassionate mental health therapy in Grand Blanc, Michigan. Specializing in depression, anxiety, and LGBTQ+ affirming care.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/ahealthieryoucounselingcenter" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Visit our Facebook page"
                className="text-sage-600 hover:text-sage-800 a11y-touch-target"
              >
                <Facebook size={20} aria-hidden="true" />
              </a>
              <a 
                href="https://www.instagram.com/ahealthieryoucounseling" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Visit our Instagram page"
                className="text-sage-600 hover:text-sage-800 a11y-touch-target"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
              <a 
                href="https://twitter.com/ahealthieryou" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Visit our Twitter page"
                className="text-sage-600 hover:text-sage-800 a11y-touch-target"
              >
                <Twitter size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-sage-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sage-700 hover:text-sage-900 a11y-link">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sage-700 hover:text-sage-900 a11y-link">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/insurance-fees" className="text-sage-700 hover:text-sage-900 a11y-link">
                  Insurance & Fees
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sage-700 hover:text-sage-900 a11y-link">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sage-700 hover:text-sage-900 a11y-link">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-sage-700 hover:text-sage-900 a11y-link">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/client-portal" className="text-sage-700 hover:text-sage-900 a11y-link">
                  Client Portal
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Column 3: Contact */}
          <div>
            <h3 className="text-xl font-semibold text-sage-900 mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="text-sage-600 mr-2 mt-1 flex-shrink-0" size={18} aria-hidden="true" />
                <span className="text-sage-700">
                  10751 S. Saginaw Street, Suite L<br />
                  Grand Blanc, MI 48439
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="text-sage-600 mr-2 flex-shrink-0" size={18} aria-hidden="true" />
                <a href="tel:+18662272708" className="text-sage-700 hover:text-sage-900 a11y-link">
                  (866) 227-2708
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="text-sage-600 mr-2 flex-shrink-0" size={18} aria-hidden="true" />
                <a href="mailto:help@ahycc.com" className="text-sage-700 hover:text-sage-900 a11y-link">
                  help@ahycc.com
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <a 
                href="https://ahealthieryoucounselingcenter.clientsecure.me" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button className="btn-primary">
                  Schedule Appointment
                </Button>
              </a>
            </div>
          </div>
          
          {/* Column 4: Professional Profiles */}
          <div>
            <h3 className="text-xl font-semibold text-sage-900 mb-4">Professional Profiles</h3>
            <div className="flex flex-col space-y-4">
              <a 
                href="https://www.psychologytoday.com/profile/123456" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center a11y-touch-target"
              >
                <div className="bg-white p-1 rounded-full mr-2">
                  <Image 
                    src="/images/logos/psychology-today-logo.svg" 
                    alt="Psychology Today logo" 
                    width={30} 
                    height={30}
                    className="rounded-full"
                  />
                </div>
                <span className="text-sage-700 hover:text-sage-900">Psychology Today</span>
              </a>
              <a 
                href="https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center a11y-touch-target"
              >
                <div className="bg-white p-1 rounded-full mr-2">
                  <Image 
                    src="/images/logos/therapyden-logo.svg" 
                    alt="TherapyDen logo" 
                    width={30} 
                    height={30}
                    className="rounded-full"
                  />
                </div>
                <span className="text-sage-700 hover:text-sage-900">TherapyDen</span>
              </a>
              <a 
                href="https://www.monarchtherapy.com/therapist/kevin-stachowiak" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center a11y-touch-target"
              >
                <div className="bg-white p-1 rounded-full mr-2">
                  <Image 
                    src="/images/logos/monarch-logo.svg" 
                    alt="Monarch logo" 
                    width={30} 
                    height={30}
                    className="rounded-full"
                  />
                </div>
                <span className="text-sage-700 hover:text-sage-900">Monarch</span>
              </a>
            </div>
          </div>
        </div>
        
        {/* Map */}
        <div className="mt-12 rounded-lg overflow-hidden shadow-md">
          <ClientSideGoogleMap 
            height="300px"
            center={{ lat: 42.927563, lng: -83.628977 }}
            zoom={15}
            apiKey={googleMapsApiKey}
            showInfoWindow={true}
            businessInfo={{
              name: "A Healthier You Counseling Center",
              address: "10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439",
              phone: "(866) 227-2708",
              hours: "Mon-Fri: 9:00 AM - 5:00 PM",
              website: "https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work"
            }}
          />
        </div>
        
        {/* Bottom section */}
        <div className="mt-12 pt-6 border-t border-sage-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sage-600 text-sm mb-4 md:mb-0">
            &copy; {currentYear} A Healthier You Counseling Center. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <Link href="/privacy-policy" className="text-sage-600 hover:text-sage-800 text-sm a11y-link">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-sage-600 hover:text-sage-800 text-sm a11y-link">
              Terms of Service
            </Link>
            <Link href="/accessibility" className="text-sage-600 hover:text-sage-800 text-sm a11y-link">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
