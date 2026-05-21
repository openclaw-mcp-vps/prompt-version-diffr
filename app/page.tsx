export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium tracking-wide uppercase">
          AI Prompt Management
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Visual Diff for{" "}
          <span className="text-[#58a6ff]">AI Prompt Versions</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-8">
          Compare prompt versions side-by-side, track performance metrics, and instantly see what changed — so you ship better prompts faster.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Get Started — $12/mo
        </a>
        {/* Mock diff preview */}
        <div className="mt-14 rounded-xl border border-[#30363d] bg-[#161b22] overflow-hidden text-left">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[#30363d] bg-[#0d1117]">
            <span className="w-3 h-3 rounded-full bg-[#f85149]"></span>
            <span className="w-3 h-3 rounded-full bg-[#e3b341]"></span>
            <span className="w-3 h-3 rounded-full bg-[#3fb950]"></span>
            <span className="ml-3 text-xs text-[#8b949e] font-mono">prompt-diff — v2 vs v3</span>
          </div>
          <div className="grid grid-cols-2 divide-x divide-[#30363d] font-mono text-xs">
            <div className="p-4">
              <p className="text-[#8b949e] mb-2 text-[11px] uppercase tracking-wide">v2 — old</p>
              <p className="text-[#c9d1d9]">You are a helpful assistant.</p>
              <p className="bg-[#3d1f1f] text-[#f85149] mt-1 px-1 rounded">- Answer briefly.</p>
              <p className="text-[#c9d1d9] mt-1">Use plain language.</p>
            </div>
            <div className="p-4">
              <p className="text-[#8b949e] mb-2 text-[11px] uppercase tracking-wide">v3 — new</p>
              <p className="text-[#c9d1d9]">You are a helpful assistant.</p>
              <p className="bg-[#1a3a1f] text-[#3fb950] mt-1 px-1 rounded">+ Answer concisely and clearly.</p>
              <p className="text-[#c9d1d9] mt-1">Use plain language.</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 px-4 py-3 border-t border-[#30363d] bg-[#0d1117] text-center">
            <div><p className="text-[#3fb950] font-semibold text-sm">+4.2%</p><p className="text-[10px] text-[#8b949e]">Accuracy</p></div>
            <div><p className="text-[#58a6ff] font-semibold text-sm">-18ms</p><p className="text-[10px] text-[#8b949e]">Latency</p></div>
            <div><p className="text-[#e3b341] font-semibold text-sm">-$0.003</p><p className="text-[10px] text-[#8b949e]">Cost/call</p></div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-8">Simple Pricing</h2>
        <div className="rounded-xl border border-[#58a6ff] bg-[#161b22] p-8">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {["Unlimited prompt versions","Side-by-side visual diff","Performance metric tracking","Team collaboration","API access","Priority support"].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-5">
            <p className="font-semibold text-white mb-2">What models and APIs does it support?</p>
            <p className="text-[#8b949e] text-sm">Prompt Version Diffr works with any text-based prompt — OpenAI, Anthropic, Mistral, Gemini, or custom models. It's model-agnostic.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5">
            <p className="font-semibold text-white mb-2">How are performance metrics tracked?</p>
            <p className="text-[#8b949e] text-sm">You log evaluation results via our API or dashboard. We compute accuracy, latency, and cost deltas between versions automatically.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5">
            <p className="font-semibold text-white mb-2">Can I cancel anytime?</p>
            <p className="text-[#8b949e] text-sm">Yes. Cancel anytime from your billing dashboard. You keep access until the end of your billing period with no hidden fees.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-6 text-center text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Prompt Version Diffr. All rights reserved.
      </footer>
    </main>
  )
}
