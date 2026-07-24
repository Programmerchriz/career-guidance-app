import {
  saveAssessmentDraft,
} from "@/lib/assessment";

import type {
  AssessmentDraftData,
  AssessmentDraftPayload,
} from "@/types/assessment";

type SaveSuccessHandler = (
  result: AssessmentDraftData,
) => void;

type SaveErrorHandler = (
  error: unknown,
) => void;

export class AssessmentSaveQueue {
  private pendingSnapshot:
    | AssessmentDraftPayload
    | null = null;

  private isProcessing = false;

  private isStopped = false;

  private idleResolvers: Array<
    () => void
  > = [];

  constructor(
    private readonly onSuccess?:
      SaveSuccessHandler,

    private readonly onError?:
      SaveErrorHandler,
  ) {}

  enqueue(
    snapshot:
      AssessmentDraftPayload,
  ) {
    if (this.isStopped) {
      return;
    }

    /*
     * Keep only the newest complete pending
     * snapshot.
     */
    this.pendingSnapshot =
      snapshot;

    void this.process();
  }

  clear() {
    this.pendingSnapshot =
      null;

    this.resolveIdleWaitersIfNeeded();
  }

  async flush(): Promise<void> {
    if (
      !this.isProcessing &&
      !this.pendingSnapshot
    ) {
      return;
    }

    await new Promise<void>(
      (resolve) => {
        this.idleResolvers.push(
          resolve,
        );
      },
    );
  }

  stop() {
    this.isStopped = true;
    this.pendingSnapshot = null;

    this.resolveAllIdleWaiters();
  }

  private async process() {
    if (
      this.isProcessing ||
      this.isStopped
    ) {
      return;
    }

    this.isProcessing = true;

    try {
      while (
        this.pendingSnapshot &&
        !this.isStopped
      ) {
        const snapshot =
          this.pendingSnapshot;

        this.pendingSnapshot =
          null;

        try {
          const response =
            await saveAssessmentDraft(
              snapshot,
            );

          if (!this.isStopped) {
            this.onSuccess?.(
              response,
            );
          }
        } catch (error) {
          if (!this.isStopped) {
            this.onError?.(
              error,
            );
          }
        }
      }
    } finally {
      this.isProcessing = false;

      if (
        this.pendingSnapshot &&
        !this.isStopped
      ) {
        void this.process();
      } else {
        this.resolveAllIdleWaiters();
      }
    }
  }

  private resolveIdleWaitersIfNeeded() {
    if (
      this.isProcessing ||
      this.pendingSnapshot
    ) {
      return;
    }

    this.resolveAllIdleWaiters();
  }

  private resolveAllIdleWaiters() {
    const resolvers =
      this.idleResolvers;

    this.idleResolvers = [];

    for (const resolve of resolvers) {
      resolve();
    }
  }
}