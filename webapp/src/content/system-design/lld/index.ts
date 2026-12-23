import type { LldDesign, LldInput } from "../../../lib/sd-types";
import { atm } from "./atm.ts";
import { parkingLot } from "./parking-lot.ts";
import { vendingMachine } from "./vending-machine.ts";
import { elevator } from "./elevator.ts";
import { library } from "./library.ts";
import { chess } from "./chess.ts";
import { ludo } from "./ludo.ts";
import { blackjack } from "./blackjack.ts";
import { jigsawPuzzle } from "./jigsaw-puzzle.ts";
import { movieBooking } from "./movie-booking.ts";

export const lldInputs: LldInput[] = [
  atm,
  parkingLot,
  vendingMachine,
  elevator,
  library,
  chess,
  ludo,
  blackjack,
  jigsawPuzzle,
  movieBooking,
];

/** Parsed LLDs with schema defaults applied (the app never imports zod). */
export const llds: LldDesign[] = lldInputs.map((design) => {
  const input = design as LldInput;
  return {
    ...input,
    concepts: input.concepts ?? [],
    requirements: input.requirements ?? { functional: [], nonFunctional: [] },
    entities: input.entities.map((entity) => ({
      ...entity,
      kind: entity.kind ?? "class",
      fields: entity.fields ?? [],
      methods: entity.methods ?? [],
      relationships: entity.relationships ?? [],
    })),
    stateMachine: input.stateMachine
      ? { ...input.stateMachine, transitions: input.stateMachine.transitions ?? [] }
      : undefined,
    sequences: input.sequences ?? [],
    patterns: input.patterns ?? [],
    concurrency: input.concurrency ?? [],
    snippets: (input.snippets ?? []).map((snippet) => ({ ...snippet, language: snippet.language ?? "python" })),
    extensions: input.extensions ?? [],
  } as LldDesign;
});

const lldsBySlug = new Map(llds.map((design) => [design.slug, design]));

export function getLld(slug: string): LldDesign | undefined {
  return lldsBySlug.get(slug);
}
