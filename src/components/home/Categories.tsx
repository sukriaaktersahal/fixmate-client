// categories page component
import Link from "next/link";
import {
  Smartphone,
  Laptop,
  AirVent,
  Refrigerator,
  Tv,
  WashingMachine,
  Zap,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    name: "Smartphone",
    description: "Screens, batteries & more",
    icon: Smartphone,
    number: "01",
  },
  {
    name: "Laptop & PC",
    description: "Hardware & software fixes",
    icon: Laptop,
    number: "02",
  },
  {
    name: "AC",
    description: "Cooling & maintenance",
    icon: AirVent,
    number: "03",
  },
  {
    name: "Refrigerator",
    description: "Cooling system repairs",
    icon: Refrigerator,
    number: "04",
  },
  {
    name: "TV",
    description: "Display & audio solutions",
    icon: Tv,
    number: "05",
  },
  {
    name: "Washing Machine",
    description: "Motor & drum servicing",
    icon: WashingMachine,
    number: "06",
  },
  {
    name: "Electrical",
    description: "Wiring & power solutions",
    icon: Zap,
    number: "07",
  },
];

// categories function to display the categories section of the home page
export default function Categories(){
  return(
    <section
      id = "categories"
      className = "bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className = "mx-auto max-w-7xl">

        {/* section heading */}
        <div className ="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className= "max-w-2xl">
            <p className ="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#0D9488]">What We Repair</p>
            <h2 className ="text-3xl font-extrabold tracking-tight text-[#10233F] sm:text-4xl lg:text-5xl">
              One platform.
              <br/>

              <span className = "text-[#12B8A6]">Every repair.</span>
            </h2>

            <p className = "mt-5 max-w-xl text-base leading-8 text-slate-600">
              From everyday devices to essential home appliances, find the right repair servicefor your needs.
            </p>
          </div>

          <Link
            href = "/services"
            className = "inline-flex w-fit items-center gap-2 text-sm font-bold text-[#10233F] transition-colors hover:text-[#0D9488]">
            View All Services
            <ArrowRight size={19}/>
          </Link>
        </div>

        {/* category grid */}
        <div className = "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category)=> {
            const Icon = category.icon;

            return(
              <Link
                key = {category.name}
                href = {`/services?category=${encodeURIComponent(
                  category.name
                )}`}
                className="group relative flex min-h-[225px] flex-col rounded-2xl border border-slate-200 bg-[#F7F9FC] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#12B8A6] hover:bg-white hover:shadow-xl hover:shadow-teal-900/10">

                {/* card top */}
                <div className = "flex items-start justify-between">

                  <div className = "flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-[#0D9488] transition-colors group-hover:bg-[#12B8A6] group-hover:text-white">
                    <Icon size = {27} strokeWidth={1.8}/>
                  </div>

                  <span className = "text-xs font-bold text-slate-400">
                    {category.number}
                  </span>

                </div>

                {/* card content */}
                <div className = "mt-auto pt-7">

                  <h3 className = "text-lg font-extrabold text-[#10233F]">{category.name}</h3>
                  <p className ="mt-2 text-sm text-slate-500">{category.description}</p>
                  <div className = "mt-5 flex items-center gap-2 text-sm font-bold text-[#0D9488]">
                    Explore Repairs
                    <ArrowUpRight
                      size = {17}
                      className = "transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/>
                  </div>

                </div>
              </Link>
            );
          })}
        </div>

        {/* bottom message */}
        <div className = "mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-teal-100 bg-teal-50/70 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className = "text-lg font-bold text-[#10233F]">Not sure what needs fixing?</h3>
            <p className="mt-1 text-sm text-slate-600">
              Browse our repair services and finda technician for your device.
            </p>
          </div>

          <Link
            href = "/services"
            className = "inline-flex items-center gap-2 rounded-xl bg-[#10233F] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0D9488]">
            Find a Service
            <ArrowUpRight size = {18}/>
          </Link>
          
        </div>
      </div>
    </section>
  );
}
