"use client";

import { useState } from "react";

type Section =
  | "Home"
  | "Explore"
  | "Projects"
  | "Profile"
  | "Money Manager";

export default function HomePage() {
  const [section, setSection] = useState<Section>("Home");
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  return (
    <main className="min-h-screen bg-[#101014] text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col md:flex-row">
<aside className="border-b border-white/10 p-5 md:w-60 md:border-b-0 md:border-r">
  <div className="mb-8">
    <h1 className="text-xl font-bold tracking-tight">NOVA</h1>
    <p className="text-xs text-gray-500">
      Global Intelligence Platform
  </div>

  <nav className="flex gap-2 overflow-x-auto md:flex-col">
    {(["Home", "Explore", "Projects", "Profile"] as Section[]).map(
      (item) => (
        <button
          key={item}
          onClick={() => setSection(item)}
          className={`rounded-xl px-4 py-3 text-left text-sm ${
            section === item
              ? "bg-violet-500/20 text-violet-300"
              : "text-gray-400 hover:bg-white/5"
          }`}
        >
          {item}
        </button>
      )
    )}
  </nav>
</aside>
<section className="min-w-0 flex-1 p-5 md:p-9">
  {section === "Home" && (
    <div>
      <p className="text-sm text-gray-500">
        Your workspace
      </p>

      <h2 className="mt-2 text-2xl font-semibold">
        Think bigger. Find answers.
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        One platform. Multiple specialist capabilities.
      </p>
<div className="mt-8 rounded-3xl border border-white/10 bg-[#19191f] p-5 md:p-8">
  <p className="text-sm text-violet-300">
    CENTRAL INTELLIGENCE
  </p>

  <h3 className="mt-2 text-xl font-semibold">
    What do you need to solve?
  </h3>

  <p className="mt-2 text-sm text-gray-400">
    Research, investigate, verify or solve a problem.
  </p>

  <textarea
    value={prompt}
    onChange={(event) => setPrompt(event.target.value)}
    placeholder="Describe your question or problem..."
    className="mt-6 min-h-32 w-full rounded-2xl border border-white/10 bg-[#101014] p-4 text-sm outline-none focus:border-violet-400"
  />

  <button
    onClick={() =>
      setResponse(
        prompt.trim()
          ? "Prototype mode: Your request is received. Live AI services will be connected later."
          : "Please enter a request first."
      )
    }
    className="mt-4 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold"
  >
    Submit request
  </button>

  {response && (
    <div className="mt-5 rounded-xl border border-violet-400/20 p-4 text-sm text-gray-300">
      {response}
    </div><div className="mt-10">  
  <h3 className="mb-4 text-lg font-semibold">  
    Your intelligence workspace  
  </h3>    <div className="grid gap-3 sm:grid-cols-2">  
    {[  
      ["Research", "Investigate complex questions."],  
      ["Verification", "Examine claims and products."],  
      ["Protection", "Understand risks and stay informed."],  
      ["Life & Wellbeing", "Manage everyday activities."],  
    ].map(([title, description]) => (  
      <button  
        key={title}  
        onClick={() => setSection("Explore")}  
        className="rounded-2xl border border-white/10 bg-[#19191f] p-5 text-left hover:border-violet-400/40"  
      >  
        <h4 className="font-medium">{title}</h4>  
        <p className="mt-2 text-sm text-gray-500">  
          {description}  
        </p>  
      </button>  
    ))}  
  </div>  
</div>
  )}
</div> 
    </div>
  )}
{section === "Explore" && (
  <div>
    <h2 className="text-2xl font-semibold">
      Explore capabilities
    </h2>

    <p className="mt-2 text-sm text-gray-400">
      Specialist tools for real-world problems.
    </p>

    <div className="mt-7 grid gap-3 sm:grid-cols-2">
      {[
        ["Research & Intelligence", "Research, evidence and analysis."],
        ["Product Verification", "Real vs fake product analysis."],
        ["Protection & Safety", "Scam awareness and digital safety."],
        ["Learning & Growth", "Skills and personal development."],
        ["Life & Wellbeing", "Everyday life and organization."],
        ["Money Manager", "Expenses, budgets and savings."],
        ["Everyday Utilities", "Translation and practical tools."],
        ["Accessibility", "Tools for different access needs."],
      ].map(([title, description]) => (
        <button
          key={title}
          onClick={() =>
            title === "Money Manager" && setSection("Money Manager")
          }
          className="rounded-2xl border border-white/10 bg-[#19191f] p-5 text-left"
        >
          <h3 className="font-medium">{title}</h3>
          <p className="mt-2 text-sm text-gray-500">
            {description}
          </p>
        </button>
      ))}
    </div>
  </div>
)}
{section === "Projects" && (
  <div>
    <h2 className="text-2xl font-semibold">
      Your Projects
    </h2>

    <p className="mt-2 text-sm text-gray-400">
      Organize your research, investigations and ongoing work.
    </p>

    <div className="mt-7 rounded-2xl border border-dashed border-white/20 p-8">
      <h3 className="font-semibold">
        Your workspace is ready
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        Your projects will appear here.
        Saving, folders and cloud synchronization
        will be connected in a later stage.
      </p>
    </div>
  </div>
)}
{section === "Money Manager" && (
  <div>
    <h2 className="text-2xl font-semibold">
      Money Manager
    </h2>

    <p className="mt-2 text-sm text-gray-400">
      Track your money. Stay in control.
    </p>

    <div className="mt-7 rounded-2xl border border-white/10 bg-[#19191f] p-6">
      <p className="text-sm text-gray-400">
        Total recorded expenses
      </p>

      <h3 className="mt-2 text-3xl font-semibold">
        0.00
      </h3>

      <p className="mt-2 text-xs text-gray-500">
        Expense tracking demo. No money is collected or transferred.
      </p>
    </div>

    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {[
        ["Expense Tracker", "Record and categorize spending."],
        ["Savings Goals", "Set and monitor savings targets."],
        ["Budget Planner", "Create personal spending budgets."],
        ["Bill Reminders", "Keep track of upcoming bills."],
        ["Spending Intelligence", "Understand spending patterns."],
        ["Financial Reports", "Review monthly financial activity."],
      ].map(([title, description]) => (
        <div
          key={title}
          className="rounded-2xl border border-white/10 bg-[#19191f] p-5"
        >
          <h3 className="font-medium">{title}</h3>
          <p className="mt-2 text-sm text-gray-500">
            {description}
          </p>
        </div>
      ))}
    </div>
  </div>
)}
{section === "Profile" && (
  <div>
    <h2 className="text-2xl font-semibold">
      Profile & Settings
    </h2>

    <p className="mt-2 text-sm text-gray-400">
      Your account. Your experience. Your control.
    </p>

    <div className="mt-7 grid gap-3 sm:grid-cols-2">
      {[
        ["Account & Security", "Account details and sign-in protection."],
        ["User Customization", "Themes, colours, fonts and workspace layout."],
        ["Accessibility", "Contrast, text scaling and assistive technology."],
        ["Privacy & Consent", "Manage data and permissions."],
        ["Connected Apps & Services", "Manage authorized external services."],
        ["AI Models", "Model capabilities and usage."],
        ["Usage & Activity", "Review your platform activity."],
        ["Payments & Pro", "Manage future subscription options."],
        ["About & Support", "Help, policies and platform information."],
      ].map(([title, description]) => (
        <div
          key={title}
          className="rounded-2xl border border-white/10 bg-[#19191f] p-5"
        >
          <h3 className="font-medium">{title}</h3>
          <p className="mt-2 text-sm text-gray-500">
            {description}
          </p>
          <p className="mt-3 text-xs text-violet-300">
            Configuration coming later
          </p>
        </div>
      ))}
    </div>
  </div>
)}
<footer className="mt-14 border-t border-white/10 pt-5 text-xs text-gray-600">
  Global Intelligence Platform · Prototype
</footer>
</section>
      </div>
</main>
  );
}
