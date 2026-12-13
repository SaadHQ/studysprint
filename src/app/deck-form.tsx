"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckActionState } from "./actions";

const initialState: CreateDeckActionState = { status: "idle" };

export function DeckForm() {
  const [state, formAction, pending] = useActionState(
    createDeckAction,
    initialState,
  );

  return (
    <form action={formAction} className="deck-form">
      <label htmlFor="deck-title">Deck name</label>
      <div className="deck-form-row">
        <input
          id="deck-title"
          name="title"
          type="text"
          maxLength={100}
          placeholder="e.g. Biology 101"
          aria-describedby={state.status === "error" && state.fieldError ? "title-error" : undefined}
          aria-invalid={state.status === "error" && state.fieldError ? true : undefined}
          required
        />
        <button type="submit" disabled={pending}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.status === "error" && state.fieldError && (
        <p className="form-message error" id="title-error" role="alert">
          {state.fieldError}
        </p>
      )}
      {state.status === "error" && state.message && (
        <p className="form-message error" role="alert">
          {state.message}
        </p>
      )}
      {state.status === "success" && (
        <p className="form-message success" role="status">
          {state.message}
        </p>
      )}
    </form>
  );
}
