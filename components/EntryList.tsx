"use client";

export default function EntryList({
  entries,
  edit,
  remove,
}: any) {
  return (
    <div className="max-w-3xl space-y-6">
      {entries.map((entry: any) => (
        <div
          key={entry.id}
          className="bg-white rounded-2xl shadow-md border border-rose-100 p-6"
        >
          <h3 className="text-xl font-semibold text-neutral-900">
            {entry.title}
          </h3>

          <span className="inline-block text-xs px-2 py-1 rounded-full bg-rose-100 text-rose-700 font-medium mb-2">
            {entry.category}
          </span>

          <p className="text-neutral-800 mb-4 whitespace-pre-wrap">
            {entry.content}
          </p>

          <div className="flex gap-4 text-sm">
            <button
              onClick={() => edit(entry)}
              className="text-blue-600 hover:underline"
            >
              Edit
            </button>

            <button
              onClick={() => remove(entry.id)}
              className="text-red-500 hover:underline"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
