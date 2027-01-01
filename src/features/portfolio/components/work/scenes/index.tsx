import type { ComponentType } from "react"

import { CamofeedScene } from "./camofeed"
import { ChroniclesScene } from "./chronicles"
import { GovatsScene } from "./govats"
import { KnowledgeHubScene } from "./knowledge-hub"
import { PrathameshScene } from "./prathamesh"

/** What happens in front of the moon, for each project on the home page. */
export const SCENES: Record<string, ComponentType> = {
  camofeed: CamofeedScene,
  prathamesh: PrathameshScene,
  "knowledge-hub": KnowledgeHubScene,
  govats: GovatsScene,
  chronicles: ChroniclesScene,
}
