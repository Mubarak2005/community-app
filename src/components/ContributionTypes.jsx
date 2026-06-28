import {
  Utensils,
  Shirt,
  BookOpen,
  ShoppingBag,
  IndianRupee,
  Gift,
  ChevronRight,
} from "lucide-react";

function ContributionTypes({ onContribute }) {
  const cards = [
    { icon: <Utensils size={28} className="text-orange-500" />, bg: "bg-orange-50", title: "Sponsor One-Day Food", desc: "Sponsor a nutritious meal for 20–50 children for an entire day at our distribution centre." },
    { icon: <Shirt size={28} className="text-blue-500" />, bg: "bg-blue-50", title: "Donate Clothes", desc: "Clean, gently used or new clothing for children, men, and women. All sizes welcome." },
    { icon: <BookOpen size={28} className="text-purple-500" />, bg: "bg-purple-50", title: "Donate Books", desc: "School textbooks, storybooks, notebooks, and stationery for children's education." },
    { icon: <ShoppingBag size={28} className="text-teal-500" />, bg: "bg-teal-50", title: "Donate Grocery Items", desc: "Rice, dal, oil, sugar, and everyday essentials for families in need." },
    { icon: <IndianRupee size={28} className="text-emerald-500" />, bg: "bg-emerald-50", title: "Donate Money", desc: "Financial support helps us buy supplies, arrange transport, and run events smoothly." },
    { icon: <Gift size={28} className="text-pink-500" />, bg: "bg-pink-50", title: "Other Contribution", desc: "Toys, medicines, sanitary items, or anything else you feel could make a difference." },
  ];
 
  return (
    <section id="contribute" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Ways to Help</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">Choose How You'd Like to Contribute</h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">Every contribution, big or small, creates a meaningful impact in someone's life.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map(({ icon, bg, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
              <div className={`${bg} w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                {icon}
              </div>
              <h3 className="font-bold text-slate-800 mb-2">{title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">{desc}</p>
              <button onClick={onContribute} className="text-emerald-600 text-sm font-semibold hover:text-emerald-700 flex items-center gap-1">
                Register <ChevronRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ContributionTypes;