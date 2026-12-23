import type { CSSProperties } from "react";
import { getConcept } from "../../content/system-design";
import { difficultyLabels, systemCategoryLabels, type SystemCategory } from "../../lib/sd-constants";
import { systemCategoryVar } from "../../lib/sd-resolve";
import type { SystemMeta } from "../../lib/sd-types";
import { sdHash } from "../../lib/sd-url";
import { Icon } from "../Icon";
import { SdSketch } from "./SdSketch";

/** One catalogue card: sketch, identity chip, name, tagline, concepts and counts. */
export function SdSystemCard({ meta, visited }: { meta: SystemMeta; visited: boolean }) {
  const category = meta.category as SystemCategory;
  return (
    <a
      className="sd-card"
      href={sdHash({ kind: "sd", view: "system", slug: meta.slug })}
      style={{ "--cat": systemCategoryVar(category) } as CSSProperties}
    >
      <span className="sd-card__sketch" aria-hidden>
        <SdSketch sketch={meta.sketch} />
      </span>
      {visited && (
        <span className="sd-card__tick" role="img" aria-label="Visited">
          <Icon name="check" />
        </span>
      )}
      <span className="sd-card__body">
        <span className="sd-card__cat">
          <span className="sd-dot" aria-hidden />
          {systemCategoryLabels[category]}
        </span>
        <span className="sd-card__name">{meta.name}</span>
        <span className="sd-card__tagline">{meta.tagline}</span>
        {meta.concepts.length > 0 && (
          <span className="sd-card__concepts">
            {meta.concepts
              .slice(0, 3)
              .map((slug) => getConcept(slug)?.name ?? slug)
              .join(" · ")}
            {meta.concepts.length > 3 && <span> +{meta.concepts.length - 3}</span>}
          </span>
        )}
        <span className="sd-card__foot">
          <span>
            {meta.counts.nodes} components · {meta.counts.flows} flows
          </span>
          <span className={`sd-level sd-level--${meta.difficulty}`}>
            <span className="sd-level__dot" aria-hidden />L{meta.difficulty} {difficultyLabels[meta.difficulty]}
          </span>
        </span>
      </span>
    </a>
  );
}
