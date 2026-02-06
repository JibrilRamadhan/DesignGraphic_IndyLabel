"use client"

import type React from "react"

import { useRef, useEffect, useState } from "react"
import emailjs from "@emailjs/browser"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  InstagramIcon,
  TwitterIcon,
  LinkedinIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  PlusIcon,
} from "lucide-react"
import { Input } from "../../component/contact/ui/input"
import { Button } from "../../component/contact/ui/button"
import { Label } from "../../component/contact/ui/label"
import { Textarea } from "../../component/contact/ui/textarea"

gsap.registerPlugin(ScrollTrigger)

export default function ContactPage() {
  const form = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState("")
  const sectionRef = useRef<HTMLElement>(null)
  const formContainerRef = useRef<HTMLDivElement>(null)
  const contactInfoRef = useRef<HTMLDivElement>(null)

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!form.current) return

    setStatus("loading")
    setStatusMessage("Sending...")

    emailjs.sendForm("service_ensuye8", "template_ewywqwl", form.current, "6-F0TVfDkUXzb-b3t").then(
      () => {
        setStatus("success")
        setStatusMessage("Message sent successfully! We'll get back to you soon.")
        form.current?.reset()

        // Reset status after 5 seconds
        setTimeout(() => setStatus("idle"), 5000)
      },
      (error) => {
        console.error(error.text)
        setStatus("error")
        setStatusMessage("Failed to send message. Please try again.")
        setTimeout(() => setStatus("idle"), 5000)
      },
    )
  }

  useEffect(() => {
    if (typeof window === "undefined") return
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())

    const ctx = gsap.context(() => {
      gsap.set(contactInfoRef.current, { opacity: 0, y: 40 })
      gsap.set(formContainerRef.current, { opacity: 0, y: 40 })
      gsap.set(".contact-heading", { opacity: 0, y: 30 })
      gsap.set(".contact-subtitle", { opacity: 0, y: 20 })
      gsap.set(".info-card", { opacity: 0, y: 20 })
      gsap.set(".form-input-group", { opacity: 0, y: 20 })
      gsap.set(".social-link", { opacity: 0, scale: 0.8 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 25%",
          scrub: false,
          toggleActions: "play none play reverse",
        },
      })

      tl.to(".contact-heading", {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
      })
        .to(
          ".contact-subtitle",
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.3",
        )
        .to(
          contactInfoRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
          },
          "-=0.3",
        )
        .to(
          ".info-card",
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.12,
            ease: "power2.out",
          },
          "-=0.4",
        )
        .to(
          formContainerRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
          },
          "-=0.3",
        )
        .to(
          ".form-input-group",
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.5",
        )
        .to(
          ".social-link",
          {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            stagger: 0.08,
            ease: "back.out(1.7)",
          },
          "-=0.3",
        )
    }, sectionRef)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  const contactMethods = [
    { icon: MailIcon, label: "Email", value: "Jibril@gmail.com", href: "mailto:akoejibril@gmail.com" },
    { icon: PhoneIcon, label: "Phone", value: "+62 85714186422", href: "tel:+628571416422" },
    { icon: MapPinIcon, label: "Address", value: "Surabaya, Indonesia" },
  ]

  const socialLinks = [
    { icon: InstagramIcon, href: "#", label: "Instagram" },
    { icon: TwitterIcon, href: "#", label: "Twitter" },
    { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
  ]

  return (
    <section ref={sectionRef} id="contact" className="relative w-full bg-black px-4 sm:px-6 py-20 md:py-28">
      <div className="absolute inset-0 bg-linear-to-b from-white/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 md:mb-20 text-center max-w-2xl mx-auto">
          <h1 className="contact-heading font-serif font-bold text-4xl md:text-5xl lg:text-6xl text-white drop-shadow-[0_0_8px_white] mb-4 md:mb-6">
            Get in Touch
          </h1>
          <p className="contact-subtitle text-base md:text-lg text-white/70 leading-relaxed">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible. Whether it's a project
            inquiry, collaboration opportunity, or just to say hello—let's connect.
          </p>
        </div>

        {/* Contact Container - Main Card */}
        <div className="relative border border-white/20 rounded-2xl bg-black shadow-lg overflow-hidden mb-16 md:mb-20">
          {/* Decorative plus icons at corners */}
          <PlusIcon className="absolute -top-3 -left-3 h-6 w-6 text-white/70 drop-shadow-[0_0_4px_white]" />
          <PlusIcon className="absolute -top-3 -right-3 h-6 w-6 text-white/70 drop-shadow-[0_0_4px_white]" />
          <PlusIcon className="absolute -bottom-3 -left-3 h-6 w-6 text-white/70 drop-shadow-[0_0_4px_white]" />
          <PlusIcon className="absolute -right-3 -bottom-3 h-6 w-6 text-white/70 drop-shadow-[0_0_4px_white]" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {/* Left Section - Contact Info */}
            <div
              ref={contactInfoRef}
              className="md:col-span-1 border-b md:border-b-0 md:border-r border-white/10 p-6 md:p-8"
            >
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif font-bold text-xl md:text-2xl text-white drop-shadow-[0_0_4px_white] mb-6">
                    Contact Information
                  </h2>
                  <p className="text-sm md:text-base text-white/70">
                    Reach out through any of these channels. We're here to help with your design and printing needs.
                  </p>
                </div>

                {/* Info Cards */}
                <div className="space-y-3">
                  {contactMethods.map((method, index) => {
                    const Icon = method.icon
                    return (
                      <div key={index} className="info-card">
                        {method.href ? (
                          <a
                            href={method.href}
                            className="flex items-start gap-3 p-3 rounded-lg border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                          >
                            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                              <Icon className="w-5 h-5 text-white drop-shadow-[0_0_3px_white]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-white mb-0.5">{method.label}</p>
                              <p className="text-xs md:text-sm text-white/60 hover:text-white/90 transition-colors truncate">
                                {method.value}
                              </p>
                            </div>
                          </a>
                        ) : (
                          <div className="flex items-start gap-3 p-3 rounded-lg border border-white/10 bg-white/5">
                            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                              <Icon className="w-5 h-5 text-white drop-shadow-[0_0_3px_white]" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-white mb-0.5">{method.label}</p>
                              <p className="text-xs md:text-sm text-white/60">{method.value}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>

                {/* Social Links */}
                <div className="pt-4 border-t border-white/10">
                  <p className="text-sm font-medium text-white mb-3">Follow Us</p>
                  <div className="flex gap-3">
                    {socialLinks.map((link, index) => {
                      const Icon = link.icon
                      return (
                        <a
                          key={index}
                          href={link.href}
                          aria-label={link.label}
                          className="social-link w-10 h-10 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 hover:border-white/40 flex items-center justify-center transition-all duration-300 text-white drop-shadow-[0_0_2px_white]"
                        >
                          <Icon className="w-4 h-4" />
                        </a>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Form */}
            <div ref={formContainerRef} className="md:col-span-2 p-6 md:p-8 lg:p-10">
              <h2 className="font-serif font-bold text-2xl md:text-3xl text-white drop-shadow-[0_0_4px_white] mb-2">
                Send us a Message
              </h2>
              <p className="text-sm md:text-base text-white/70 mb-8">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              <form ref={form} onSubmit={sendEmail} className="space-y-5">
                {/* Name Field */}
                <div className="form-input-group">
                  <Label htmlFor="user_name" className="text-sm font-medium text-white mb-2 block">
                    Full Name <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="user_name"
                    type="text"
                    name="user_name"
                    placeholder="John Doe"
                    required
                    disabled={status === "loading"}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40 focus-visible:border-white/60"
                  />
                </div>

                {/* Email Field */}
                <div className="form-input-group">
                  <Label htmlFor="user_email" className="text-sm font-medium text-white mb-2 block">
                    Email Address <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="user_email"
                    type="email"
                    name="user_email"
                    placeholder="john@example.com"
                    required
                    disabled={status === "loading"}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40 focus-visible:border-white/60"
                  />
                </div>

                {/* Phone Field */}
                <div className="form-input-group">
                  <Label htmlFor="user_phone" className="text-sm font-medium text-white mb-2 block">
                    Phone Number (Optional)
                  </Label>
                  <Input
                    id="user_phone"
                    type="tel"
                    name="user_phone"
                    placeholder="+62 812 3456 7890"
                    disabled={status === "loading"}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40 focus-visible:border-white/60"
                  />
                </div>

                {/* Service Type Field */}
                <div className="form-input-group">
                  <Label htmlFor="service" className="text-sm font-medium text-white mb-2 block">
                    Service Interested In
                  </Label>
                  <select
                    id="service"
                    name="service"
                    disabled={status === "loading"}
                    className="w-full h-10 px-3 rounded-lg border border-white/20 bg-white/5 text-white text-sm focus-visible:outline-none focus-visible:border-white/60 focus-visible:shadow-[0_0_15px_3px_rgba(255,255,255,0.3)] transition-all"
                  >
                    <option value="general" className="bg-black">
                      General Inquiry
                    </option>
                    <option value="graphic-design" className="bg-black">
                      Graphic Design
                    </option>
                    <option value="printing" className="bg-black">
                      Printing Services
                    </option>
                    <option value="packaging" className="bg-black">
                      Packaging Design
                    </option>
                    <option value="other" className="bg-black">
                      Other
                    </option>
                  </select>
                </div>

                {/* Message Field */}
                <div className="form-input-group">
                  <Label htmlFor="message" className="text-sm font-medium text-white mb-2 block">
                    Message <span className="text-red-400">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project..."
                    required
                    disabled={status === "loading"}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40 focus-visible:border-white/60 min-h-32"
                  />
                </div>

                {/* Status Message */}
                {status !== "idle" && (
                  <div
                    className={`p-4 rounded-lg flex items-start gap-3 animate-fade-in-up border ${
                      status === "success"
                        ? "bg-green-950/30 border-green-500/30 text-green-200"
                        : status === "error"
                          ? "bg-red-950/30 border-red-500/30 text-red-200"
                          : "bg-blue-950/30 border-blue-500/30 text-blue-200"
                    }`}
                  >
                    {status === "success" && <CheckCircleIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />}
                    {status === "error" && <AlertCircleIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />}
                    <span className="text-sm">{statusMessage}</span>
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full h-11 font-medium text-base mt-6 form-input-group bg-white text-black hover:bg-white/90"
                >
                  {status === "loading" ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : status === "success" ? (
                    <span className="flex items-center gap-2">
                      <CheckCircleIcon className="w-4 h-4" />
                      Message Sent!
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </Button>

                {/* Privacy Note */}
                <p className="text-xs text-white/60 text-center">
                  We respect your privacy. Your information will only be used to respond to your inquiry.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="border-t border-white/20 pt-16 md:pt-20 max-w-3xl mx-auto">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-white drop-shadow-[0_0_6px_white] mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "What's your typical turnaround time?",
                a: "We typically deliver projects within 5-7 business days depending on complexity. Rush orders are available upon request.",
              },
              {
                q: "Do you offer revision rounds?",
                a: "Yes! We include unlimited revisions until you're satisfied with the final design.",
              },
              {
                q: "What file formats do you deliver?",
                a: "We provide files in all standard formats: PNG, JPG, PDF, SVG, and more based on your needs.",
              },
              {
                q: "How do I get started?",
                a: "Simply fill out the contact form above with your project details and we'll reach out to discuss your requirements and provide a quote.",
              },
            ].map((item, index) => (
              <details
                key={index}
                className="group border border-white/20 rounded-lg p-4 hover:border-white/40 bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
              >
                <summary className="font-medium text-white flex items-center justify-between select-none drop-shadow-[0_0_2px_white]">
                  {item.q}
                  <span className="transition-transform group-open:rotate-180 text-white/70">▼</span>
                </summary>
                <p className="text-sm text-white/70 mt-3">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
