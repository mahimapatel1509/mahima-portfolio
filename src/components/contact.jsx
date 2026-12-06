import  { useContext } from 'react'
import { motion } from "framer-motion"
import { FaLinkedin } from "react-icons/fa"
import { IoMailUnread } from "react-icons/io5"
import { RiContactsBook3Fill } from "react-icons/ri"
import { ThemeContext } from "../context/ThemeToggler"

export default function Contact() {
  const { darkTheme } = useContext(ThemeContext)

  const cardBg = darkTheme ? "border " : "border-slate-200 bg-white/90"
  const panelBg = darkTheme ? "border ring-white/10" : "bg-slate-100/80 ring-slate-200"
  const accentText = darkTheme ? "text-white" : "text-black"
  const bodyText = darkTheme ? "text-slate-300" : "text-slate-700"
  const iconButton = darkTheme
    ? "border-slate-600  text-white hover:border-white/40 hover:bg-white/10"
    : "border-slate-700 bg-black text-white hover:border-slate-800 hover:bg-slate-900"

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-black">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        drag
        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
        dragElastic={0.2}
        className={`w-full max-w-4xl rounded-[2rem] border p-10 shadow-2xl shadow-slate-950/20 backdrop-blur-xl ${cardBg}`}
      >
        <div className={`inline-flex items-center gap-3 rounded-full border px-5 py-2 text-sm font-semibold uppercase tracking-[0.3em] mb-8 ${darkTheme ? "border-slate-600  text-slate-100" : "border-slate-700 bg-slate-100 text-slate-900"}`}>
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Open to work
        </div>

        <div className="space-y-5 text-center">
          <div className="space-y-3">
            <h1 className={`text-4xl sm:text-5xl font-bold tracking-tight ${accentText}`}>
              Looking for a
            </h1>
            <h1 className={`text-4xl sm:text-5xl font-light tracking-tight ${accentText} italic`}>
              Frontend Developer?
            </h1>
          </div>
          <p className={`mx-auto max-w-2xl text-base sm:text-lg ${bodyText}`}>
            I build clean, responsive React interfaces with polished interactions and strong visual hierarchy.
          </p>
        </div>

        <div className={`mt-12 rounded-3xl p-8 ring-1 ${panelBg}`}>
          <h2 className={`text-3xl font-semibold text-center ${accentText}`}>
            Let's <span className={`font-light ${accentText} italic`}>talk!</span>
          </h2>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <motion.a
              whileHover={{ y: -4, scale: 1.03 }}
              drag
              dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
              dragElastic={0.4}
              dragTransition={{ power: 0.2, restDelta: 0.001 }}
              whileDrag={{ scale: 1.1, boxShadow: "0 0 30px rgba(0,0,0,0.5)" }}
              transition={{ duration: 0.2 }}
              href="https://www.linkedin.com/in/mahima-patel-31603336b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex h-16 w-16 items-center justify-center rounded-3xl border shadow-xl transition cursor-grab active:cursor-grabbing ${iconButton}`}
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </motion.a>

            <motion.a
              whileHover={{ y: -4, scale: 1.03 }}
              drag
              dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
              dragElastic={0.4}
              dragTransition={{ power: 0.2, restDelta: 0.001 }}
              whileDrag={{ scale: 1.1, boxShadow: "0 0 30px rgba(0,0,0,0.5)" }}
              transition={{ duration: 0.2 }}
              href="mailto:your-email@example.com"
              className={`flex h-16 w-16 items-center justify-center rounded-3xl border shadow-xl transition cursor-grab active:cursor-grabbing ${iconButton}`}
              aria-label="Email"
            >
              <IoMailUnread />
            </motion.a>

            <motion.a
              whileHover={{ y: -4, scale: 1.03 }}
              drag
              dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
              dragElastic={0.4}
              dragTransition={{ power: 0.2, restDelta: 0.001 }}
              whileDrag={{ scale: 1.1, boxShadow: "0 0 30px rgba(0,0,0,0.5)" }}
              transition={{ duration: 0.2 }}
              href="/resume.pdf"
              download
              className={`flex h-16 w-16 items-center justify-center rounded-3xl border shadow-xl transition cursor-grab active:cursor-grabbing ${iconButton}`}
              aria-label="Download resume"
            >
              <RiContactsBook3Fill />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
