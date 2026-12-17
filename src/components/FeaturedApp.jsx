import React from 'react';
import { ArrowDownToLine, Play, ShieldCheck, BookOpen, Smartphone, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const highlights = [
  { icon: <BookOpen className="w-5 h-5" />, title: 'Digital khata records', text: 'Move everyday customer account records into a convenient digital workflow.' },
  { icon: <Smartphone className="w-5 h-5" />, title: 'Made for mobile', text: 'A focused Android experience designed to keep business records close at hand.' },
  { icon: <Sparkles className="w-5 h-5" />, title: 'Simple and practical', text: 'A modern approach to routine bookkeeping for shops and small businesses.' },
];

export default function FeaturedApp() {
  return (
    <section id="featured-app" className="py-24 px-4 bg-darkBg/80">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm text-accent">
            <Sparkles className="w-4 h-4" /> Product spotlight
          </span>
          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-primaryText">Built by DevOctane</h2>
          <p className="mt-4 max-w-2xl mx-auto text-secondaryText">Practical technology for everyday business. Discover Digital Khata, an Android application created to make day-to-day account keeping more convenient.</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl border border-accent/30 bg-secondaryBg/90 shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center">
                  <BookOpen className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-accent font-semibold tracking-widest uppercase">DevOctane application</p>
                  <h3 className="text-3xl font-bold text-primaryText">Digital Khata</h3>
                </div>
              </div>
              <p className="text-secondaryText leading-relaxed mb-8">
                Digital Khata brings the familiar idea of a traditional khata register into a digital format. It is designed to help shopkeepers and small-business owners keep customer account records organised and make routine record-keeping more accessible from an Android device.
              </p>
              <div className="space-y-5 mb-9">
                {highlights.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="shrink-0 text-accent mt-1">{item.icon}</div>
                    <div>
                      <h4 className="font-semibold text-primaryText">{item.title}</h4>
                      <p className="text-sm text-secondaryText mt-1">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="https://github.com/Hashirq46/Dev-Octane/releases/latest/download/digital-khata.apk"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 font-semibold text-blackBg hover:brightness-110 transition">
                  <ArrowDownToLine className="w-5 h-5" /> Download Android APK
                </a>
                <a href="https://github.com/Hashirq46/Dev-Octane" target="_blank" rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-accent/50 px-6 py-3 font-semibold text-primaryText hover:bg-accent/10 transition">
                  View DevOctane on GitHub
                </a>
              </div>
              <p className="mt-4 text-xs text-secondaryText">Android installation: if prompted, allow installation from your browser or file manager. Only install apps from sources you trust.</p>
            </div>

            <div className="bg-black/30 p-6 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4 text-primaryText font-semibold">
                <Play className="w-5 h-5 text-accent" /> Product introduction
              </div>
              <video className="w-full aspect-video rounded-2xl bg-black border border-white/10 object-cover" controls preload="metadata" playsInline>
                <source src="https://github.com/Hashirq46/Dev-Octane/releases/latest/download/digital-khata-intro.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
              <div className="mt-5 flex items-start gap-3 rounded-xl bg-black/25 p-4">
                <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <p className="text-sm text-secondaryText">A DevOctane product showcase. Review the app's permissions and install only if you trust the APK source.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
