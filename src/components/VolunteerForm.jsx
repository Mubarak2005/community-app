import { useState } from "react";
import { Users } from "lucide-react";

function VolunteerForm({ onSubmit }) {
  const init = { name: "", mobile: "", email: "", age: "", city: "", days: [], interest: "", why: "" };
  const [form, setForm] = useState(init);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
 
  const dayOptions = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const required = ["name", "mobile", "email", "age", "city", "interest"];
 
  const validate = () => {
    const e = {};
    required.forEach(f => { if (!form[f]) e[f] = "Required"; });
    if (form.mobile && !/^\d{10}$/.test(form.mobile)) e.mobile = "Enter a valid 10-digit number";
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    setErrors(e); return !Object.keys(e).length;
  };
 
  const handle = e => { const { name, value } = e.target; setForm(f => ({ ...f, [name]: value })); setErrors(er => ({ ...er, [name]: "" })); };
  const toggleDay = d => setForm(f => ({ ...f, days: f.days.includes(d) ? f.days.filter(x => x !== d) : [...f.days, d] }));
 
  const submit = e => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, id: Date.now() });
    setSuccess(true);
    setForm(init);
  };
 
  if (success) return (
    <div id="volunteer" className="py-20 bg-slate-50">
      <div className="max-w-xl mx-auto px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-5">
          <Users size={40} className="text-teal-500" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-3">Welcome to the Team!</h3>
        <p className="text-slate-600 leading-relaxed mb-6">Thank you for joining as a volunteer. Our team will contact you soon.</p>
        <button onClick={() => setSuccess(false)} className="bg-teal-500 text-white font-semibold px-6 py-2 rounded-xl hover:bg-teal-600 transition-colors">
          Register Another
        </button>
      </div>
    </div>
  );
 
  const F = ({ label, name, type = "text", placeholder, req }) => (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-1">{label}{req && <span className="text-red-400 ml-1">*</span>}</label>
      <input type={type} name={name} value={form[name]} onChange={handle} placeholder={placeholder}
        className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 ${errors[name] ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"}`} />
      {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
    </div>
  );
 
  return (
    <section id="volunteer" className="py-20 bg-slate-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Join the Movement</span>
          <h2 className="text-3xl font-extrabold text-slate-800 mt-2">Become a Volunteer</h2>
          <p className="text-slate-500 mt-2">Give your time and skills to make a real difference on the ground.</p>
        </div>
        <form onSubmit={submit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <F label="Full Name" name="name" placeholder="Your full name" req />
            <F label="Mobile Number" name="mobile" placeholder="10-digit number" req />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <F label="Email Address" name="email" type="email" placeholder="you@email.com" req />
            <F label="Age" name="age" type="number" placeholder="e.g. 24" req />
          </div>
          <F label="City / Area" name="city" placeholder="Your city or locality" req />
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Available Days</label>
            <div className="flex flex-wrap gap-2">
              {dayOptions.map(d => (
                <button type="button" key={d} onClick={() => toggleDay(d)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${form.days.includes(d) ? "bg-teal-500 text-white border-teal-500" : "border-slate-200 text-slate-600 hover:border-teal-300"}`}>
                  {d.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Interested Work<span className="text-red-400 ml-1">*</span></label>
            <select name="interest" value={form.interest} onChange={handle}
              className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 bg-white ${errors.interest ? "border-red-300 bg-red-50" : "border-slate-200"}`}>
              <option value="">Select your interest</option>
              {["Food Distribution", "Clothes Distribution", "Teaching Children", "Event Support", "Social Media/Photography", "Data Entry", "Other"].map(o => <option key={o}>{o}</option>)}
            </select>
            {errors.interest && <p className="text-xs text-red-500 mt-1">{errors.interest}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Why do you want to volunteer?</label>
            <textarea name="why" value={form.why} onChange={handle} rows={3} placeholder="Share your motivation..."
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-300 resize-none" />
          </div>
          <button type="submit"
            className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-teal-100">
            Register as Volunteer
          </button>
        </form>
      </div>
    </section>
  );
}

export default VolunteerForm;