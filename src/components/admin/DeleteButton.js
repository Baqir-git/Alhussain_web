"use client";

// Small client wrapper around a Server Action so we can require a
// confirm() before the delete actually fires — a bare <form action=...>
// button with no client code would delete on the first click with no
// way to catch a mis-click.
export default function DeleteButton({ action, id, label = "Delete" }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Delete this item? This can't be undone.")) {
          e.preventDefault();
        }
      }}
      className="inline"
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="text-red-600 hover:underline">
        {label}
      </button>
    </form>
  );
}
