import { Heart } from "lucide-react";

function Footer({ setPage }) {
  const scroll = (id) => { setPage("home"); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 100); };
  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-3 gap-10 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                <Heart size={16} className="text-white" />
              </div>
              <p className="font-bold">Community Contribution Network</p>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">Empowering communities through shared humanity — one contribution at a time.</p>
          </div>
          <div>
            <p className="font-semibold mb-3 text-slate-300">Quick Links</p>
            <div className="space-y-2">
              {[["home", "Home"], ["about", "About"], ["contribute", "Contribute"], ["volunteer", "Volunteer"], ["gallery", "Gallery"], ["contact", "Contact"]].map(([id, label]) => (
                <button key={id} onClick={() => scroll(id)} className="block text-sm text-slate-400 hover:text-emerald-400 transition-colors">{label}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-semibold mb-3 text-slate-300">Contact</p>
            <div className="space-y-2 text-sm text-slate-400">
              <p>📞 +91 98765 43210</p>
              <p>✉️ help@communitycare.org</p>
              <p>📍 Anand, Gujarat</p>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-6 text-center text-sm text-slate-500">
          © 2025 Community Contribution & Volunteer Management System. Made with ❤️ for a better world.
        </div>
      </div>
    </footer>
  );
}

export default Footer;