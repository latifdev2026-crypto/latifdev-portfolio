
import React from "react";
import { FaWrench, FaCode } from "react-icons/fa";

import { tools } from "../../skillCategory";

const Tools = () => {
  return (
    <section className="site-card rounded-card p-5 sm:p-6">

      {/* Section Header */}
      <div className="mb-6 flex items-center gap-3">

        <div className="flex size-11 shrink-0 items-center justify-center rounded-control bg-[var(--surface-muted)] text-xl text-[var(--brand-primary)]">
          <FaWrench />
        </div>

        <div className="min-w-0">
          <h3 className="text-lg font-bold text-[var(--text-primary)]">
            Tools & Technologies
          </h3>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Development tools and essential technologies.
          </p>
        </div>

      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">

        {tools.map((tool) => {
          const Icon =
            typeof tool.icon === "function"
              ? tool.icon
              : FaCode;

          return (
            <article
              key={tool.name}
              className="group flex min-h-24 flex-col items-center justify-center gap-3 rounded-card border border-[var(--border-color)] bg-[var(--surface-muted)]/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand-primary)] hover:bg-[var(--surface-muted)] hover:shadow-[var(--card-shadow-hover)]"
            >

              {/* Tool Icon */}
              <Icon
                aria-hidden="true"
                className="text-3xl transition-transform duration-300 group-hover:scale-110"
                style={{
                  color: tool.color || "var(--brand-primary)",
                }}
              />

              {/* Tool Name */}
              <span className="text-center text-sm font-semibold text-[var(--text-primary)]">
                {tool.name}
              </span>

            </article>
          );
        })}

      </div>

    </section>
  );
};

export default Tools;
