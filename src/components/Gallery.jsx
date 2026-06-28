import { Image as ImageIcon } from "lucide-react";
import { GALLERY_ITEMS } from "../data/dummyData";

function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Gallery</span>
          <h2 className="text-3xl font-extrabold text-slate-800 mt-2">Moments of Impact</h2>
          <p className="text-slate-500 mt-2">A glimpse of our community's love in action.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_ITEMS.map(({ label, emoji, color, border }) => (
            <div key={label} className={`${color} ${border} border rounded-2xl overflow-hidden aspect-video flex flex-col items-center justify-center gap-3 hover:shadow-md transition-shadow cursor-pointer`}>
              <div className="text-5xl">{emoji}</div>
              <p className="font-semibold text-slate-700 text-sm">{label}</p>
              <span className="text-xs text-slate-400 flex items-center gap-1"><ImageIcon size={12} /> Photo coming soon</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;