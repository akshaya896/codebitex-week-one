"use client";

import { useState } from "react";
const Button = ({ children, onClick, className = "" }: any) => (
  <button
    onClick={onClick}
    className={`rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 ${className}`}
  >
    {children}
  </button>
);"./components/Button";
import badge from "./components/Badge";
import Modal from "./components/Modal";
import card from "./components/Card";
const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
    {children}
  </span>
);
const Card = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
    {children}
  </div>
);
const features = [
  {
    icon: "✨",
    title: "Smart Analytics",
    description: "Understand your business with clear insights and real-time analytics.",
    tag: "Popular",
  },

  {
    icon: "⚡",
    title: "Fast Workflow",
    description: "Automate everyday tasks and save valuable time for your team.",
    tag: "New",
  },
  {
    icon: "💎",
    title: "Team Collaboration",
    description: "Bring your team together and manage projects in one place.",
    tag: "Essential",
  },
];

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#" className="text-2xl font-extrabold tracking-tight text-purple-700">
            Codebitex.
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
            <a href="#" className="hover:text-purple-700">Home</a>
            <a href="#features" className="hover:text-purple-700">Features</a>
            <a href="#about" className="hover:text-purple-700">About</a>
          </div>

          <Button onClick={() => setModalOpen(true)}>
            Get Started →
          </Button>

          <button
            className="ml-3 text-2xl md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-4 border-t p-5 md:hidden">
            <a href="#">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

          <div>
            <span className="inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">✦ Your smarter workspace</span>

            <h1 className="mt-7 text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Work smarter.
              <span className="block text-purple-600">
                Achieve more.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-gray-600">
              Simplify your workflow, organize your ideas and bring your best
              work to life with Codebitex.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button onClick={() => setModalOpen(true)}>
                Get Started →
              </Button>

              <a
                href="#features"
                className="rounded-xl border border-gray-200 px-6 py-3 font-semibold transition hover:bg-gray-50"
              >
                Explore Features
              </a>
            </div>

            <p className="mt-5 text-sm text-gray-500">
              Simple tools. Smarter work. Better results.
            </p>
          </div>

          {/* Dashboard Preview */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-purple-100/60">

<Badge>Live Preview</Badge>  
            <div className="flex items-center justify-between border-b border-gray-100 pb-5">
              <div>
                <p className="text-sm text-gray-500">Your workspace</p>
                <h2 className="text-xl font-bold">Overview</h2>
              </div>
              
  
              );
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-purple-50 p-5">
                <p className="text-sm text-gray-500">Projects</p>
                <h3 className="mt-1 text-3xl font-bold text-purple-700">24</h3>
                <p className="mt-2 text-xs text-green-600">↑ 12% this month</p>
              </div>

              <div className="rounded-2xl bg-indigo-50 p-5">
                <p className="text-sm text-gray-500">Tasks done</p>
                <h3 className="mt-1 text-3xl font-bold text-purple-700">86%</h3>
                <p className="mt-2 text-xs text-green-600">Great progress!</p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-gray-100 p-5">
              <div className="flex justify-between">
                <h3 className="font-bold">Weekly progress</h3>
                <span className="text-sm text-purple-600">This week</span>
              </div>

              <div className="mt-6 flex h-32 items-end justify-between gap-2">
                {[
                  { day: "Mon", height: "55%" },
                  { day: "Tue", height: "70%" },
                  { day: "Wed", height: "60%" },
                  { day: "Thu", height: "85%" },
                  { day: "Fri", height: "65%" },
                  { day: "Sat", height: "92%" },
                  { day: "Sun", height: "78%" },
                ].map((item) => (
                  <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <div
                      className="w-full rounded-t-lg bg-purple-500"
                      style={{ height: item.height }}
                    />
                    <span className="text-xs text-gray-500">{item.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold text-purple-600">OUR FEATURES</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Everything you need to work smarter
            </h2>
            <p className="mt-4 text-gray-600">
              Powerful tools designed to make your everyday workflow easier.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index}>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{feature.icon}</span>
                    <Badge>{feature.tag}</Badge>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-7 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold">
            Work better with Codebitex.
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            Simple tools. Smarter work. Better results.
          </p>
          <div className="mt-7">
            <Button onClick={() => setModalOpen(true)}>
              Get Started →
            </Button>
          </div>
        </div>
      </section>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">
          <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Get Started</h2>
              <button
                onClick={() => setModalOpen(false)}
                className="text-2xl text-gray-500 hover:text-black"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <p className="mt-4 text-gray-600">
              Welcome to Codebitex! Start organizing your work and achieving more.
            </p>

            <Button onClick={() => setModalOpen(false)}>
              Let's Go →
            </Button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-7 text-center text-sm text-gray-500">
        © 2026 Codebitex. All rights reserved.
      </footer>
    </main>
  );
}
