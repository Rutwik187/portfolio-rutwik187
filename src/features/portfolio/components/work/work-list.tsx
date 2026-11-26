import { WORK } from "../../data/work"
import { CaseOpener } from "./case-opener"
import { WorkDialogLoader } from "./work-dialog-loader"

/** The six cases in normal scroll, and the one dialog they all open. */
export function WorkList() {
  return (
    <div>
      {WORK.map((work, index) => (
        <CaseOpener key={work.id} work={work} index={index} />
      ))}
      <WorkDialogLoader />
    </div>
  )
}
