"use client";

export default function EntryForm({
  title,
  content,
  category,
  setTitle,
  setContent,
  setCategory,
  save,
}: any) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-rose-100 p-6 mb-8 max-w-3xl">
      <h2 className="text-lg font-semibold mb-4 text-neutral-900">
        Add Something
      </h2>

      <input
        className="w-full mb-3"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        className="w-full mb-3"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        <option value="Recipes">Recipes</option>
        <option value="Parenting">Parenting</option>
        <option value="Spiritual">Spiritual</option>
        <option value="Life Lessons">Life Lessons</option>
        <option value="Health">Health</option>
      </select>

      <textarea
        className="w-full mb-4 h-28"
        placeholder="Write here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div className="flex justify-end">
        <button
          onClick={save}
          className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-xl shadow-md"
        >
          Save Entry
        </button>
      </div>
    </div>
  );
}
