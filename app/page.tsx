"use client"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { products } from "./products"
import Intro from "./components/Intro"

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [showIntro, setShowIntro] = useState(true)

  const filtered = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory)

  return (
    <>
      <AnimatePresence>
        {showIntro && <Intro onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>
      <main className="min-h-screen bg-[#FFF9F0] overflow-x-hidden">
        <motion.nav 
          initial={{y: -100, opacity: 0}}
          animate={{y: 0, opacity: 1}}
          transition={{duration: 0.6}}
          className="flex items-center justify-between px-8 py-4 bg-white shadow-sm sticky top-0 z-50"
        >
          <div className="text-3xl font-black">
            <span className="text-[#FF6B6B]">Tiny</span>
            <span className="text-[#4ECDC4]"> Adults</span>
            <span className="text-[#FFE66D]">✦</span>
          </div>
          <div className="flex gap-8 font-bold text-gray-600">
            <a href="#shop" className="hover:text-[#FF6B6B] transition">Shop</a>
            <a href="#about" className="hover:text-[#FF6B6B] transition">About</a>
            <a href="#contact" className="hover:text-[#FF6B6B] transition">Contact</a>
          </div>
        </motion.nav>

        <section className="text-center py-32 px-8 relative overflow-hidden min-h-screen flex flex-col items-center justify-center">
          <motion.div initial={{scale: 0, rotate: -180}} animate={{scale: 1, rotate: 0}} transition={{duration: 0.8, delay: 0.2}} className="absolute top-8 left-16 text-6xl">🎈</motion.div>
          <motion.div initial={{scale: 0, rotate: 180}} animate={{scale: 1, rotate: 0}} transition={{duration: 0.8, delay: 0.4}} className="absolute top-16 right-24 text-5xl">⭐</motion.div>
          <motion.div initial={{scale: 0}} animate={{scale: 1}} transition={{duration: 0.8, delay: 0.6}} className="absolute bottom-24 left-32 text-5xl">🌈</motion.div>
          <motion.div initial={{scale: 0, rotate: -180}} animate={{scale: 1, rotate: 0}} transition={{duration: 0.8, delay: 0.3}} className="absolute bottom-32 right-16 text-6xl">🎉</motion.div>

          <motion.h1 initial={{y: 80, opacity: 0}} animate={{y: 0, opacity: 1}} transition={{duration: 0.8, delay: 0.3}} className="text-7xl font-black text-gray-800 mb-6 leading-tight">
            Gifts that make<br/>
            <span className="text-[#FF6B6B]">little ones</span> smile ✨
          </motion.h1>

          <motion.p initial={{y: 40, opacity: 0}} animate={{y: 0, opacity: 1}} transition={{duration: 0.8, delay: 0.5}} className="text-2xl text-gray-500 mb-10">
            Personalised caps, tees, bottles & more
          </motion.p>

          <motion.div initial={{y: 40, opacity: 0}} animate={{y: 0, opacity: 1}} transition={{duration: 0.8, delay: 0.7}} className="flex gap-4">
            <a href="#shop">
              <button className="bg-[#FF6B6B] text-white font-black text-xl px-10 py-5 rounded-full hover:bg-[#ff5252] transition hover:scale-105 transform shadow-lg">Shop Now →</button>
            </a>
            <a href="#contact">
              <button className="bg-white text-[#FF6B6B] font-black text-xl px-10 py-5 rounded-full border-2 border-[#FF6B6B] hover:bg-[#FFF0F0] transition hover:scale-105 transform shadow-lg">Custom Order</button>
            </a>
          </motion.div>

          <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 1, delay: 1.2}} className="absolute bottom-8 text-gray-400 text-sm font-medium animate-bounce">
            scroll down ↓
          </motion.div>
        </section>

        <section className="flex justify-center gap-4 px-8 pb-8 flex-wrap">
          {["All", "Caps", "Tees", "Bottles", "Seasonal", "Gift Sets", "Accessories"].map((cat, i) => (
            <motion.button key={cat} initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity: 1}} transition={{delay: i * 0.1}} onClick={() => setActiveCategory(cat)}
              className={`font-bold px-6 py-2 rounded-full border-2 border-[#FF6B6B] transition ${activeCategory === cat ? "bg-[#FF6B6B] text-white" : "bg-white text-[#FF6B6B] hover:bg-[#FF6B6B] hover:text-white"}`}>
              {cat}
            </motion.button>
          ))}
        </section>

        <section id="shop" className="px-8 pb-24">
          <motion.h2 initial={{y: 40, opacity: 0}} whileInView={{y: 0, opacity: 1}} className="text-5xl font-black text-center text-gray-800 mb-12">Our Products 🛍️</motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {filtered.map((p, i) => (
              <motion.div key={p.id} initial={{y: 60, opacity: 0}} whileInView={{y: 0, opacity: 1}} transition={{delay: i * 0.1}} whileHover={{y: -8, scale: 1.02}} className="bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all overflow-hidden cursor-pointer">
                <div className="h-56 flex items-center justify-center text-9xl" style={{backgroundColor: p.color + "33"}}>{p.emoji}</div>
                <div className="p-6">
                  <span className="text-xs font-bold text-white px-3 py-1 rounded-full" style={{backgroundColor: p.color}}>{p.category}</span>
                  <h3 className="text-xl font-black text-gray-800 mt-3 mb-1">{p.name}</h3>
                  <p className="text-gray-500 text-sm mb-4">{p.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-[#FF6B6B]">₹{p.price}</span>
                    <motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="bg-[#FF6B6B] text-white font-bold px-5 py-2 rounded-full hover:bg-[#ff5252] transition text-sm">Order Now</motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="about" className="bg-white py-24 px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 initial={{y: 40, opacity: 0}} whileInView={{y: 0, opacity: 1}} className="text-5xl font-black text-gray-800 mb-6">Made with love 💕</motion.h2>
            <motion.p initial={{y: 40, opacity: 0}} whileInView={{y: 0, opacity: 1}} transition={{delay: 0.2}} className="text-xl text-gray-500 leading-relaxed">
              Tiny Adults is a small business that believes every child deserves something special. We create personalised gifts that families treasure — from custom name caps to seasonal collections that celebrate every festival together.
            </motion.p>
            <motion.div initial={{y: 40, opacity: 0}} whileInView={{y: 0, opacity: 1}} transition={{delay: 0.4}} className="flex justify-center gap-12 mt-12">
              {[["500+", "Happy families"], ["50+", "Products"], ["3+", "Years of joy"]].map(([num, label]) => (
                <div key={label} className="text-center">
                  <div className="text-4xl font-black text-[#FF6B6B]">{num}</div>
                  <div className="text-gray-500 font-medium">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="contact" className="bg-[#FFF9F0] py-24 px-8 text-center">
          <motion.h2 initial={{y: 40, opacity: 0}} whileInView={{y: 0, opacity: 1}} className="text-5xl font-black text-gray-800 mb-4">Get in Touch 💌</motion.h2>
          <motion.p initial={{y: 40, opacity: 0}} whileInView={{y: 0, opacity: 1}} transition={{delay: 0.2}} className="text-gray-500 mb-8 text-lg">Want a personalised order? Drop us a message!</motion.p>
          <motion.div initial={{y: 40, opacity: 0}} whileInView={{y: 0, opacity: 1}} transition={{delay: 0.3}} className="max-w-md mx-auto flex flex-col gap-4">
            <input type="text" placeholder="Your name" className="border-2 border-gray-200 rounded-2xl px-4 py-3 focus:border-[#FF6B6B] outline-none font-medium"/>
            <input type="email" placeholder="Your email" className="border-2 border-gray-200 rounded-2xl px-4 py-3 focus:border-[#FF6B6B] outline-none font-medium"/>
            <input type="text" placeholder="Child's name (for personalisation)" className="border-2 border-gray-200 rounded-2xl px-4 py-3 focus:border-[#FF6B6B] outline-none font-medium"/>
            <textarea placeholder="Tell us what you need..." rows={4} className="border-2 border-gray-200 rounded-2xl px-4 py-3 focus:border-[#FF6B6B] outline-none font-medium resize-none"/>
            <motion.button whileHover={{scale: 1.02}} whileTap={{scale: 0.98}} className="bg-[#FF6B6B] text-white font-black text-lg py-4 rounded-full hover:bg-[#ff5252] transition">Send Message ✨</motion.button>
          </motion.div>
        </section>

        <footer className="bg-white py-8 text-center text-gray-400 font-medium border-t">
          <div className="text-2xl font-black mb-2">
            <span className="text-[#FF6B6B]">Tiny</span>
            <span className="text-[#4ECDC4]"> Adults</span>
            <span className="text-[#FFE66D]">✦</span>
          </div>
          Made with ❤️ for little ones
        </footer>
      </main>
    </>
  )
}