import { WORK } from "../../data/work"
import { CaseOpener } from "./case-opener"
import { MoreBuilds } from "./more-builds"
import { WorkDialogLoader } from "./work-dialog-loader"
import { WorkList } from "./work-list"

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="page-container scroll-mt-(--header-height)"
    >
      <WorkList
        projects={WORK.map((work) => ({
          kind: work.kind,
          card: <CaseOpener key={work.id} work={work} />,
        }))}
      />
      <MoreBuilds />
      <WorkDialogLoader />
    </section>
  )
}
