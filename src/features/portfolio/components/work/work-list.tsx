import { WORK } from "../../data/work"
import { CaseOpener } from "./case-opener"
import { WorkDialogLoader } from "./work-dialog-loader"

/** The six cases in normal scroll, and the one dialog they all open. */
export function WorkList() {
  return (
    <div className="mb-5 grid gap-5 md:mb-7 md:gap-7 xl:gap-8">
      {WORK.map((work, index) => (
        <CaseOpener
          key={work.id}
          work={work}
          number={index + 1}
          total={WORK.length}
        />
      ))}
      <WorkDialogLoader />
    </div>
  )
}
