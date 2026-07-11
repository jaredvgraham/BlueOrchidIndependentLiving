export const site = {
  name: "Blue Orchid",
  legalName: "Blue Orchid Independent Living Facility",
  location: "Palm Bay, Florida",
  region: "Florida’s Space Coast",
  phone: "(321) 348-2953",
  phoneHref: "tel:+13213482953",
  email: "dellareserolle622@gmail.com",
  emailHref: "mailto:dellareserolle622@gmail.com",
  tagline: "Independent living for seniors and veterans in Palm Bay.",
  description:
    "Blue Orchid Independent Living Facility in Palm Bay, Florida specializes in elderly and veteran independent living. Shared and private rooms, three meals daily, and trips and activities.",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/living", label: "Living" },
  { href: "/daily-life", label: "Daily Life" },
  { href: "/contact", label: "Contact" },
] as const;

export const faqs = [
  {
    question: "Who is Blue Orchid for?",
    answer:
      "We specialize in elderly and veteran independent living for people who want a stable, supportive place to live while keeping as much independence as possible. If you’re exploring options for a parent, spouse, or yourself, we’re happy to talk through whether we’re a good fit.",
  },
  {
    question: "Do you offer private and shared rooms?",
    answer:
      "Yes. Shared and private rooms are available. Availability changes, so the best next step is to call or email so we can share what’s open and help you compare options.",
  },
  {
    question: "Are meals included?",
    answer:
      "Three meals are served daily. That rhythm takes everyday meal planning off residents’ plates and keeps the day grounded with regular, shared mealtimes.",
  },
  {
    question: "What about trips and activities?",
    answer:
      "Trips and activities are offered so the week has more than routine alone, with companionship, outings, and chances to stay engaged. Ask us what’s planned when you inquire; schedules can vary.",
  },
  {
    question: "Is this the same as a nursing home or assisted living?",
    answer:
      "Blue Orchid is focused on independent living. We are not a hospital or nursing facility. If someone needs ongoing medical or skilled nursing care, we can help you think through whether independent living is the right level, or whether another setting would serve them better.",
  },
  {
    question: "Can we visit before deciding?",
    answer:
      "Yes. Visiting is the best way to feel the real atmosphere of the home. Call or email to ask about availability and to schedule a time to come by.",
  },
  {
    question: "How do we get started?",
    answer:
      "Reach out by phone or email with a few basics: who you’re asking for, whether you’re interested in a private or shared room, and any timing questions. We’ll respond with next steps and what’s currently available.",
  },
] as const;
