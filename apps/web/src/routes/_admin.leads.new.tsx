
import { createFileRoute, useNavigate } from "@tanstack/react-router"

import { addLead, type LeadSource, type LeadStatus } from "@/components/leads/leads-data"

import { LeadFormCompany } from "@/components/leads/new-leads/lead-form-company"
import { LeadFormContact } from "@/components/leads/new-leads/lead-form-contact"
import { LeadFormDetails } from "@/components/leads/new-leads/lead-form-details"
import { LeadFormHeader } from "@/components/leads/new-leads/lead-form-header"
import { LeadFormNotes } from "@/components/leads/new-leads/lead-form-notes"
import { useLeadForm } from "@/components/leads/new-leads/use-lead-form"

export const Route = createFileRoute("/_admin/leads/new")({
  component: NewLeadPage,
})

function NewLeadPage() {
  const form = useLeadForm()
  const navigate = useNavigate()

  // The contact fields live in the form state; the rest are plain inputs read from the DOM
  async function handleSubmit(formElement: HTMLFormElement) {
    const extra = Object.fromEntries(new FormData(formElement)) as Record<
      string,
      string
    >
    await form.handleSubmit()
    if (!form.state.isSubmitSuccessful) return

    const { firstName, lastName, email } = form.state.values
    const car = extra.company?.trim() || "Any car"
    const length = extra.rentalLength?.trim()

    addLead({
      name: `${firstName} ${lastName}`.trim(),
      email,
      company: length ? `${car} · ${length}` : car,
      status: (extra.status as LeadStatus) || "New",
      score: 50,
      source: (extra.source as LeadSource) || "Website",
      owner: { name: extra.owner || "Alex Morgan" },
      lastActivity: "Just now",
    })
    await navigate({ to: "/leads" })
  }

  return (
    <form
      noValidate
      className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        void handleSubmit(e.currentTarget)
      }}
    >
      <LeadFormHeader />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <LeadFormContact form={form} />
          <LeadFormCompany />
          <LeadFormNotes />
        </div>

        <div className="lg:sticky lg:top-4 lg:self-start">
          <LeadFormDetails />
        </div>
      </div>
    </form>
  )
}