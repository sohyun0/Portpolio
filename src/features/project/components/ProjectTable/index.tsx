import styles from "./style.module.css";

import type { ReactNode } from "react";
type ProjectTableProps = {
  caption: string;
  headers?: string[];
  rows: {
    label: string;
    cells: ReactNode[];
    line?: "top" | "bottom" | "none";
  }[];
  line?: boolean;
  size?: "sm" | "md";
};
export function ProjectTable({
  caption,
  headers,
  rows,
  line = true,
  size = "md",
}: ProjectTableProps) {
  return (
    <div className={styles.wrap}>
      <table
        className={`${styles.table} ${styles[size]} ${line ? styles.line : ""}`}
      >
        <caption className={styles.srOnly}>{caption}</caption>
        {headers && (
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={`${index}-${header}`} scope="col">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={`${row.label}-${index}`}
              className={row.line ? styles[`row-${row.line}`] : undefined}
            >
              <th scope="row">{row.label}</th>
              {row.cells.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
