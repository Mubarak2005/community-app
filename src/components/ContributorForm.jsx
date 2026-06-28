import { useState } from "react";
import { Upload, CheckCircle } from "lucide-react";

function ContributorForm({ onSubmit }) {
  const init = { name: "", mobile: "", email: "", address: "", type: "", date: "", count: "", pickup: "", details: "", proof: null };
  const [form, setForm] = useState(init);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
 
  const required = ["name", "mobile", "email", "type", "date"];
  const validate = () => {
    const e = {};
    required.forEach(f => { if (!form[f]) e[f] = "This field is required"; });
    if (form.mobile && !/^\d{10}$/.test(form.mobile)) e.mobile = "Enter a valid 10-digit number";
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    setErrors(e);
    return !Object.keys(e).length;
  };
 
  const handle = e => { const { name, value, files } = e.target; setForm(f => ({ ...f, [name]: files ? files[0] : value })); setErrors(er => ({ ...er, [name]: "" })); };
 
  const submit = e => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, id: Date.now(), status: "Pending" });
    setSuccess(true);
    setForm(init);
  };
 
  if (success) return (
    <div id="contributor-form" className="py-20 bg-white">
      <div className="max-w-xl mx-auto px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={40} className="text-emerald-500" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-3">Registration Successful!</h3>
        <p className="text-slate-600 leading-relaxed mb-6">Thank you for registering your contribution. Our team will contact you soon.</p>
        <button onClick={() => setSuccess(false)} className="bg-emerald-500 text-white font-semibold px-6 py-2 rounded-xl hover:bg-emerald-600 transition-colors">
          Register Another
        </button>
      </div>
    </div>
  );
 
  const F = ({ label, name, type = "text", placeholder, req }) => (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-1">{label}{req && <span className="text-red-400 ml-1">*</span>}</label>
      <input type={type} name={name} value={form[name]} onChange={handle} placeholder={placeholder}
        className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 ${errors[name] ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"}`} />
      {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
    </div>
  );
 
  return (
    <section id="contributor-form" className="py-20 bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Get Involved</span>
          <h2 className="text-3xl font-extrabold text-slate-800 mt-2">Register Your Contribution</h2>
          <p className="text-slate-500 mt-2">Fill in the form and our team will get in touch to coordinate.</p>
        </div>
        <form onSubmit={submit} className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-100 space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <F label="Full Name" name="name" placeholder="Your full name" req />
            <F label="Mobile Number" name="mobile" placeholder="10-digit number" req />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <F label="Email Address" name="email" type="email" placeholder="you@email.com" req />
            <F label="Address / Area" name="address" placeholder="Your locality" />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Type of Contribution<span className="text-red-400 ml-1">*</span></label>
              <select name="type" value={form.type} onChange={handle}
                className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 ${errors.type ? "border-red-300 bg-red-50" : "border-slate-200 bg-white"}`}>
                <option value="">Select type</option>
                {["One-Day Food", "Clothes", "Books", "Grocery Items", "Money", "Other"].map(o => <option key={o}>{o}</option>)}
              </select>
              {errors.type && <p className="text-xs text-red-500 mt-1">{errors.type}</p>}
            </div>
            <F label="Preferred Date" name="date" type="date" req />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <F label="No. of Children/People to Support" name="count" type="number" placeholder="e.g. 20" />
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Pickup Required?</label>
              <select name="pickup" value={form.pickup} onChange={handle}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-300">
                <option value="">Select</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Contribution Details</label>
            <textarea name="details" value={form.details} onChange={handle} rows={3} placeholder="Any additional info or special requests..."
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-300 resize-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Upload Proof / Image <span className="text-slate-400 font-normal">(optional)</span></label>
            <label className="flex items-center gap-3 cursor-pointer border-2 border-dashed border-slate-200 rounded-xl px-4 py-4 hover:border-emerald-300 transition-colors">
              <Upload size={18} className="text-slate-400" />
              <span className="text-sm text-slate-500">{form.proof ? form.proof.name : "Click to upload image or document"}</span>
              <input type="file" name="proof" onChange={handle} className="hidden" accept="image/*,.pdf" />
            </label>
          </div>
          <button type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-emerald-100">
            Submit Contribution Registration
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContributorForm;