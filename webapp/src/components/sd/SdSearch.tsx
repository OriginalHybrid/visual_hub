import type { CSSProperties, ReactNode } from "react";
import { Layers } from "lucide-react";
import { catalogStats, getComponentKind, getConcept, systemMeta } from "../../content/system-design";
import { llds } from "../../content/system-design/lld";
import type { ConceptFamily } from "../../lib/sd-constants";
import type { Route } from "../../lib/hooks";
import { useSdVisited } from "../../lib/sd-progress";
import { categoryVar, conceptFamilyVar, systemCategoryVar } from "../../lib/sd-resolve";
import { getSdSearchItems, sdSearchSections } from "../../lib/sd-search";
import { parseSdHash } from "../../lib/sd-url";
import { FinderShell, type FinderSection } from "../SearchDialog";
import { FamilyGlyph, KindGlyph, SystemGlyph } from "./sd-icons";

/** Ctrl+K finder for System Design, reusing the shared finder shell. */
export function SdSearch({
  open,
  onClose,
  navigate,
}: {
  open: boolean;
  onClose: () => void;
  navigate: (route: Route) => void;
}) {
  const visited = useSdVisited();

  const sectionsFor = (query: string): FinderSection[] =>
    sdSearchSections(getSdSearchItems(), query, visited).map((section) => ({
      key: section.key,
      title: section.title,
      items: section.items.map((item) => {
        let tile: ReactNode;
        let tileStyle: CSSProperties | undefined;

        if (item.kind === "system") {
          const meta = systemMeta(item.refId);
          tile = <SystemGlyph slug={item.refId} size={16} />;
          tileStyle = { "--cat": systemCategoryVar(meta?.category) } as CSSProperties;
        } else if (item.kind === "component") {
          const kind = getComponentKind(item.refId);
          tile = <KindGlyph kindId={item.refId} size={15} />;
          tileStyle = { "--cat": categoryVar(kind?.category) } as CSSProperties;
        } else if (item.kind === "concept") {
          const concept = getConcept(item.refId);
          tile = <FamilyGlyph family={(concept?.family ?? "data") as ConceptFamily} size={16} />;
          tileStyle = { "--cat": conceptFamilyVar(concept?.family) } as CSSProperties;
        } else if (item.kind === "lld") {
          tile = <Layers size={15} />;
          tileStyle = { "--cat": "var(--sd-platform)" } as CSSProperties;
        } else {
          tile = <Layers size={15} />;
          tileStyle = { "--cat": "var(--accent-deep)" } as CSSProperties;
        }

        const flag =
          item.kind === "system" && visited.has(item.refId)
            ? "visited"
            : item.kind === "concept" && getConcept(item.refId)?.visual
              ? "interactive"
              : undefined;

        return {
          key: item.id,
          value: item.href,
          title: item.title,
          subtitle: item.subtitle,
          tile,
          tileClassName: "sd-finder-tile",
          tileStyle,
          titleExtra: flag ? <span className="sd-finder-flag">{flag}</span> : undefined,
          badge: item.badge ? <span className="finder__badge sd-finder-badge">{item.badge}</span> : undefined,
        };
      }),
    }));

  return (
    <FinderShell
      open={open}
      ariaLabel="Search System Design"
      placeholder="Search systems, components, concepts…"
      emptyTitle="No matches."
      emptyHint="Try a system, a service name like “kafka”, a concept or an LLD."
      sectionsFor={sectionsFor}
      onPick={(item) => {
        const route = parseSdHash(item.value);
        if (route) navigate(route);
      }}
      onClose={onClose}
      footerText={`${catalogStats.systems} systems · ${catalogStats.components} components · ${catalogStats.concepts} concepts · ${llds.length} LLD`}
    />
  );
}
