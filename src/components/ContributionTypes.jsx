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
    {
      icon: <Utensils size={28} className="text-orange-500" />,
      bg: "bg-orange-50",
      title: "Sponsor One-Day Food",
      desc: "Sponsor a nutritious meal for 20–50 children for an entire day at our distribution centre.",
      image:
        "https://t4.ftcdn.net/jpg/03/61/86/91/360_F_361869194_7JGmIOSj2iUNi0AYoVhVyhKvaN6PkOah.jpg",
    },
    {
      icon: <Shirt size={28} className="text-blue-500" />,
      bg: "bg-blue-50",
      title: "Donate Clothes",
      desc: "Clean, gently used or new clothing for children, men, and women. All sizes welcome.",
      image:
        "https://c1.wallpaperflare.com/preview/336/692/939/shirt-colour-clothing-fashion.jpg",
    },
    {
      icon: <BookOpen size={28} className="text-purple-500" />,
      bg: "bg-purple-50",
      title: "Donate Books",
      desc: "School textbooks, storybooks, notebooks, and stationery for children's education.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRy_CpJc8UCcl-Qzfo4cc4oPrUnjou31lZTGfSnbXmmQGhHtvp_y_kxlSm&s=10",
    },
    {
      icon: <ShoppingBag size={28} className="text-teal-500" />,
      bg: "bg-teal-50",
      title: "Donate Grocery Items",
      desc: "Rice, dal, oil, sugar, and everyday essentials for families in need.",
      image:
        "https://static.vecteezy.com/system/resources/thumbnails/071/457/762/small/shopping-basket-full-of-fresh-groceries-apples-bananas-oranges-and-bread-photo.jpg",
    },
    {
      icon: <IndianRupee size={28} className="text-emerald-500" />,
      bg: "bg-emerald-50",
      title: "Donate Money",
      desc: "Financial support helps us buy supplies, arrange transport, and run events smoothly.",
      image:
        "https://w0.peakpx.com/wallpaper/145/567/HD-wallpaper-money-moneyheist-indian-note.jpg",
    },
    {
      icon: <Gift size={28} className="text-pink-500" />,
      bg: "bg-pink-50",
      title: "Other Contribution",
      desc: "Toys, medicines, sanitary items, or anything else you feel could make a difference.",
      image:
        "https://static.vecteezy.com/system/resources/thumbnails/073/218/691/small/stacks-of-coins-arranged-on-wooden-blocks-spelling-donate-in-a-bright-studio-setting-symbolizing-financial-contribution-charity-and-the-importance-of-giving-back-to-the-community-with-a-positive-and-h-photo.jpg",
    },
  ];

  return (
    <section id="contribute" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
            Ways to Help
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">
            Choose How You&apos;d Like to Contribute
          </h2>

          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Every contribution, big or small, creates a meaningful impact in
            someone&apos;s life.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map(({ icon, bg, title, desc, image }) => (
            <div
              key={title}
              className="relative overflow-hidden rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group bg-cover bg-center"
              style={{
                backgroundImage: `url(${image})`,
              }}
            >
              <div className="absolute inset-0 bg-black/55 group-hover:bg-black/45 transition-all duration-300 z-0"></div>

              <div className="relative z-10 h-full p-6 flex flex-col justify-end">
                <div
                  className={`${bg} w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  {icon}
                </div>

                <h3 className="font-bold text-xl text-white mb-3">{title}</h3>

                <p className="text-sm text-gray-200 leading-relaxed mb-6">
                  {desc}
                </p>

                <button
                  onClick={onContribute}
                  className="w-fit inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
                >
                  Register
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ContributionTypes;