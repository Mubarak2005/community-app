import { useState } from "react";
import { Heart, Menu, X, LayoutDashboard } from "lucide-react";

function Navbar({ setPage, page }) {
  const [open, setOpen] = useState(false);
  const links = ["Home", "About", "Contribute", "Volunteer", "Gallery", "Contact"];
 
  const scroll = (id) => {
    setOpen(false);
    if (page !== "home") { setPage("home"); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 100); }
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
 
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scroll("home")}>
          {/* <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
            <Heart size={18} className="text-white" />
          </div> */}
          <div>
            <p className="font-bold text-slate-800 text-lg leading-tight">Udgam</p>
            <p className="text-base text-emerald-600 font-medium leading-tight"> Helping Hands</p>
          </div>
        </div>
 
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <button key={l} onClick={() => scroll(l.toLowerCase())}
              className="text-sm text-slate-600 hover:text-emerald-600 font-medium transition-colors">
              {l}
            </button>
          ))}
          <button onClick={() => scroll("contribute")}
            className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
            Contribute Now
          </button>
          <button onClick={() => setPage("admin")}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 transition-colors">
            <LayoutDashboard size={14} /> Admin
          </button>
        </div>
 
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={22} className="text-slate-700" /> : <Menu size={22} className="text-slate-700" />}
        </button>
      </div>
 
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 flex flex-col gap-3">
          {links.map(l => (
            <button key={l} onClick={() => scroll(l.toLowerCase())}
              className="text-left text-sm text-slate-700 font-medium py-1">
              {l}
            </button>
          ))}
          <button onClick={() => { scroll("contribute"); setOpen(false); }}
            className="bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-lg mt-1">
            Contribute Now
          </button>
          <button onClick={() => { setPage("admin"); setOpen(false); }}
            className="flex items-center gap-1 text-xs text-slate-400">
            <LayoutDashboard size={14} /> Admin Dashboard
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;