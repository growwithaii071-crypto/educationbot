import React from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  MessageSquare,
  ArrowRight,
  BrainCircuit,
  Globe,
  Clock,
} from "lucide-react";

interface HeroProps {
  onOpenChat: () => void;
}

export default function Hero({ onOpenChat }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Decorative ambient background blur lights */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="absolute right-1/4 top-40 h-72 w-72 rounded-full bg-purple-200/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 border border-indigo-100"
        >
          <Sparkles className="h-4 w-4" />
          <span>AI Powered Learning</span>
        </motion.div>

        {/* Core Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl"
        >
          Master Any Subject with{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent">
            Personalized AI
          </span>{" "}
          Guidance
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed"
        >
          EduShape helps you shape your career. Step into a distraction-free
          learning ecosystem where EduShape pairs you with an expert AI Tutor
          to clear doubts, run interactive practices, and break down complex
          topics 24/7.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onOpenChat}
            className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-white font-semibold shadow-md hover:bg-indigo-700 transition-all"
          >
            <MessageSquare className="h-5 w-5" />
            <span>Chat with AI Tutor</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto mt-20 max-w-5xl border-t border-slate-100 pt-10"
        >
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="flex flex-col items-center p-2">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-slate-900">
                Always Available
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Get clear explanations instantly, day or night.
              </p>
            </div>

            <div className="flex flex-col items-center p-2">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <BrainCircuit className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-slate-900">
                Adaptive Intellect
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Concepts are tailored to your learning pace.
              </p>
            </div>

            <div className="flex flex-col items-center p-2">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Globe className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-slate-900">
                Universal Scope
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Learn STEM, coding, literature, business and more.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}