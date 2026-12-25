"use client";
import { startTransition, useActionState, useEffect, useRef } from "react";
import type { Result } from "@/lib/input";

type Props = {
  action: (s: Result, fd: FormData) => Promise<Result>;
  children?: React.ReactNode;
  submit?: React.ReactNode;
  submitClass?: string;
  submitProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  className?: string;
  hidden?: Record<string, string | number>;
  confirm?: string;
  reset?: boolean;
};
/** Form gọi server action, hiện lỗi hoặc thông báo. Gửi qua onSubmit để giữ nội dung đã nhập khi có lỗi. */
export function ActionForm({ action, children, submit, submitClass = "btn", submitProps, className = "form", hidden = {}, confirm, reset }: Props) {
  const [state, run, busy] = useActionState(action, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok && reset) ref.current?.reset();
  }, [state, reset]);
  return (
    <form
      ref={ref} action={run} className={className}
      onSubmit={(e) => {
        e.preventDefault();
        if (busy || (confirm && !window.confirm(confirm))) return;
        const fd = new FormData(e.currentTarget, (e.nativeEvent as SubmitEvent).submitter);
        startTransition(() => run(fd));
      }}
    >
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      {children}
      {submit && <button className={submitClass} aria-disabled={busy} {...submitProps}>{submit}</button>}
      {state?.error && <p className="msg bad" role="alert">{state.error}</p>}
      {state?.ok && <p className="msg good" role="status">{state.ok}</p>}
    </form>
  );
}
