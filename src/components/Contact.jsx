import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Get in Touch</span>
          <h2 className="text-3xl font-extrabold text-slate-800 mt-2">Contact Us</h2>
          <p className="text-slate-500 mt-2">Questions? We'd love to hear from you.</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { icon: <Phone size={20} className="text-emerald-500" />, label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
            { icon: <MessageCircle size={20} className="text-green-500" />, label: "WhatsApp", value: "Chat on WhatsApp", href: "https://wa.me/919876543210", cta: true },
            { icon: <Mail size={20} className="text-blue-500" />, label: "Email", value: "help@communitycare.org", href: "mailto:help@communitycare.org" },
            { icon: <MapPin size={20} className="text-red-400" />, label: "Location", value: "Anand, Gujarat", href: "#" },
          ].map(({ icon, label, value, href, cta }) => (
            <a key={label} href={href}
              className={`flex items-start gap-4 p-5 rounded-2xl border transition-all hover:shadow-md ${cta ? "bg-green-50 border-green-200 hover:border-green-300" : "bg-slate-50 border-slate-100 hover:border-emerald-200"}`}>
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">{icon}</div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">{label}</p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">{value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;