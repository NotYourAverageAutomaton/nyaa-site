// bridge-actions.js: the three reads this site shares with other agent sites. The organiser's bridge page loads it in a hidden frame here.
// They are the page's own reads (site-actions.js): a fixed list of 13 pages that are public anyway, so every site may call them.
// Nothing here writes, and no key, visitor text or cookie of the caller reaches this site.
import { SiteActions } from "../site-actions.js";

export function registerActions(actions) {
  for (const read of [SiteActions.listExperimentsAction(), SiteActions.readSitePageAction(), SiteActions.searchSiteAction()]) {
    actions.register({ ...read, availability: "bridge", callerOrigins: ["*"] });
  }
}
