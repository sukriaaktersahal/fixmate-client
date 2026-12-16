// how fitmate works section
import Link from "next/link";
import {
  Search,
  CalendarCheck,
  Wrench,
  CreditCard,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Find a Service",
    description:
      "Explore approved repair services and choose the right technician for your device or appliance.",
    icon: Search,
  },
  {
    number: "02",
    title: "Send a Request",
    description:
      "Tell us what's wrong, select your preferred date, and submit a repair request in minutes.",
    icon: CalendarCheck,
  },
  {
    number: "03",
    title: "Technician Fixes It",
    description:
      "Your technician accepts the job, starts the repair, and keeps you updated on its progress.",
    icon: Wrench,
  },
  {
    number: "04",
    title: "Pay After Completion",
    description:
      "Once the repair is completed, pay securely online through Stripe. No upfront payment required.",
    icon: CreditCard,
  },
];

// how it worsks function to display the "How FixMate Works" section of the home page
export default function HowItWorks(){
  return(
    <section
      id ="how-it-works"
      className = "relative overflow-hidden bg-[#10233F] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

      {/* decorative background */}
      <div className ="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#12B8A6]/10 blur-3xl"/>
      <div className= "pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl"/>
      <div className = "relative mx-auto max-w-7xl">

        {/* section heading */}
        <div className = "mx-auto mb-16 max-w-3xl text-center">
          <p className = "mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#5EEAD4]">Simple. Transparent. Reliable.</p>
          <h2 className ="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            How FixMate{" "}
            <span className="text-[#5EEAD4]">
              Works
            </span>
          </h2>

          <p className = "mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
            Getting your device repaired should be simple.Follow four easy steps, track your repair, and pay only after the work is completed.
          </p>
        </div>

        {/* steps */}
        <div className = "relative">

          {/* desktop connecting line */}
          <div className ="absolute left-[12.5%] right-[12.5%] top-9 hidden border-t-2 border-dashed border-teal-400/40 lg:block"/>
          <div className = "relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step)=> {
              const Icon = step.icon;

              return(
                <div
                  key = {step.number}
                  className = "group relative rounded-2xl border border-white/10 bg-white/5 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40 hover:bg-white/10">

                  {/* icon */}
                  <div className = "relative mb-8 flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-teal-400/30 bg-[#173B50] text-[#5EEAD4] shadow-lg transition-colors group-hover:bg-[#12B8A6] group-hover:text-white">
                    <Icon size ={31} strokeWidth ={1.8}/>
                  </div>

                  {/* step number */}
                  <span className = "mb-4 block text-xs font-bold tracking-[0.2em] text-[#5EEAD4]">
                    STEP {step.number}
                  </span>

                  {/* content */}
                  <h3 className = "mb-4 text-xl font-extrabold text-white">
                    {step.title}
                  </h3>

                  <p className = "text-sm leading-7 text-slate-300">{step.description}</p>

                  {/* decorative arrow */}
                  <div className = "mt-7 flex items-center gap-2 text-sm font-semibold text-[#5EEAD4]">
                    <span>Step {step.number}</span>
                    <ArrowRight
                      size = {16}
                      className = "transition-transform group-hover:translate-x-1"/>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* bottom CTA */}
        <div className = "mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/5 p-7 text-center md:flex-row md:text-left">
          <div className = "flex flex-col items-center gap-4 md:flex-row">
            <div className = "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#12B8A6]/20 text-[#5EEAD4]">
              <ShieldCheck size={27}/>
            </div>

            <div>
              <h3 className = "text-lg font-bold text-white">Repairs you can follow. Payments you control.</h3>
              <p className = "mt-2 text-sm text-slate-300">
                Track your job from request to completion.Pay only after your repair is finished.
              </p>
            </div>

          </div>

          <Link
            href ="/services"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#12B8A6] px-6 py-4 text-sm font-bold text-[#10233F] transition-all hover:-translate-y-1 hover:bg-[#5EEAD4]">
            Explore Services
            <ArrowUpRight size={19}/>
          </Link>
        </div>
      </div>
    </section>
  );
}
