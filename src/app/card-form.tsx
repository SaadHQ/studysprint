"use client";

import { useActionState } from "react";
import { createCardAction, type CreateCardActionState } from "./actions";

const initialState: CreateCardActionState = { status: "idle" };

export function CardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(createCardAction, initialState);
  const fieldErrors = state.status === "error" ? state.fieldErrors : undefined;

  return (
    <form action={formAction} className="deck-form">
      <input type="hidden" name="deckId" value={deckId} />
      <label htmlFor="card-front">Question</label>
      <textarea
        id="card-front"
        name="front"
        maxLength={200}
        required
        aria-describedby={fieldErrors?.front ? "card-front-error" : undefined}
        aria-invalid={fieldErrors?.front ? true : undefined}
      />
      {fieldErrors?.front && <p className="form-message error" id="card-front-error" role="alert">{fieldErrors.front}</p>}

      <label htmlFor="card-back">Answer</label>
      <textarea
        id="card-back"
        name="back"
        maxLength={200}
        required
        aria-describedby={fieldErrors?.back ? "card-back-error" : undefined}
        aria-invalid={fieldErrors?.back ? true : undefined}
      />
      {fieldErrors?.back && <p className="form-message error" id="card-back-error" role="alert">{fieldErrors.back}</p>}

      {state.status === "error" && state.message && (
        <p className="form-message error" role="alert">{state.message}</p>
      )}
      {state.status === "success" && (
        <p className="form-message success" role="status">{state.message}</p>
      )}
      <button type="submit" disabled={pending}>{pending ? "Saving…" : "Add card"}</button>
    </form>
  );
}
