"use client";
import { useState } from "react";
export default function RestaurantPlanPage() {
  const [name, setName] = useState(""); const [concept, setConcept] = useState(""); const [type, setType] = useState("Casual Dining");
  const [cuisine, setCuisine] = useState("Italian"); const [budget, setBudget] = useState("$250K - $500K");
  const [loading, setLoading] = useState(false); const [result, setResult] = useState(""); const [error, setError] = useState("");
  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); if (!name.trim()) return; setLoading(true); setError(""); setResult("");
    try { const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, concept, type, cuisine, budget }) }); const data = await res.json(); if (!res.ok) throw new Error(data.error || "Generation failed"); setResult(data.result); } catch (err: any) { setError(err.message); } finally { setLoading(false); } };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/20 rounded-full px-4 py-1.5 mb-6"><span className="text-pink-400 text-sm font-medium">🏪 AI-Powered</span></div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-300 via-rose-400 to-pink-300 bg-clip-text text-transparent">Restaurant Business Plan & Concept Pitch Generator</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Generate comprehensive restaurant business plans, concept pitches, and investor-ready proposals.</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><label className="block text-sm font-medium text-gray-300 mb-2">Restaurant Name *</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Osteria del Mare" required className="w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 transition" /></div>
            <div><label className="block text-sm font-medium text-gray-300 mb-2">Restaurant Type</label><select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 transition">{["Casual Dining","Fine Dining","Fast Casual","Bistro","Café","Food Truck","Pop-up","Cloud Kitchen","Club/Lounge","Other"].map(t => <option key={t} value={t}>{t}</option>)}</select></div>
            <div><label className="block text-sm font-medium text-gray-300 mb-2">Cuisine Focus</label><select value={cuisine} onChange={(e) => setCuisine(e.target.value)} className="w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 transition">{["Italian","French","Japanese","Mexican","American","Spanish","Thai","Indian","Mediterranean","Chinese","Korean","Greek","Middle Eastern","Farm-to-Table","Fusion","Other"].map(c => <option key={c} value={c}>{c}</option>)}</select></div>
            <div><label className="block text-sm font-medium text-gray-300 mb-2">Startup Budget</label><select value={budget} onChange={(e) => setBudget(e.target.value)} className="w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 transition">{["Under $100K","$100K - $250K","$250K - $500K","$500K - $1M","$1M - $2M","$2M+","Not yet determined"].map(b => <option key={b} value={b}>{b}</option>)}</select></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-300 mb-2">Concept Description / Vision</label><textarea value={concept} onChange={(e) => setConcept(e.target.value)} rows={4} placeholder="Describe your restaurant concept, target market, unique selling proposition, and vision..." className="w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 transition resize-none" /></div>
          <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-pink-600 to-rose-700 hover:from-pink-500 hover:to-rose-600 disabled:from-gray-600 disabled:to-gray-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 shadow-lg shadow-pink-900/30 disabled:shadow-none text-lg">{loading ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Generating Business Plan...</span> : "🏪 Generate Restaurant Business Plan"}</button>
        </form>
        {error && <div className="bg-red-900/30 border border-red-700/50 rounded-xl p-4 mb-8 text-red-300"><strong>Error:</strong> {error}</div>}
        {result && (<div className="bg-gray-800/60 border border-pink-500/20 rounded-2xl p-8"><div className="flex items-center justify-between mb-6"><h2 className="text-xl font-semibold text-pink-400">Business Plan & Concept Pitch</h2><button onClick={() => navigator.clipboard.writeText(result)} className="text-sm text-gray-400 hover:text-white bg-gray-700/50 hover:bg-gray-700 px-3 py-1.5 rounded-lg transition">📋 Copy</button></div><div>{result.split("\n").map((line, i) => <p key={i} className="text-gray-300 leading-relaxed whitespace-pre-wrap mb-3">{line}</p>)}</div></div>)}
        <div className="text-center mt-12 text-gray-600 text-sm">Powered by DeepSeek AI · For restaurateurs & entrepreneurs</div>
      </div>
    </div>
  );
}
