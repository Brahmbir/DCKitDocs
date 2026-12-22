import type { ReactNode } from "react";

export interface ParamRow {
  parameter: string;
  type: string;
  defaultValue?: string;
  description: ReactNode;
}

const th =
  "px-gutter-md py-gutter-sm font-label text-label-sm uppercase text-light-on-surface dark:text-dark-on-surface";

export function ParamTable({
  rows,
  headers = ["Parameter", "Type", "Default", "Description"],
}: {
  rows: ParamRow[];
  headers?: [string, string, string, string] | string[];
}) {
  return (
    <div className="my-gutter-lg overflow-x-auto border-2 border-light-on-surface bg-light-surface-container-lowest shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
      <table className="m-0! w-full border-collapse outline border-0 text-left rounded-none">
        <thead>
          <tr className="border-b-2  border-light-on-surface bg-light-surface-container-low dark:border-dark-outline-variant dark:bg-dark-surface-container">
            {headers.map((h) => (
              <th key={h} scope="col" className={th}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
          {rows.map((r) => (
            <tr key={r.parameter} className="align-top">
              <td className="px-gutter-md py-gutter-sm font-code text-code-md text-light-primary dark:text-dark-primary">
                {r.parameter}
              </td>
              <td className="px-gutter-md py-gutter-sm font-code text-code-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {r.type}
              </td>
              <td className="px-gutter-md py-gutter-sm font-code text-code-md tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {r.defaultValue ?? "—"}
              </td>
              <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                {r.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
