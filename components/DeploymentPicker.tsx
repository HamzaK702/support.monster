"use client";

import { INTEGRATIONS, SOLUTIONS } from "@/lib/site";
import { setSelection, track } from "@/lib/track";

// Two selects shared by every CTA below them: their values ride along on each dataLayer event.
export default function DeploymentPicker() {
  const onChange = (field: "solution" | "integration") => (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelection({ [field]: e.target.value });
    track(field === "solution" ? "solution_selected" : "integration_selected", { [`selected_${field}`]: e.target.value });
  };

  return (
    <div className="picker">
      <label>
        <span>What should the AI agent handle first?</span>
        <select name="solution" defaultValue="" onChange={onChange("solution")}>
          <option value="" disabled>
            Choose one
          </option>
          {SOLUTIONS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>Which CRM or helpdesk should it connect to?</span>
        <select name="integration" defaultValue="" onChange={onChange("integration")}>
          <option value="" disabled>
            Choose one
          </option>
          {INTEGRATIONS.map((i) => (
            <option key={i.value} value={i.value}>
              {i.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
