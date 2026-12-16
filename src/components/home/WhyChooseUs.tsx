// your reason for choosing fitmet
import Link from "next/link";
import {
  ShieldCheck,
  Wallet,
  Route,
  BadgeDollarSign,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Reviewed Service Listings",
    description:
      "Technician service listings go through admin approval before appearing on FixMate.",
    number: "01",
  },
  {
    icon: Wallet,
    title: "Pay After Repair",
    description:
      "Complete your payment securely only after the technician marks your repair as completed.",
    number: "02",
  },
  {
    icon: Route,
    title: "Track Every Step",
    description:
      "Follow your repair journey from requested to accepted, in progress, and completed.",
    number: "03",
  },
  {
    icon: BadgeDollarSign,
    title: "Transparent Pricing",
    description:
      "View starting prices before booking and see the final repair amount before payment.",
    number: "04",
  },
];

const highlights = [
  "Browse repair services in one place",
  "Manage bookings from your dashboard",
  "Pay securely through Stripe Checkout",
];

// why choose us function to display the "Why Choose Us" section of the home page
export default function WhyChooseUs(){
  return(
    <section
      id = "why-choose-us"
      className = "relative overflow-hidden bg-[#F7F9FC] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

      {/* background decoration */}
      <div className = "pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl"/>
      <div className = "relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* left Content */}
        <div className = "max-w-xl">
          <div className = "mb-6 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-semibold text-[#0D9488]">
            <Sparkles size={16}/>
            The FixMate Advantage
          </div>

          <h2 className = "text-3xl font-extrabold leading-tight tracking-tight text-[#10233F] sm:text-4xl lg:text-5xl">
            Repairs made
            <br />

            <span className = "text-[#12B8A6]">simple, clear, </span>
            <br />

            and stress-free.
          </h2>

          <p className = "mt-7 text-base leading-8 text-slate-600">
            Finding the right repair service should not be complicated. FixMate brings service discovery,
            repair requests, progress tracking, and secure payments together in one convenient platform.
          </p>

          {/* highlights */}
          <div className = "mt-8 space-y-4">
            {highlights.map((highlight)=> (
              <div
                key ={highlight}
                className = "flex items-center gap-3">
                <CheckCircle2
                  size = {21}
                  className = "shrink-0 text-[#0D9488]"/>

                <span className = "text-sm font-semibold text-[#10233F]">{highlight}</span>
              </div>

            ))}
          </div>

          {/* CTA */}
          <Link
            href = "/services"
            className = "mt-10 inline-flex items-center gap-3 rounded-xl bg-[#10233F] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-slate-900/10 transition-all hover:-translate-y-1 hover:bg-[#0D9488]">
            Find Your Repair Service
            <ArrowUpRight size={19}/>
          </Link>

        </div>

        {/* right Feature Grid */}
        <div className = "grid grid-cols-1 gap-5 sm:grid-cols-2">
          {features.map((feature, index)=> {
            const Icon = feature.icon;

            return(
              <div
                key = {feature.number}
                className = {`group relative flex min-h-[260px] flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-900/10 ${
                  index % 2 === 1
                    ? "sm:translate-y-8 sm:hover:translate-y-7"
                    : ""
                }`}>

                {/* card header */}
                <div className = "flex items-start justify-between">

                  <div className = "flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-[#0D9488] transition-colors group-hover:bg-[#12B8A6] group-hover:text-white">
                    <Icon size = {27} strokeWidth={1.8}/>
                  </div>

                  <span className="text-xs font-bold text-slate-300">{feature.number}</span>

                </div>

                {/* card content */}
                <div className = "mt-auto pt-8">

                  <h3 className = "text-lg font-extrabold text-[#10233F]">{feature.title}</h3>
                  <p className = "mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
                  
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
