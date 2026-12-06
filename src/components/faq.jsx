import React, { useState, useContext } from 'react'
import { ThemeContext } from '../context/ThemeToggler'
import AnimatedSection from './animatedSection'
import AnimatedItem from './animatedItems'

export default function Faq() {
    const { darkTheme, themeClasses } = useContext(ThemeContext)

    const faqs = [
        {
          question: "What services do you offer?",
          answer: "I offer a range of web development services, including custom website design and development, e-commerce solutions, and web application development."
        },
        {
          question: "How long does it take to complete a project?",
          answer: "The timeline for each project varies depending on its complexity and scope. I will provide a detailed estimate during our initial consultation."
        },
        {
          question: "What technologies do you specialize in?",
          answer: "I specialize in React, JavaScript, HTML, CSS, and have experience with various libraries and frameworks to create modern web applications."  
        },
        {
            question: "Are you open for freelance work?",
            answer: "Yes, I am currently available for freelance projects. Feel free to reach out if you have any opportunities!"
        } ,{
            question: "How can I contact you?",
            answer: (
                <>
                    email me at <span className="font-semibold">mahimapatel1509@gmail.com</span> or connect with me on LinkedIn at <a href="https://www.linkedin.com/in/mahima-patel-31603336b?" target="_blank" rel="noreferrer" className="font-semibold underline">linkedin</a>
                </>
            )
        }
      ];

    const [openStates, setOpenStates] = useState(() => faqs.map(() => false))

    const toggleFaq = (index) => {
        setOpenStates((prev) =>
            prev.map((open, idx) => (idx === index ? !open : open))
        )
    }

    const cardBg = darkTheme
        ? ' border border-slate-800 text-slate-100'
        : 'bg-white border border-slate-200 text-slate-900'

    const questionText = darkTheme ? 'text-white' : 'text-black'
    const answerText = darkTheme ? 'text-slate-300' : 'text-slate-700'
    const noteText = darkTheme ? 'text-slate-400' : 'text-slate-600'

    return (
        <AnimatedSection className={`min-h-screen w-full px-6 md:px-16 py-20 ${themeClasses}`}>
            <div className="max-w-4xl mx-auto space-y-10">
                <AnimatedItem>
                    <div className="text-center">
                        <span className={`inline-flex items-center justify-center rounded-full px-4 py-1 text-sm font-semibold uppercase tracking-[0.3em] ${darkTheme ? ' text-slate-100 border border-slate-700' : 'bg-slate-100 text-slate-900 border border-slate-300'}`}>
                            FAQ
                        </span>
                        <h1 className={`mt-6 text-4xl sm:text-5xl font-semibold ${questionText}`}>
                            Frequently Asked Questions
                        </h1>
                        <p className={`mt-4 mx-auto max-w-2xl leading-relaxed ${noteText}`}>
                            I get these questions often — here’s everything you might want to know before we work together.
                        </p>
                    </div>
                </AnimatedItem>

                <div className="space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = openStates[index]
                        return (
                            <AnimatedItem key={index}>
                                <div className={`overflow-hidden rounded-3xl p-5 transition-shadow duration-300 ${cardBg} ${isOpen ? 'shadow-[0_30px_80px_-40px_rgba(16,185,129,0.55)]' : 'hover:shadow-xl hover:shadow-slate-400/10'}`}>
                                    <button
                                        type="button"
                                        onClick={() => toggleFaq(index)}
                                        className={`w-full text-left flex items-center justify-between gap-4 ${questionText} focus:outline-none focus:ring-2 focus:ring-green-400/50 rounded-2xl`}
                                    >
                                        <span className="text-lg font-semibold py-2 px-2">{faq.question}</span>
                                        <span className={`text-2xl font-bold ${darkTheme ? 'text-slate-200' : 'text-slate-700'}`}>
                                            {isOpen ? '−' : '+'}
                                        </span>
                                    </button>
                                    <div className={`mt-4 overflow-hidden transition-[max-height,opacity] duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} `}>
                                        <p className={`text-base leading-relaxed ${answerText}`}>
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </AnimatedItem>
                        )
                    })}
                </div>
            </div>
        </AnimatedSection>
    )
}
