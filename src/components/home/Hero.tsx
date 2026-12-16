// hero component for the home page
import Link from "next/link";
import Image from "next/image";
import{
  ArrowUpRight,
  BadgeCheck,
  ShieldCheck,
  CreditCard,
  ArrowRight,
  Wrench,
} from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    text: "Verified Technicians",
  },
  {
    icon: ShieldCheck,
    text: "Transparent Pricing",
  },
  {
    icon: CreditCard,
    text: "Pay After Repair",
  },
];

// hero function to display the hero section of the home page
export default function Hero(){
  return(
    <section className = "relative overflow-hidden bg-[#F7F9FC]">

      {/* background decoration */}
      <div className = "pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl"/>
      <div className = "pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl"/>
      <div className = "relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-28">

        {/* left content */}
        <div className ="max-w-2xl">

          {/* eyebrow */}
          <div className = "mb-7 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700">
            <Wrench size ={16}/>Smarter Repairs. Better Living.
          </div>

          {/* headline */}
          <h1 className ="mb-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#10233F] sm:text-5xl lg:text-[60px]">
            Your Devices Deserve a{" "}
            <span className ="text-[#12B8A6]">Second Life.</span>
          </h1>

          {/* description */}
          <p className = "mb-9 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            From smartphones to home appliances, connect with trusted repair technicians near you. 
            Book a service,track every step, and pay only when the job is done.
          </p>

          {/* CTA buttons */}
          <div className = "flex flex-col gap-4 sm:flex-row">
            <Link
              href = "/services"
              className = "inline-flex items-center justify-center gap-3 rounded-xl bg-[#10233F] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-slate-900/10 transition-all hover:-translate-y-1 hover:bg-[#12B8A6]">
              Explore Services
              <ArrowUpRight size = {19}/>
            </Link>

            <Link
              href = "/about"
              className = "inline-flex items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-7 py-4 text-sm font-bold text-[#10233F] transition-all hover:border-[#12B8A6] hover:text-[#12B8A6]">
              How It Works
              <ArrowRight size ={19}/>
            </Link>

          </div>

          {/* trust indicators */}
          <div className ="mt-12 flex flex-wrap gap-x-6 gap-y-4 border-t border-slate-200 pt-7">
            {benefits.map((benefit)=> {
              const Icon = benefit.icon;

              return(
                <div
                  key = {benefit.text}
                  className = "flex items-center gap-2 text-sm font-semibold text-slate-600">
                  <Icon
                    size = {19}
                    className = "text-[#12B8A6]"/>
                  {benefit.text}
                </div>
              );
            })}
          </div>
        </div>

        {/* right visual */}
        <div className = "relative mx-auto w-full max-w-xl">
          <div className = "relative aspect-[4/4.3] overflow-hidden rounded-[32px] bg-[#DCEEEB] shadow-2xl shadow-slate-900/10">
            <Image
              src="https://images.unsplash.com/photo-1581092921461-eab62e97a780"
              alt="Professional technician working on a repair"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"/>

            <div className="absolute inset-0 bg-gradient-to-t from-[#10233F]/40 via-transparent to-transparent"/>
          </div>

          {/* floating status card */}
          <div className="absolute -bottom-6 left-3 flex items-center gap-3 rounded-2xl border border-white/80 bg-white p-4 shadow-xl sm:-left-7 sm:p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50">
              <BadgeCheck
                size={25}
                className="text-[#12B8A6]"/>
            </div>

            <div>
              <p className = "text-sm font-extrabold text-[#10233F]">Repair with Confidence</p>
              <p className = "mt-1 text-xs text-slate-500">Track every step of your service</p>
            </div>

          </div>

          {/* decorative circle */}
          <div className = "absolute -right-4 -top-5 flex h-20 w-20 items-center justify-center rounded-full border-8 border-[#F7F9FC] bg-[#12B8A6] text-white shadow-lg sm:-right-8">
            <Wrench size={29}/>
          </div>
        </div>
      </div>
    </section>
  );
}
