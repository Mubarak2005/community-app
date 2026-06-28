import { Utensils, Shirt, BookOpen, Handshake, Check } from "lucide-react";

function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-emerald-100 w-full md:h-full flex justify-center items-center rounded-3xl p-8 border border-emerald-100">
            <div className="grid grid-cols-2 gap-4 h-full w-full">
              {[
                { icon: <Utensils size={22} className="text-orange-500" />, label: "Food Distribution", bg: "bg-orange-100" },
                { icon: <Shirt size={22} className="text-blue-500" />, label: "Clothes Donation", bg: "bg-blue-100" },
                { icon: <BookOpen size={22} className="text-purple-500" />, label: "Education Support", bg: "bg-purple-100" },
                { icon: <Handshake size={22} className="text-emerald-500" />, label: "Volunteer Drive", bg: "bg-lime-100" },
              ].map(({ icon, label, bg }) => (
                <div key={label} className={`${bg} rounded-2xl p-4 flex justify-center items-center flex-col md:h-full md:w-full text-center`}>
                  <div className="flex justify-center mb-2">{icon}</div>
                  <p className="text-xs font-semibold text-slate-700">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Who We Are</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2 mb-5">A Community-Driven<br />Social Service Group</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              We are a volunteer-led community group dedicated to uplifting underprivileged children and families 
              through consistent social service. Our grassroots network spans food distribution events, seasonal 
              clothes drives, educational material donations, and hands-on volunteer programmes.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              Anyone can contribute — whether you have an hour to spare or resources to share. 
              Simply register your contribution online and our team coordinates the rest, ensuring 
              your support reaches those who need it most.
            </p>
            <div className="flex gap-3 flex-wrap">
              {["Transparent", "Community-led"].map(t => (
                <span key={t} className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-sm font-medium px-3 py-1 rounded-full">
                  <Check size={12} /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

