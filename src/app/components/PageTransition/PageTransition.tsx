"use client";
import { Component, ViewTransition } from "react";
import { PAGE_MARK_TRANSITION } from "@/constants/transitions";
import { useCurrentPath } from "@/contexts/CurrentPathContext";
import { rememberScroll } from "@/utils/historyTransition";
import { leavePage } from "@/utils/pageEffect";

import styles from "./PageTransition.module.scss";

type LeavingProps = { path: string; page: string; children: React.ReactNode };

/** A class: hooks have no moment just before the old page is replaced. */
class Leaving extends Component<LeavingProps> {
  getSnapshotBeforeUpdate(previous: LeavingProps) {
    if (previous.path !== this.props.path) {
      rememberScroll();
      leavePage(previous.page !== this.props.page);
    }
    return null;
  }
  // React wants it beside the method above
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}

/**
 * The old page gives way to the new one, uncovered by a scan line (see
 * utils/pageChange.ts for the exceptions); the top bar and the page header stay.
 * All services of the offer count as one page here: between them only the text of the
 * service changes (see the page of a service).
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const path = useCurrentPath();
  const page = path.startsWith("/oferta/") ? "/oferta" : path;

  return (
    <Leaving path={path} page={page}>
      <ViewTransition
        key={page}
        enter="page page-in"
        exit="page page-out"
        default="none"
      >
        {/* measured by utils/pageEffect.ts */}
        <div data-page>{children}</div>
      </ViewTransition>
      {/* empty: during a change its snapshot is drawn as the scan line or the ring */}
      <div
        className={styles.mark}
        style={{ viewTransitionName: PAGE_MARK_TRANSITION }}
        aria-hidden="true"
      />
    </Leaving>
  );
}
