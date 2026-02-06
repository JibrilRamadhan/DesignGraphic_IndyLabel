// "use client"

// import { useState, useRef, useEffect } from "react"
// import { ChatProvider } from "../component/context/ChatContext"
// import ChatBox from "../customer-service/ChatBox"
// import { MessageCircle, Clock, CheckCircle2 } from "lucide-react"
// import gsap from "gsap"
// import { ScrollTrigger } from "gsap/ScrollTrigger"

// gsap.registerPlugin(ScrollTrigger)

// export default function CustomerServicePage() {
//   const containerRef = useRef<HTMLDivElement>(null)
//   const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

//   useEffect(() => {
//     if (typeof window === "undefined") return

//     const ctx = gsap.context(() => {
//       gsap.set(".cs-hero", { opacity: 0, y: 30 })
//       gsap.set(".cs-chat", { opacity: 0, scale: 0.95 })
//       gsap.set(".cs-feature", { opacity: 0, y: 20 })

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: containerRef.current,
//           start: "top 60%",
//           end: "top 20%",
//           scrub: false,
//         },
//       })

//       tl.to(".cs-hero", { opacity: 1, y: 0, duration: 0.6 })
//         .to(".cs-chat", { opacity: 1, scale: 1, duration: 0.7 }, "-=0.3")
//         .to(".cs-feature", { opacity: 1, y: 0, stagger: 0.1, duration: 0.5 }, "-=0.4")
//     }, containerRef)

//     return () => ctx.revert()
//   }, [])

//   const faqs = [
//     {
//       q: "What is your typical delivery timeframe?",
//       a: "We typically deliver projects within 5-7 business days. Rush orders are available with additional fees.",
//     },
//     {
//       q: "Do you offer unlimited revisions?",
//       a: "Yes! We include up to 3 revision rounds. Additional revisions are available upon request.",
//     },
//     {
//       q: "What file formats do you provide?",
//       a: "We deliver in all standard formats: PNG, JPG, PDF, SVG, AI, PSD, and more.",
//     },
//     {
//       q: "How do I get started?",
//       a: "Simply message us or fill out our contact form with your project details and budget.",
//     },
//   ]

//   return (
//     <ChatProvider>
//       <div className="min-h-screen bg-black text-white">
//         <div className="fixed inset-0 bg-gradient-to-br from-black via-black to-accent/5 pointer-events-none" />

//         <section ref={containerRef} className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32">
//           <div className="max-w-7xl mx-auto">
//             {/* Header */}
//             <div className="cs-hero mb-16 text-center max-w-3xl mx-auto">
//               <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2 mb-6">
//                 <MessageCircle className="w-4 h-4 text-accent" />
//                 <span className="text-sm text-accent font-medium">Customer Support</span>
//               </div>
//               <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-balance">We are Here to Help</h1>
//               <p className="text-lg text-white/60 mb-8 max-w-2xl mx-auto">
//                 Ask our AI assistant anything about our design and printing services. Available 24/7 to answer your
//                 questions.
//               </p>
//             </div>

//             {/* Main Chat Section */}
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
//               {/* Chat Box */}
//               <div className="lg:col-span-2 cs-chat">
//                 <ChatBox />
//               </div>

//               {/* Features */}
//               <div className="space-y-4">
//                 <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur">
//                   <h3 className="font-serif font-bold text-lg mb-4">Quick Response</h3>
//                   <div className="space-y-3">
//                     <div className="cs-feature flex items-start gap-3">
//                       <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
//                         <Clock className="w-4 h-4 text-accent" />
//                       </div>
//                       <div className="min-w-0">
//                         <p className="text-sm font-medium">Average Response</p>
//                         <p className="text-xs text-white/50">Less than 1 minute</p>
//                       </div>
//                     </div>
//                     <div className="cs-feature flex items-start gap-3">
//                       <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-1">
//                         <CheckCircle2 className="w-4 h-4 text-green-400" />
//                       </div>
//                       <div className="min-w-0">
//                         <p className="text-sm font-medium">Support Available</p>
//                         <p className="text-xs text-white/50">24 hours a day</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur">
//                   <h3 className="font-serif font-bold text-lg mb-4">Quick Links</h3>
//                   <div className="space-y-2">
//                     <button className="cs-feature w-full px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-left text-sm font-medium transition-colors">
//                       View Services
//                     </button>
//                     <button className="cs-feature w-full px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-left text-sm font-medium transition-colors">
//                       Request Quote
//                     </button>
//                     <button className="cs-feature w-full px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-left text-sm font-medium transition-colors">
//                       Contact Us
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* FAQ */}
//             <div className="max-w-2xl mx-auto">
//               <h2 className="text-3xl font-serif font-bold text-center mb-12">Frequently Asked Questions</h2>
//               <div className="space-y-3">
//                 {faqs.map((faq, idx) => (
//                   <div
//                     key={idx}
//                     className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-accent/30 transition-colors cursor-pointer group"
//                     onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
//                   >
//                     <div className="p-5 flex items-start justify-between gap-4">
//                       <h3 className="font-medium text-white group-hover:text-accent transition-colors">{faq.q}</h3>
//                       <span
//                         className={`text-accent transition-transform flex-shrink-0 ${
//                           expandedFaq === idx ? "rotate-180" : ""
//                         }`}
//                       >
//                         ▼
//                       </span>
//                     </div>
//                     {expandedFaq === idx && (
//                       <div className="px-5 pb-4 border-t border-white/5 text-white/70 text-sm">{faq.a}</div>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </ChatProvider>
//   )
// }
