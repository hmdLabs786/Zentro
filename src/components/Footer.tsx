import { Rocket, Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-6 text-[13px] text-slate-500 font-medium">
            <span className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-primary" />
              <span>approzoworld@gmail.com</span>
            </span>
            <span className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-primary" />
              <span>+92 321 3998984</span>
            </span>
            <span className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Karachi, Pakistan</span>
            </span>
          </div>
          
          <div className="text-[13px] text-slate-400">
            © {new Date().getFullYear()} Zentro Digital Agency. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
