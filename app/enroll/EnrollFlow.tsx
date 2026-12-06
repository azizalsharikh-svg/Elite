"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { groups, kwd, programs, seasons } from "@/lib/data";

type Child = {
  name: string;
  age: string;
  programId: string;
  groupId: string;
};

type Step = "season" | "group" | "child" | "review" | "done";
const order: Step[] = ["season", "group", "child", "review", "done"];

const SIBLING_DISCOUNT = 0.1;

const emptyChild = (programId = ""): Child => ({ name: "", age: "", programId, groupId: "" });

export function EnrollFlow({
  initialSeason,
  initialProgram,
}: {
  initialSeason?: string;
  initialProgram?: string;
}) {
  const validSeason = seasons.find((s) => s.id === initialSeason && s.open)?.id ?? "";
  const validProgram = programs.find((p) => p.id === initialProgram)?.id ?? "";

  const [step, setStep] = useState<Step>(validSeason ? "group" : "season");
  const [seasonId, setSeasonId] = useState(validSeason);
  const [children, setChildren] = useState<Child[]>([]);
  const [draft, setDraft] = useState<Child>(emptyChild(validProgram));
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [phone, setPhone] = useState("");
  const [declineDemo, setDeclineDemo] = useState(false);
  const [paying, setPaying] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const season = seasons.find((s) => s.id === seasonId);
  const progress = ((order.indexOf(step) + 1) / order.length) * 100;

  // ---- Validation (errors name the fix, not the fault) ----
  const ageNum = Number(draft.age);
  const program = programs.find((p) => p.id === draft.programId);
  const errors = {
    name: draft.name.trim() ? "" : "Add a first name",
    age:
      draft.age && Number.isInteger(ageNum) && ageNum >= 3 && ageNum <= 12
        ? program && (ageNum < program.minAge || ageNum > program.maxAge)
          ? `${program.name} is for ${program.ages.toLowerCase()}`
          : ""
        : "Ages 3 to 12",
    phone: /^[2569]\d{7}$/.test(phone) ? "" : "8-digit Kuwaiti number",
  };

  // ---- Totals ----
  const lines = useMemo(
    () =>
      children.map((c, i) => {
        const p = programs.find((x) => x.id === c.programId)!;
        return { child: c, program: p, price: p.price, discount: i > 0 ? p.price * SIBLING_DISCOUNT : 0 };
      }),
    [children],
  );
  const subtotal = lines.reduce((s, l) => s + l.price, 0);
  const savings = lines.reduce((s, l) => s + l.discount, 0);
  const total = subtotal - savings;

  const back = () => {
    const i = order.indexOf(step);
    if (step === "group" && children.length > 0) return setStep("review");
    if (i > 0) setStep(order[i - 1]);
  };

  const addChild = () => {
    setTouched({ name: true, age: true });
    if (errors.name || errors.age) return;
    setChildren((c) => [...c, { ...draft, name: draft.name.trim() }]);
    setDraft(emptyChild());
    setTouched({});
    setStep("review");
    setToast(`${draft.name.trim()} added.`);
  };

  const pay = () => {
    setTouched((t) => ({ ...t, phone: true }));
    if (errors.phone) return;
    setDeclined(false);
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      if (declineDemo) {
        setDeclined(true);
        return;
      }
      setStep("done");
    }, 1400);
  };

  // ---- Footer (one primary button per view) ----
  let foot: React.ReactNode = null;
  if (step === "season") {
    foot = (
      <button className="btn btn-primary btn-block" disabled={!seasonId} onClick={() => setStep("group")}>
        {season ? `Choose ${season.name}` : "Pick a season"}
      </button>
    );
  } else if (step === "group") {
    const ready = draft.programId && draft.groupId;
    foot = (
      <button className="btn btn-primary btn-block" disabled={!ready} onClick={() => setStep("child")}>
        {!draft.programId ? "Pick a program" : !draft.groupId ? "Pick a group" : "Continue"}
      </button>
    );
  } else if (step === "child") {
    foot = (
      <button className="btn btn-primary btn-block" onClick={addChild}>
        {draft.name.trim() ? `Add ${draft.name.trim()}` : "Add child"}
      </button>
    );
  } else if (step === "review") {
    foot = (
      <>
        <button className="btn btn-primary btn-block" onClick={pay} disabled={paying || children.length === 0}>
          {paying ? (
            <>
              <span className="spinner" /> Processing…
            </>
          ) : (
            `Pay ${kwd(total)}`
          )}
        </button>
        <p className="note">Demo payment. No card is charged.</p>
      </>
    );
  }

  return (
    <div className="flow-page">
      <div className="flow" role="main">
        <div className="flow-head">
          {step !== "season" && step !== "done" ? (
            <button className="icon-btn" onClick={back} aria-label="Back">
              <Icon name="back" />
            </button>
          ) : (
            <span style={{ width: 44 }} />
          )}
          <span className="label">Enrollment</span>
          <Link className="icon-btn" href="/" aria-label="Close">
            <Icon name="close" />
          </Link>
        </div>
        <div className="flow-progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>

        {step === "season" && (
          <div className="flow-body" key="season">
            <span className="label">Step 1 of 4</span>
            <h1 className="heading-flow">Pick a season.</h1>
            <div className="options" role="radiogroup" aria-label="Season">
              {seasons.map((s) => (
                <button
                  key={s.id}
                  role="radio"
                  aria-checked={seasonId === s.id}
                  className={`option${seasonId === s.id ? " selected" : ""}${s.open ? "" : " sold-out"}`}
                  onClick={() => s.open && setSeasonId(s.id)}
                >
                  <span className="option-title">{s.name}</span>
                  <span className="option-sub num">
                    {s.dates} · {s.weeks}
                  </span>
                  {!s.open && <span className="option-price tag">Waitlist</span>}
                  <span className="check">{seasonId === s.id && <Icon name="check" />}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "group" && (
          <div className="flow-body" key="group">
            <span className="label">Step 2 of 4 · {season?.name}</span>
            <h1 className="heading-flow">Find their group.</h1>
            <div className="options" role="radiogroup" aria-label="Program">
              {programs.map((p) => (
                <button
                  key={p.id}
                  role="radio"
                  aria-checked={draft.programId === p.id}
                  className={`option${draft.programId === p.id ? " selected" : ""}`}
                  onClick={() => setDraft((d) => ({ ...d, programId: p.id }))}
                >
                  <span className="option-title">{p.name}</span>
                  <span className="option-sub">{p.ages}</span>
                  <span className="option-price">{kwd(p.price)}</span>
                  <span className="check">{draft.programId === p.id && <Icon name="check" />}</span>
                </button>
              ))}
            </div>

            <span className="label" style={{ marginTop: 12 }}>
              Time
            </span>
            <div className="segmented" role="group" aria-label="Time">
              {groups.map((g) => (
                <button
                  key={g.id}
                  aria-pressed={draft.groupId === g.id}
                  disabled={g.spots === 0}
                  style={g.spots === 0 ? { color: "var(--grey-d)", cursor: "not-allowed", textDecoration: "line-through" } : undefined}
                  onClick={() => setDraft((d) => ({ ...d, groupId: g.id }))}
                >
                  {g.time}
                </button>
              ))}
            </div>
            {draft.groupId && (
              <p className="muted" style={{ fontSize: 14 }}>
                {groups.find((g) => g.id === draft.groupId)!.spots} spots left.
              </p>
            )}
          </div>
        )}

        {step === "child" && (
          <div className="flow-body" key="child">
            <span className="label">Step 3 of 4</span>
            <h1 className="heading-flow">Who&apos;s swimming?</h1>

            <TextField
              id="name"
              label="First name"
              value={draft.name}
              autoComplete="given-name"
              error={touched.name ? errors.name : ""}
              onChange={(v) => setDraft((d) => ({ ...d, name: v }))}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
            />
            <TextField
              id="age"
              label="Age"
              value={draft.age}
              inputMode="numeric"
              error={touched.age ? errors.age : ""}
              onChange={(v) => setDraft((d) => ({ ...d, age: v.replace(/\D/g, "").slice(0, 2) }))}
              onBlur={() => setTouched((t) => ({ ...t, age: true }))}
            />
          </div>
        )}

        {step === "review" && (
          <div className="flow-body" key="review">
            <span className="label">Step 4 of 4 · {season?.name}</span>
            <h1 className="heading-flow">Check and pay.</h1>

            {lines.map((l, i) => {
              const g = groups.find((x) => x.id === l.child.groupId)!;
              return (
                <div className="child-card" key={i}>
                  <span className="avatar">{l.child.name[0]?.toUpperCase()}</span>
                  <div>
                    <div>
                      <span className="name">{l.child.name}</span>{" "}
                      <span className="muted">· {l.child.age}</span>
                    </div>
                    <div className="meta">
                      {l.program.name} · {g.name} {g.time}
                      <br />
                      {season?.name} · {season?.weeks}
                    </div>
                  </div>
                  <div>
                    <div className="price">{l.price.toFixed(3)}</div>
                    <button onClick={() => setChildren((c) => c.filter((_, j) => j !== i))}>Remove</button>
                  </div>
                </div>
              );
            })}

            <button
              className="btn btn-block"
              style={{ borderStyle: "dashed", justifyContent: "flex-start" }}
              onClick={() => {
                setDraft(emptyChild());
                setStep("group");
              }}
            >
              <Icon name="plus" /> Add another child
            </button>
            {children.length === 1 && (
              <p className="muted" style={{ fontSize: 14 }}>
                Siblings save 10%.
              </p>
            )}

            <TextField
              id="phone"
              label="Parent mobile"
              value={phone}
              inputMode="tel"
              autoComplete="tel-national"
              prefix="+965"
              error={touched.phone ? errors.phone : ""}
              onChange={(v) => setPhone(v.replace(/\D/g, "").slice(0, 8))}
              onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
            />

            <label className="toggle">
              <span>Decline next payment (demo)</span>
              <input type="checkbox" checked={declineDemo} onChange={(e) => setDeclineDemo(e.target.checked)} />
            </label>

            {declined && (
              <div className="notice-danger" role="alert">
                Your card was declined. You haven&apos;t been charged. Turn off the demo switch and try again.
              </div>
            )}

            {children.length > 0 && (
              <div className="totals">
                <div className="totals-row">
                  <span>Subtotal</span>
                  <span className="num">{kwd(subtotal)}</span>
                </div>
                {savings > 0 && (
                  <div className="totals-row saving">
                    <span>Sibling saving</span>
                    <span className="num">−{kwd(savings)}</span>
                  </div>
                )}
                <div className="totals-row totals-total">
                  <span className="label">Total</span>
                  <strong>{kwd(total)}</strong>
                </div>
              </div>
            )}
          </div>
        )}

        {step === "done" && (
          <div className="success" key="done">
            <span className="success-tick">
              <Icon name="check" />
            </span>
            <span className="label">Payment received</span>
            <h1 className="heading-flow" style={{ fontSize: "clamp(40px, 7vw, 64px)" }}>
              See you
              <br />
              in the water.
            </h1>
            <p className="muted">
              {children.map((c) => c.name).join(" and ")} {children.length > 1 ? "are" : "is"} in for {season?.name}.
              Your receipt is on its way to +965 {phone}.
            </p>
            <div>
              <Link href="/" className="btn btn-primary">
                Back to home
              </Link>
            </div>
          </div>
        )}

        {foot && <div className="flow-foot">{foot}</div>}
      </div>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

function TextField({
  id,
  label,
  value,
  error,
  onChange,
  onBlur,
  inputMode,
  autoComplete,
  prefix,
}: {
  id: string;
  label: string;
  value: string;
  error: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  prefix?: string;
}) {
  const valid = value !== "" && !error;
  return (
    <div className={`field${error ? " invalid" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className="field-control" dir={prefix ? "ltr" : undefined}>
        {prefix && (
          <span
            style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--grey-d)" }}
          >
            {prefix}
          </span>
        )}
        <input
          id={id}
          value={value}
          inputMode={inputMode}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          style={prefix ? { paddingLeft: 64 } : undefined}
        />
        {valid && (
          <span className="valid-mark" aria-hidden="true">
            <Icon name="check" />
          </span>
        )}
      </div>
      {error && (
        <span className="field-error" id={`${id}-err`}>
          {error}
        </span>
      )}
    </div>
  );
}
