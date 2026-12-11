"use client";

import { useMemo, useState } from "react";

import { Button } from "@/shared/components/Button";
import { Icon } from "@/shared/components/Icon";
import { TabFilter } from "@/shared/components/TabFilter";
import { TabSearch } from "@/shared/components/TabSearch";

import { archiveProjects, selectedProjects } from "../../constants";
import { ArchiveCard } from "../ArchiveCard";
import styles from "./style.module.css";

const categories = [
  "전체",
  "디자인 시스템",
  "업무 시스템",
  "AI·상담",
  "교육",
  "커머스",
  "브랜드·기업",
  "커뮤니티",
  "기타",
  "실무 프로젝트",
  "팀 프로젝트",
];
const initialCount = 16;

export function ProjectArchive() {
  const [category, setCategory] = useState("전체");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const results = useMemo(
    () =>
      archiveProjects.filter((project) => {
        const badge = "badge" in project ? project.badge : "";
        const matchesCategory =
          category === "전체" ||
          (category === "팀 프로젝트"
            ? badge === "팀 프로젝트"
            : category === "실무 프로젝트"
              ? badge !== "팀 프로젝트"
              : project.category.includes(category));
        return (
          matchesCategory &&
          `${project.title} ${project.description} ${project.category} ${badge}`
            .toLocaleLowerCase()
            .includes(query.trim().toLocaleLowerCase())
        );
      }),
    [category, query],
  );
  const visible = expanded ? results : results.slice(0, initialCount);
  return (
    <div className={styles.archive}>
      <TabFilter
        label="프로젝트 분류"
        options={categories.map((value) => ({ value, label: value }))}
        value={category}
        onChange={(value) => {
          setCategory(value);
          setExpanded(false);
        }}
      />
      <TabSearch
        count={results.length}
        label={category}
        searchLabel="프로젝트 검색"
        searchProps={{
          value: query,
          placeholder: "프로젝트 검색",
          onChange: (event) => {
            setQuery(event.target.value);
            setExpanded(false);
          },
        }}
        onSubmit={(event) => event.preventDefault()}
      />
      <p className={styles.srOnly} role="status">
        검색 결과 {results.length}개
      </p>
      {visible.length ? (
        <div className={styles.grid}>
          {visible.map((project) => (
            <div key={project.title} data-home-reveal>
              <ArchiveCard
                {...project}
                href={
                  selectedProjects.find((item) => item.title === project.title)
                    ?.href ?? `/projects/${project.title}`
                }
              />
            </div>
          ))}
        </div>
      ) : (
        <p className={styles.empty}>검색 결과가 없습니다.</p>
      )}
      {results.length > 0 && (
        <p
          className={`${styles.progress} type-subheading-xs`}
          aria-live="polite"
          aria-atomic="true"
        >
          <span aria-hidden="true">
            {visible.length} / {results.length}
          </span>
          <span className={styles.srOnly}>
            {results.length}개 중 {visible.length}개 표시
          </span>
        </p>
      )}
      {results.length > initialCount && (
        <div className={styles.more}>
          <Button
            color="gray"
            icon={
              <Icon name={expanded ? "arrow-up" : "arrow-down"} size="sm" />
            }
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "프로젝트 접기" : "프로젝트 더보기"}
          </Button>
        </div>
      )}
    </div>
  );
}
