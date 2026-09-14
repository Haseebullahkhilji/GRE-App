"use client"

import React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    id: "item-1",
    question: "How does purchasing individual sub-courses work vs. the Complete Masterclass?",
    answer:
      "Most international GRE prep companies force you to pay $400-$1000 upfront for an all-or-nothing package. With GRE Tutoring, you have complete flexibility: you can enroll in the Complete Masterclass (all 44 sub-courses + full diagnostic mock tests), or purchase individual sub-courses starting at Rs 2,500 for only the areas where you need a score boost (such as Advanced Algebra or Text Completion).",
  },
  {
    id: "item-2",
    question: "Which local and international payment methods do you accept?",
    answer:
      "We accept Pakistani mobile wallets including JazzCash and Easypaisa, all local and international Visa / Mastercard debit and credit cards, and direct manual Bank Transfers with instant voucher verification.",
  },
  {
    id: "item-3",
    question: "How does the AI Doubt Resolution and Expert Tutor escalation work?",
    answer:
      "Beneath every video lesson and practice quiz question, you have access to the Doubt Resolution Composer. Our specialized academic GRE AI assistant breaks down the question logic within seconds. If your doubt requires personalized tutor feedback, you can escalate it with one click to our master GRE faculty.",
  },
  {
    id: "item-4",
    question: "What is the typical score improvement students experience?",
    answer:
      "Students completing their customized curriculum path report an average score increase of +11 points across Quantitative and Verbal sections, with many students breaking 325+ for top US, European, and Canadian graduate school admissions and Fulbright scholarship qualifications.",
  },
  {
    id: "item-5",
    question: "Can I watch lessons and take quizzes on my smartphone?",
    answer:
      "Yes, the entire GRE Tutoring platform is optimized for mobile, tablet, and desktop. Our video delivery utilizes adaptive bitrate DRM streaming so you can watch crisp HD lessons smoothly even on standard mobile internet connections.",
  },
  {
    id: "item-6",
    question: "How long do I keep access to my enrolled courses?",
    answer:
      "Both individual sub-courses and the Complete Masterclass grant full access for 6 months, including all video updates, practice quizzes, and downloadable formula sheets. Extensions and retake renewals are available at discounted rates.",
  },
]

export function LandingFaq() {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <Accordion type="single" collapsible className="w-full space-y-3">
        {faqs.map((faq) => (
          <AccordionItem
            key={faq.id}
            value={faq.id}
            className="bg-white rounded-[14px] border border-slate-200 px-6 py-1 shadow-xs data-[state=open]:border-blue-300 data-[state=open]:shadow-sm transition-all"
          >
            <AccordionTrigger className="font-heading font-semibold text-slate-900 hover:text-blue-600 text-left py-4 text-base no-underline hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-slate-600 text-sm leading-relaxed pb-4">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
