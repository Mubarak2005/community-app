import { Heart, ChevronRight, Users } from "lucide-react";

function Hero({ onContribute, onVolunteer }) {
  return (
    <section id="home" className="min-h-screen w-full flex justify-between items-center pt-20 bg-[url('/public/hands.png')] md:bg-cover bg-no-repeat bg-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-12 2xl:gap-20 items-center">
        <div>
          <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full mb-6">
            <Heart size={12} /> Making a Difference Together
          </span>
          <h1 className="text-5xl leading-none sm:text-5xl lg:text-6xl font-extrabold text-black md:leading-tight mb-5">
            Small Contributions<br />
            <span className="text-emerald-500">Create</span> Big Smiles
          </h1>
          <p className="text-black text-base leading-relaxed mb-8 max-w-lg">
            Support children and needy families through food sponsorship, clothes donation, educational materials, 
            and volunteer service — all registered in minutes from your phone.
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={onContribute}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors shadow-lg shadow-emerald-200">
              Contribute Now <ChevronRight size={16} />
            </button>
            <button onClick={onVolunteer}
              className="bg-white border-2 border-emerald-200 hover:border-emerald-400 text-emerald-700 font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors">
              Become a Volunteer <Users size={16} />
            </button>
          </div>
          <div className="flex gap-8 mt-10">
            {[["500+", "Children Helped"], ["200+", "Volunteers"], ["50+", "Events Done"]].map(([n, l]) => (
              <div key={l}>
                <p className="text-2xl font-bold text-slate-800">{n}</p>
                <p className="text-xs text-slate-500">{l}</p>
              </div>
            ))}
          </div>
        </div>
 
        {/* Illustration */}
        {/* <div className="relative flex justify-between items-center">
          <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-3xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center relative overflow-hidden shadow-2xl shadow-emerald-100">
            <div className="text-center">
              <div className="text-8xl mb-3">🤲</div>
              <p className="text-emerald-700 font-semibold">Giving with Heart</p>
              <p className="text-emerald-500 text-sm">Every act counts</p>
            </div>
            <div className="absolute top-4 right-4 bg-white rounded-2xl p-3 shadow-md">
              <div className="text-2xl">🍱</div>
            </div>
            <div className="absolute bottom-4 left-4 bg-white rounded-2xl p-3 shadow-md">
              <div className="text-2xl">📚</div>
            </div>
            <div className="absolute bottom-4 right-4 bg-white rounded-2xl p-3 shadow-md">
              <div className="text-2xl">👕</div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
export default Hero;