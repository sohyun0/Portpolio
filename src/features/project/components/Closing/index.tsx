import styles from "./style.module.css";
type ClosingProps = { children: string };
export function Closing({ children }: ClosingProps) {
  return <p className={`${styles.closing} type-body-l`}>{children}</p>;
}
