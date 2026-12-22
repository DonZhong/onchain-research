import { Construction } from "lucide-react";

interface ModulePlaceholderProps {
  title: string;
  description: string;
  features: string[];
}

export default function ModulePlaceholder({
  title,
  description,
  features,
}: ModulePlaceholderProps) {
  return (
    <div className="space-y-7">

      <div>
        <h1 className="text-2xl font-semibold">
          {title}
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          {description}
        </p>
      </div>

      <section className="rounded-xl border border-white/[0.07] bg-[#101724] p-8">

        <div className="flex items-center gap-4">

          <div className="rounded-xl bg-cyan-400/10 p-4 text-cyan-400">
            <Construction size={27} />
          </div>

          <div>
            <h2 className="font-semibold">
              模块开发中
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Upcoming Features
            </p>
          </div>

        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">

          {features.map((feature) => (
            <div
              key={feature}
              className="rounded-lg border border-white/[0.07] bg-[#0b101a] p-5 text-sm text-slate-300"
            >
              <span className="mr-3 text-cyan-400">
                ●
              </span>

              {feature}
            </div>
          ))}

        </div>

      </section>

    </div>
  );
}