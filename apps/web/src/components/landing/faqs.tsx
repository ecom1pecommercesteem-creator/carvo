"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import { Mail, Phone } from "lucide-react"
import { motion } from "motion/react"

import { Section } from "./section"
import { Reveal } from "./motion"

const faqs = [
  {
    question: "What do I need to rent a car?",
    answer:
      "A valid driving license held for at least one year, a credit or debit card in the main driver's name and a form of ID. Drivers under 25 may pay a small young-driver fee.",
  },
  {
    question: "Is insurance included?",
    answer:
      "Yes. Every rental includes comprehensive insurance cover. You can add extra protection at the counter or during booking if you want a lower excess.",
  },
  {
    question: "Can I cancel or change my booking?",
    answer:
      "Yes. Cancel or change your booking free of charge up to 24 hours before pickup. After that, the first day's rate may apply.",
  },
  {
    question: "Is there a mileage limit?",
    answer:
      "Most economy and sedan rentals include unlimited mileage. Luxury and sports cars come with a generous daily allowance, and extra miles are clearly priced at booking.",
  },
  {
    question: "Can I pick up and return at different locations?",
    answer:
      "Yes. Pick up at one of our 40+ locations, including airports, and return to another. A small one-way fee may apply on some routes.",
  },
  {
    question: "Can I add an extra driver or a child seat?",
    answer:
      "Yes. Additional drivers are free, and child seats, GPS and other extras can be added at booking or at the counter.",
  },
  {
    question: "What fuel policy do you use?",
    answer:
      "You can choose to prepay a full tank and return the car at any level, or return it full and pay nothing extra.",
  },
  {
    question: "Do you offer business or long-term rentals?",
    answer:
      "Yes. We offer weekly, monthly and corporate plans with one consolidated invoice. Contact us for a tailored quote.",
  },
]

export function Faqs() {
  return (
    <Section id="faqs" className="border-t py-20 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal variant="slideLeft" className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-4 text-sm font-medium text-primary">
            FAQS
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-5xl">
            Questions &amp; answers
          </h2>
          <p className="mt-5 text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            Everything you need to know about renting with Carvo.
          </p>

          <div className="mt-8 rounded-2xl border bg-card p-6 shadow-xs">
            <h3 className="text-sm font-semibold">Still have questions?</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Our team is available 24/7 to help with your booking.
            </p>
            <div className="mt-5 space-y-3 text-sm">
              <a href="tel:+18005550123" className="flex items-center gap-3 hover:text-primary">
                <span className="flex size-9 items-center justify-center rounded-lg border bg-muted/40">
                  <Phone className="size-4" />
                </span>
                +1 (800) 555-0123
              </a>
              <a href="mailto:hello@carvo.com" className="flex items-center gap-3 hover:text-primary">
                <span className="flex size-9 items-center justify-center rounded-lg border bg-muted/40">
                  <Mail className="size-4" />
                </span>
                hello@carvo.com
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal variant="scaleIn">
          <Accordion className="w-full divide-y rounded-3xl border bg-card px-6 sm:px-8">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <AccordionItem value={`item-${index}`} className="border-b-0">
                  <AccordionTrigger className="gap-4 py-5 text-left hover:no-underline">
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-muted-foreground/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base font-medium tracking-tight text-foreground">
                        {faq.question}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-9 pr-8 text-sm leading-7 text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </Section>
  )
}
