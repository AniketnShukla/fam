// // // // // // "use client";

// // // // // // import { useEffect, useState } from "react";
// // // // // // import { supabase } from "../lib/supabase";
// // // // // // import { useRouter } from "next/navigation";

// // // // // // export default function Home() {
// // // // // //   const [entries, setEntries] = useState<any[]>([]);
// // // // // //   const [title, setTitle] = useState("");
// // // // // //   const [content, setContent] = useState("");
// // // // // //   const [category, setCategory] = useState("");
// // // // // //   const [search, setSearch] = useState("");
// // // // // //   const router = useRouter();

// // // // // //   const [editingId, setEditingId] = useState<string | null>(null);
// // // // // //   useEffect(() => {
// // // // // //     checkUser();
// // // // // //   }, []);

// // // // // //   useEffect(() => {
// // // // // //     loadEntries();
// // // // // //   }, [search]);

// // // // // //   async function updateEntry(id: string) {
// // // // // //   await supabase
// // // // // //     .from("entries")
// // // // // //     .update({ title, content, category })
// // // // // //     .eq("id", id);

// // // // // //   setEditingId(null);
// // // // // //   setTitle("");
// // // // // //   setContent("");
// // // // // //   setCategory("");
// // // // // //   loadEntries();
// // // // // // }
// // // // // // async function deleteEntry(id: string) {
// // // // // //   const confirmDelete = confirm("Delete this entry?");
// // // // // //   if (!confirmDelete) return;

// // // // // //   await supabase.from("entries").delete().eq("id", id);
// // // // // //   loadEntries();
// // // // // // }
// // // // // //   async function checkUser() {
// // // // // //     const { data } = await supabase.auth.getUser();
// // // // // //     if (!data.user) {
// // // // // //       router.push("/login");
// // // // // //     } else {
// // // // // //       loadEntries();
// // // // // //     }
// // // // // //   }

// // // // // //   async function loadEntries() {
// // // // // //     let query = supabase
// // // // // //       .from("entries")
// // // // // //       .select("*")
// // // // // //       .order("created_at", { ascending: false });

// // // // // //     if (search) {
// // // // // //       query = supabase
// // // // // //         .from("entries")
// // // // // //         .select("*")
// // // // // //         .textSearch("content", search);
// // // // // //     }

// // // // // //     const { data } = await query;
// // // // // //     setEntries(data || []);
// // // // // //   }

// // // // // //   async function addEntry() {
// // // // // //     if (!title || !content || !category) return;

// // // // // //     await supabase.from("entries").insert([
// // // // // //       { title, content, category },
// // // // // //     ]);

// // // // // //     setTitle("");
// // // // // //     setContent("");
// // // // // //     setCategory("");
// // // // // //     loadEntries();
// // // // // //   }

// // // // // //   async function logout() {
// // // // // //     await supabase.auth.signOut();
// // // // // //     router.push("/login");
// // // // // //   }
// // // // // // return (
// // // // // //   <div className="min-h-screen bg-rose-50 flex">

// // // // // //     {/* SIDEBAR */}
// // // // // //     <aside className="w-64 bg-white shadow-md p-6 hidden md:flex flex-col">
// // // // // //       <h2 className="text-xl font-semibold mb-8 text-rose-600">
// // // // // //         🌸 Family Home
// // // // // //       </h2>

// // // // // //       <nav className="space-y-3 text-sm">
// // // // // //         <button className="block text-left w-full px-3 py-2 rounded-lg hover:bg-rose-100">
// // // // // //           📝 Add Wisdom
// // // // // //         </button>
// // // // // //         <button className="block text-left w-full px-3 py-2 rounded-lg hover:bg-rose-100">
// // // // // //           🍲 Recipes
// // // // // //         </button>
// // // // // //         <button className="block text-left w-full px-3 py-2 rounded-lg hover:bg-rose-100">
// // // // // //           👨‍👩‍👧 Parenting
// // // // // //         </button>
// // // // // //         <button className="block text-left w-full px-3 py-2 rounded-lg hover:bg-rose-100">
// // // // // //           🕊 Spiritual
// // // // // //         </button>
// // // // // //         <button className="block text-left w-full px-3 py-2 rounded-lg hover:bg-rose-100">
// // // // // //           ⏰ Reminders
// // // // // //         </button>
// // // // // //         <button className="block text-left w-full px-3 py-2 rounded-lg hover:bg-rose-100">
// // // // // //           ⚙ Settings
// // // // // //         </button>
// // // // // //       </nav>

// // // // // //       <div className="mt-auto">
// // // // // //         <button
// // // // // //           onClick={logout}
// // // // // //           className="text-sm text-neutral-900 hover:text-neutral-900"
// // // // // //         >
// // // // // //           Logout
// // // // // //         </button>
// // // // // //       </div>
// // // // // //     </aside>

// // // // // //     {/* MAIN AREA */}
// // // // // //     <main className="flex-1 p-8">

// // // // // //       {/* HEADER */}
// // // // // //       <div className="mb-10">
// // // // // //         <h1 className="text-4xl font-semibold tracking-tight text-neutral-900">
// // // // // //           🌿 Family Wisdom
// // // // // //         </h1>
// // // // // //         {/* <p className="text-sm text-gray-600 mt-1"> */}
// // // // // //         <p className="text-base text-neutral-700 mt-2">
// // // // // //           A place to preserve memories and guidance.
// // // // // //         </p>
// // // // // //       </div>

// // // // // //       {/* ADD ENTRY */}
// // // // // //       <div className="bg-white rounded-xl shadow p-6 mb-8 max-w-3xl">
// // // // // //         <h2 className="text-lg font-semibold mb-4 text-neutral-900">
// // // // // //           Add Something
// // // // // //         </h2>

// // // // // //         <input
// // // // // //           className="w-full border border-gray-200 rounded-lg p-3 mb-3 focus:ring-2 focus:ring-rose-200"
// // // // // //           placeholder="Title"
// // // // // //           value={title}
// // // // // //           onChange={(e) => setTitle(e.target.value)}
// // // // // //         />

// // // // // //         <select
// // // // // //           className="w-full border border-gray-200 rounded-lg p-3 mb-3 focus:ring-2 focus:ring-rose-200"
// // // // // //           value={category}
// // // // // //           onChange={(e) => setCategory(e.target.value)}
// // // // // //         >
// // // // // //           <option value="">Select Category</option>
// // // // // //           <option value="Recipes">Recipes</option>
// // // // // //           <option value="Parenting">Parenting</option>
// // // // // //           <option value="Spiritual">Spiritual</option>
// // // // // //           <option value="Life Lessons">Life Lessons</option>
// // // // // //           <option value="Health">Health</option>
// // // // // //         </select>

// // // // // //         <textarea
// // // // // //           className="w-full border border-gray-200 rounded-lg p-3 mb-4 h-28 focus:ring-2 focus:ring-rose-200"
// // // // // //           placeholder="Write here..."
// // // // // //           value={content}
// // // // // //           onChange={(e) => setContent(e.target.value)}
// // // // // //         />

// // // // // //         <button
// // // // // //           onClick={editingId ? () => updateEntry(editingId) : addEntry}
// // // // // //           className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-lg transition"
// // // // // //         >
// // // // // //           {editingId ? "Update Entry" : "Save Entry"}
// // // // // //         </button>
// // // // // //       </div>

// // // // // //       {/* SEARCH */}
// // // // // //       <div className="max-w-3xl mb-6">
// // // // // //         <input
// // // // // //           className="w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-rose-200"
// // // // // //           placeholder="Search..."
// // // // // //           value={search}
// // // // // //           onChange={(e) => setSearch(e.target.value)}
// // // // // //         />
// // // // // //       </div>

// // // // // //       {/* ENTRIES */}
// // // // // //       <div className="max-w-3xl space-y-6">
// // // // // //         {entries.map((entry) => (
// // // // // //           <div
// // // // // //             key={entry.id}
// // // // // //             className="bg-white rounded-xl shadow p-6"
// // // // // //           >
// // // // // //             <h3 className="text-xl font-semibold text-neutral-900">
// // // // // //               {entry.title}
// // // // // //             </h3>

// // // // // //             <p className="text-sm text-rose-600 font-medium mb-2">
// // // // // //               {entry.category}
// // // // // //             </p>

// // // // // //             <p className="text-neutral-900 mb-4 whitespace-pre-wrap">
// // // // // //               {entry.content}
// // // // // //             </p>

// // // // // //             <div className="flex gap-4 text-sm">
// // // // // //               <button
// // // // // //                 onClick={() => {
// // // // // //                   setEditingId(entry.id);
// // // // // //                   setTitle(entry.title);
// // // // // //                   setContent(entry.content);
// // // // // //                   setCategory(entry.category);
// // // // // //                 }}
// // // // // //                 className="text-blue-600 hover:underline"
// // // // // //               >
// // // // // //                 Edit
// // // // // //               </button>

// // // // // //               <button
// // // // // //                 onClick={() => deleteEntry(entry.id)}
// // // // // //                 className="text-red-500 hover:underline"
// // // // // //               >
// // // // // //                 Delete
// // // // // //               </button>
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         ))}
// // // // // //       </div>

// // // // // //     </main>
// // // // // //   </div>
// // // // // // );

// // // // // // }

// // // // // "use client";

// // // // // import { useEffect, useState } from "react";
// // // // // import { supabase } from "../lib/supabase";
// // // // // import { useRouter } from "next/navigation";

// // // // // export default function Home() {
// // // // //   const [entries, setEntries] = useState<any[]>([]);
// // // // //   const [title, setTitle] = useState("");
// // // // //   const [content, setContent] = useState("");
// // // // //   const [category, setCategory] = useState("");
// // // // //   const [search, setSearch] = useState("");
// // // // //   const [editingId, setEditingId] = useState<string | null>(null);
// // // // //   const router = useRouter();

// // // // //   useEffect(() => {
// // // // //     const init = async () => {
// // // // //       const { data: { user } } = await supabase.auth.getUser();
// // // // //       if (!user) {
// // // // //         router.replace("/login");
// // // // //         return;
// // // // //       }
// // // // //       loadEntries();
// // // // //     };
// // // // //     init();
// // // // //   }, []);

// // // // //   async function loadEntries() {
// // // // //     const { data } = await supabase
// // // // //       .from("entries")
// // // // //       .select("*")
// // // // //       .order("created_at", { ascending: false });

// // // // //     setEntries(data || []);
// // // // //   }

// // // // //   async function addEntry() {
// // // // //     if (!title || !content || !category) return;

// // // // //     await supabase.from("entries").insert([
// // // // //       { title, content, category },
// // // // //     ]);

// // // // //     setTitle("");
// // // // //     setContent("");
// // // // //     setCategory("");
// // // // //     loadEntries();
// // // // //   }

// // // // //   async function updateEntry(id: string) {
// // // // //     await supabase
// // // // //       .from("entries")
// // // // //       .update({ title, content, category })
// // // // //       .eq("id", id);

// // // // //     setEditingId(null);
// // // // //     setTitle("");
// // // // //     setContent("");
// // // // //     setCategory("");
// // // // //     loadEntries();
// // // // //   }

// // // // //   async function deleteEntry(id: string) {
// // // // //     if (!confirm("Delete this entry?")) return;
// // // // //     await supabase.from("entries").delete().eq("id", id);
// // // // //     loadEntries();
// // // // //   }

// // // // //   async function logout() {
// // // // //     await supabase.auth.signOut();
// // // // //     router.replace("/login");
// // // // //   }

// // // // //   return (
// // // // //     <div className="min-h-screen bg-pink-100">

// // // // //       {/* TOP NAVBAR */}
// // // // //       <div className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 shadow-md flex justify-between items-center">
// // // // //         <h1 className="text-2xl font-bold tracking-wide">
// // // // //           💖 The Shukla Family Hub
// // // // //         </h1>
// // // // //         <button
// // // // //           onClick={logout}
// // // // //           className="bg-white text-pink-600 px-4 py-1 rounded-md font-semibold hover:bg-gray-100"
// // // // //         >
// // // // //           Logout
// // // // //         </button>
// // // // //       </div>

// // // // //       <div className="flex">

// // // // //         {/* SIDEBAR */}
// // // // //         <aside className="w-64 bg-white border-r border-pink-300 p-6 hidden md:block">
// // // // //           <h2 className="text-lg font-bold text-purple-600 mb-6">
// // // // //             🏠 Welcome Home
// // // // //           </h2>

// // // // //           <nav className="space-y-3 text-sm">
// // // // //             <button className="block w-full text-left px-3 py-2 rounded-md hover:bg-pink-200 font-semibold">
// // // // //               📝 Add Wisdom
// // // // //             </button>
// // // // //             <button className="block w-full text-left px-3 py-2 rounded-md hover:bg-pink-200">
// // // // //               🍲 Recipes
// // // // //             </button>
// // // // //             <button className="block w-full text-left px-3 py-2 rounded-md hover:bg-pink-200">
// // // // //               👨‍👩‍👧 Parenting
// // // // //             </button>
// // // // //             <button className="block w-full text-left px-3 py-2 rounded-md hover:bg-pink-200">
// // // // //               🌼 Spiritual
// // // // //             </button>
// // // // //             <button className="block w-full text-left px-3 py-2 rounded-md hover:bg-pink-200">
// // // // //               ⏰ Reminders
// // // // //             </button>
// // // // //           </nav>
// // // // //         </aside>

// // // // //         {/* MAIN CONTENT */}
// // // // //         <main className="flex-1 p-8">

// // // // //           {/* WELCOME SECTION */}
// // // // //           <div className="bg-white border-2 border-pink-300 rounded-lg p-6 mb-8 shadow-sm">
// // // // //             <h2 className="text-2xl font-bold text-purple-700 mb-2">
// // // // //               Welcome Back 💐
// // // // //             </h2>
// // // // //             <p className="text-gray-700">
// // // // //               This is your family's digital home. Share wisdom,
// // // // //               recipes, traditions, and memories.
// // // // //             </p>
// // // // //           </div>

// // // // //           {/* ADD ENTRY */}
// // // // //           <div className="bg-white border-2 border-purple-300 rounded-lg p-6 mb-8 shadow-sm max-w-3xl">
// // // // //             <h3 className="text-lg font-bold text-pink-600 mb-4">
// // // // //               Add Something New
// // // // //             </h3>

// // // // //             <input
// // // // //               className="w-full border border-gray-300 rounded-md p-2 mb-3"
// // // // //               placeholder="Title"
// // // // //               value={title}
// // // // //               onChange={(e) => setTitle(e.target.value)}
// // // // //             />

// // // // //             <select
// // // // //               className="w-full border border-gray-300 rounded-md p-2 mb-3"
// // // // //               value={category}
// // // // //               onChange={(e) => setCategory(e.target.value)}
// // // // //             >
// // // // //               <option value="">Select Category</option>
// // // // //               <option value="Recipes">Recipes</option>
// // // // //               <option value="Parenting">Parenting</option>
// // // // //               <option value="Spiritual">Spiritual</option>
// // // // //               <option value="Life Lessons">Life Lessons</option>
// // // // //               <option value="Health">Health</option>
// // // // //             </select>

// // // // //             <textarea
// // // // //               className="w-full border border-gray-300 rounded-md p-2 mb-4 h-28"
// // // // //               placeholder="Write here..."
// // // // //               value={content}
// // // // //               onChange={(e) => setContent(e.target.value)}
// // // // //             />

// // // // //             <button
// // // // //               onClick={editingId ? () => updateEntry(editingId) : addEntry}
// // // // //               className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-md font-semibold"
// // // // //             >
// // // // //               {editingId ? "Update Entry" : "Save Entry"}
// // // // //             </button>
// // // // //           </div>

// // // // //           {/* SEARCH */}
// // // // //           <div className="max-w-3xl mb-6">
// // // // //             <input
// // // // //               className="w-full border-2 border-pink-400 rounded-md p-2"
// // // // //               placeholder="Search..."
// // // // //               value={search}
// // // // //               onChange={(e) => setSearch(e.target.value)}
// // // // //             />
// // // // //           </div>

// // // // //           {/* ENTRIES */}
// // // // //           <div className="max-w-3xl space-y-6">
// // // // //             {entries.map((entry) => (
// // // // //               <div
// // // // //                 key={entry.id}
// // // // //                 className="bg-white border-2 border-purple-300 rounded-lg p-6 shadow-sm"
// // // // //               >
// // // // //                 <h3 className="text-xl font-bold text-purple-700">
// // // // //                   {entry.title}
// // // // //                 </h3>

// // // // //                 <p className="text-sm text-pink-600 font-semibold mb-2">
// // // // //                   {entry.category}
// // // // //                 </p>

// // // // //                 <p className="text-gray-800 mb-4 whitespace-pre-wrap">
// // // // //                   {entry.content}
// // // // //                 </p>

// // // // //                 <div className="flex gap-6 text-sm font-semibold">
// // // // //                   <button
// // // // //                     onClick={() => {
// // // // //                       setEditingId(entry.id);
// // // // //                       setTitle(entry.title);
// // // // //                       setContent(entry.content);
// // // // //                       setCategory(entry.category);
// // // // //                     }}
// // // // //                     className="text-blue-600 hover:underline"
// // // // //                   >
// // // // //                     Edit
// // // // //                   </button>

// // // // //                   <button
// // // // //                     onClick={() => deleteEntry(entry.id)}
// // // // //                     className="text-red-600 hover:underline"
// // // // //                   >
// // // // //                     Delete
// // // // //                   </button>
// // // // //                 </div>
// // // // //               </div>
// // // // //             ))}
// // // // //           </div>

// // // // //         </main>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // "use client";

// // // // import { useEffect, useState } from "react";
// // // // import { supabase } from "../lib/supabase";
// // // // import { useRouter } from "next/navigation";

// // // // type Theme = "pink" | "purple" | "orkut";

// // // // export default function Home() {
// // // //   const [entries, setEntries] = useState<any[]>([]);
// // // //   const [title, setTitle] = useState("");
// // // //   const [content, setContent] = useState("");
// // // //   const [category, setCategory] = useState("");
// // // //   const [search, setSearch] = useState("");
// // // //   const [editingId, setEditingId] = useState<string | null>(null);
// // // //   const [theme, setTheme] = useState<Theme>("pink");
// // // //   const router = useRouter();

// // // //   useEffect(() => {
// // // //     const savedTheme = localStorage.getItem("family-theme") as Theme;
// // // //     if (savedTheme) setTheme(savedTheme);
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     localStorage.setItem("family-theme", theme);
// // // //   }, [theme]);

// // // //   useEffect(() => {
// // // //     const init = async () => {
// // // //       const { data: { user } } = await supabase.auth.getUser();
// // // //       if (!user) {
// // // //         router.replace("/login");
// // // //         return;
// // // //       }
// // // //       loadEntries();
// // // //     };
// // // //     init();
// // // //   }, []);

// // // //   async function loadEntries() {
// // // //     const { data } = await supabase
// // // //       .from("entries")
// // // //       .select("*")
// // // //       .order("created_at", { ascending: false });

// // // //     setEntries(data || []);
// // // //   }

// // // //   async function addEntry() {
// // // //     if (!title || !content || !category) return;

// // // //     await supabase.from("entries").insert([
// // // //       { title, content, category },
// // // //     ]);

// // // //     setTitle("");
// // // //     setContent("");
// // // //     setCategory("");
// // // //     loadEntries();
// // // //   }

// // // //   async function updateEntry(id: string) {
// // // //     await supabase
// // // //       .from("entries")
// // // //       .update({ title, content, category })
// // // //       .eq("id", id);

// // // //     setEditingId(null);
// // // //     setTitle("");
// // // //     setContent("");
// // // //     setCategory("");
// // // //     loadEntries();
// // // //   }

// // // //   async function deleteEntry(id: string) {
// // // //     if (!confirm("Delete this entry?")) return;
// // // //     await supabase.from("entries").delete().eq("id", id);
// // // //     loadEntries();
// // // //   }

// // // //   async function logout() {
// // // //     await supabase.auth.signOut();
// // // //     router.replace("/login");
// // // //   }

// // // //   const themeStyles = {
// // // //     pink: {
// // // //       bg: "bg-pink-100",
// // // //       nav: "bg-gradient-to-r from-pink-600 to-purple-600",
// // // //       card: "bg-white border-2 border-pink-300",
// // // //       title: "text-purple-700",
// // // //     },
// // // //     purple: {
// // // //       bg: "bg-purple-100",
// // // //       nav: "bg-purple-700",
// // // //       card: "bg-white border-2 border-purple-300",
// // // //       title: "text-purple-800",
// // // //     },
// // // //     orkut: {
// // // //       bg: "bg-[#F4E8DA]",
// // // //       nav: "bg-[#7B4B2A]",
// // // //       card: "bg-white border-2 border-[#C2A385]",
// // // //       title: "text-[#3B2A1D]",
// // // //     },
// // // //   };

// // // //   const current = themeStyles[theme];

// // // //   return (
// // // //     <div className={`min-h-screen ${current.bg}`}>

// // // //       {/* NAVBAR */}
// // // //       <div className={`${current.nav} text-white px-8 py-4 shadow-md flex justify-between items-center`}>
// // // //         <h1 className="text-2xl font-bold tracking-wide">
// // // //           🏡 The Shukla Family
// // // //         </h1>

// // // //         <div className="flex items-center gap-4">
// // // //           <select
// // // //             value={theme}
// // // //             onChange={(e) => setTheme(e.target.value as Theme)}
// // // //             className="text-black rounded-md px-2 py-1"
// // // //           >
// // // //             <option value="pink">Pink</option>
// // // //             <option value="purple">Purple</option>
// // // //             <option value="orkut">Orkut Classic</option>
// // // //           </select>

// // // //           <button
// // // //             onClick={logout}
// // // //             className="bg-white text-black px-4 py-1 rounded-md font-semibold"
// // // //           >
// // // //             Logout
// // // //           </button>
// // // //         </div>
// // // //       </div>

// // // //       <main className="p-8 max-w-4xl mx-auto">

// // // //         {/* WELCOME */}
// // // //         <div className={`${current.card} rounded-lg p-6 mb-8 shadow-sm`}>
// // // //           <h2 className={`text-2xl font-bold mb-2 ${current.title}`}>
// // // //             Welcome Home 💐
// // // //           </h2>
// // // //           <p className="text-gray-700">
// // // //             A place to preserve our traditions, stories, recipes, and wisdom.
// // // //           </p>
// // // //         </div>

// // // //         {/* ADD ENTRY */}
// // // //         <div className={`${current.card} rounded-lg p-6 mb-8 shadow-sm`}>
// // // //           <h3 className={`text-lg font-bold mb-4 ${current.title}`}>
// // // //             Add Something New
// // // //           </h3>

// // // //           <input
// // // //             className="w-full border border-gray-300 rounded-md p-2 mb-3"
// // // //             placeholder="Title"
// // // //             value={title}
// // // //             onChange={(e) => setTitle(e.target.value)}
// // // //           />

// // // //           <select
// // // //             className="w-full border border-gray-300 rounded-md p-2 mb-3"
// // // //             value={category}
// // // //             onChange={(e) => setCategory(e.target.value)}
// // // //           >
// // // //             <option value="">Select Category</option>
// // // //             <option value="Recipes">Recipes</option>
// // // //             <option value="Parenting">Parenting</option>
// // // //             <option value="Spiritual">Spiritual</option>
// // // //             <option value="Life Lessons">Life Lessons</option>
// // // //             <option value="Health">Health</option>
// // // //           </select>

// // // //           <textarea
// // // //             className="w-full border border-gray-300 rounded-md p-2 mb-4 h-28"
// // // //             placeholder="Write here..."
// // // //             value={content}
// // // //             onChange={(e) => setContent(e.target.value)}
// // // //           />

// // // //           <button
// // // //             onClick={editingId ? () => updateEntry(editingId) : addEntry}
// // // //             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-semibold"
// // // //           >
// // // //             {editingId ? "Update Entry" : "Save Entry"}
// // // //           </button>
// // // //         </div>

// // // //         {/* ENTRIES */}
// // // //         <div className="space-y-6">
// // // //           {entries.map((entry) => (
// // // //             <div
// // // //               key={entry.id}
// // // //               className={`${current.card} rounded-lg p-6 shadow-sm`}
// // // //             >
// // // //               <h3 className={`text-xl font-bold ${current.title}`}>
// // // //                 {entry.title}
// // // //               </h3>

// // // //               <p className="text-sm text-blue-600 font-semibold mb-2">
// // // //                 {entry.category}
// // // //               </p>

// // // //               <p className="text-gray-800 mb-4 whitespace-pre-wrap">
// // // //                 {entry.content}
// // // //               </p>

// // // //               <div className="flex gap-6 text-sm font-semibold">
// // // //                 <button
// // // //                   onClick={() => {
// // // //                     setEditingId(entry.id);
// // // //                     setTitle(entry.title);
// // // //                     setContent(entry.content);
// // // //                     setCategory(entry.category);
// // // //                   }}
// // // //                   className="text-blue-600 hover:underline"
// // // //                 >
// // // //                   Edit
// // // //                 </button>

// // // //                 <button
// // // //                   onClick={() => deleteEntry(entry.id)}
// // // //                   className="text-red-600 hover:underline"
// // // //                 >
// // // //                   Delete
// // // //                 </button>
// // // //               </div>
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //       </main>
// // // //     </div>
// // // //   );
// // // // }

// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import { supabase } from "../lib/supabase";
// // // import { useRouter } from "next/navigation";

// // // export default function Home() {
// // //   const [entries, setEntries] = useState<any[]>([]);
// // //   const [title, setTitle] = useState("");
// // //   const [content, setContent] = useState("");
// // //   const [category, setCategory] = useState("");
// // //   const [editingId, setEditingId] = useState<string | null>(null);
// // //   const router = useRouter();

// // //   useEffect(() => {
// // //     const init = async () => {
// // //       const { data: { user } } = await supabase.auth.getUser();
// // //       if (!user) {
// // //         router.replace("/login");
// // //         return;
// // //       }
// // //       loadEntries();
// // //     };
// // //     init();
// // //   }, []);

// // //   async function loadEntries() {
// // //     const { data } = await supabase
// // //       .from("entries")
// // //       .select("*")
// // //       .order("created_at", { ascending: false });

// // //     setEntries(data || []);
// // //   }

// // //   async function addEntry() {
// // //     if (!title || !content || !category) return;

// // //     await supabase.from("entries").insert([
// // //       { title, content, category },
// // //     ]);

// // //     setTitle("");
// // //     setContent("");
// // //     setCategory("");
// // //     loadEntries();
// // //   }

// // //   async function updateEntry(id: string) {
// // //     await supabase
// // //       .from("entries")
// // //       .update({ title, content, category })
// // //       .eq("id", id);

// // //     setEditingId(null);
// // //     setTitle("");
// // //     setContent("");
// // //     setCategory("");
// // //     loadEntries();
// // //   }

// // //   async function deleteEntry(id: string) {
// // //     if (!confirm("Delete this entry?")) return;
// // //     await supabase.from("entries").delete().eq("id", id);
// // //     loadEntries();
// // //   }

// // //   async function logout() {
// // //     await supabase.auth.signOut();
// // //     router.replace("/login");
// // //   }

// // //   return (
// // //     <div className="min-h-screen bg-[#F4E8DA]">

// // //       {/* TOP BAR */}
// // //       <div className="bg-[#7B4B2A] text-white px-8 py-4 shadow-md flex justify-between items-center">
// // //         <h1 className="text-2xl font-bold tracking-wide">
// // //           🏡 The Shukla Family
// // //         </h1>

// // //         <button
// // //           onClick={logout}
// // //           className="bg-white text-[#7B4B2A] px-4 py-1 font-bold border border-[#3B2A1D]"
// // //         >
// // //           Logout
// // //         </button>
// // //       </div>

// // //       <div className="flex max-w-6xl mx-auto mt-6">

// // //         {/* SIDEBAR */}
// // //         <aside className="w-72 mr-6">

// // //           {/* PROFILE BOX */}
// // //           <div className="bg-white border-2 border-[#C2A385] p-4 mb-6">
// // //             <h2 className="font-bold text-[#3B2A1D] mb-2">
// // //               👤 Family Profile
// // //             </h2>
// // //             <p className="text-sm text-gray-700">
// // //               Welcome to our private family space.
// // //             </p>
// // //           </div>

// // //           {/* NAVIGATION */}
// // //           <div className="bg-white border-2 border-[#C2A385] p-4 mb-6">
// // //             <h3 className="font-bold text-[#3B2A1D] mb-3">
// // //               📚 Sections
// // //             </h3>

// // //             <nav className="space-y-2 text-sm">
// // //               <button className="block w-full text-left hover:underline text-blue-700">
// // //                 📝 Add Wisdom
// // //               </button>
// // //               <button className="block w-full text-left hover:underline text-blue-700">
// // //                 🍲 Recipes
// // //               </button>
// // //               <button className="block w-full text-left hover:underline text-blue-700">
// // //                 🌼 Spiritual
// // //               </button>
// // //               <button className="block w-full text-left hover:underline text-blue-700">
// // //                 ⏰ Reminders
// // //               </button>
// // //             </nav>
// // //           </div>

// // //           {/* RECENT ACTIVITY */}
// // //           <div className="bg-white border-2 border-[#C2A385] p-4">
// // //             <h3 className="font-bold text-[#3B2A1D] mb-3">
// // //               📰 Recent Activity
// // //             </h3>
// // //             <p className="text-sm text-gray-700">
// // //               {entries.length} entries saved.
// // //             </p>
// // //           </div>

// // //         </aside>

// // //         {/* MAIN CONTENT */}
// // //         <main className="flex-1">

// // //           {/* ADD ENTRY BOX */}
// // //           <div className="bg-white border-2 border-[#C2A385] p-6 mb-6">
// // //             <h2 className="text-lg font-bold text-[#3B2A1D] mb-4">
// // //               ✍️ Add Something New
// // //             </h2>

// // //             <input
// // //               className="w-full border border-gray-400 p-2 mb-3"
// // //               placeholder="Title"
// // //               value={title}
// // //               onChange={(e) => setTitle(e.target.value)}
// // //             />

// // //             <select
// // //               className="w-full border border-gray-400 p-2 mb-3"
// // //               value={category}
// // //               onChange={(e) => setCategory(e.target.value)}
// // //             >
// // //               <option value="">Select Category</option>
// // //               <option value="Recipes">Recipes</option>
// // //               <option value="Parenting">Parenting</option>
// // //               <option value="Spiritual">Spiritual</option>
// // //               <option value="Life Lessons">Life Lessons</option>
// // //               <option value="Health">Health</option>
// // //             </select>

// // //             <textarea
// // //               className="w-full border border-gray-400 p-2 mb-4 h-28"
// // //               placeholder="Write here..."
// // //               value={content}
// // //               onChange={(e) => setContent(e.target.value)}
// // //             />

// // //             <button
// // //               onClick={editingId ? () => updateEntry(editingId) : addEntry}
// // //               className="bg-blue-600 text-white px-6 py-2 font-bold"
// // //             >
// // //               {editingId ? "Update Entry" : "Save Entry"}
// // //             </button>
// // //           </div>

// // //           {/* ENTRIES */}
// // //           {entries.map((entry) => (
// // //             <div
// // //               key={entry.id}
// // //               className="bg-white border-2 border-[#C2A385] p-6 mb-6"
// // //             >
// // //               <h3 className="text-xl font-bold text-[#3B2A1D]">
// // //                 {entry.title}
// // //               </h3>

// // //               <p className="text-sm text-blue-700 font-bold mb-2">
// // //                 {entry.category}
// // //               </p>

// // //               <p className="text-gray-800 mb-4 whitespace-pre-wrap">
// // //                 {entry.content}
// // //               </p>

// // //               <div className="flex gap-6 text-sm font-bold">
// // //                 <button
// // //                   onClick={() => {
// // //                     setEditingId(entry.id);
// // //                     setTitle(entry.title);
// // //                     setContent(entry.content);
// // //                     setCategory(entry.category);
// // //                   }}
// // //                   className="text-blue-700 hover:underline"
// // //                 >
// // //                   Edit
// // //                 </button>

// // //                 <button
// // //                   onClick={() => deleteEntry(entry.id)}
// // //                   className="text-red-600 hover:underline"
// // //                 >
// // //                   Delete
// // //                 </button>
// // //               </div>
// // //             </div>
// // //           ))}

// // //         </main>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // "use client";

// // import { useEffect, useState } from "react";
// // import { supabase } from "../lib/supabase";
// // import { useRouter } from "next/navigation";

// // type Theme = "orkut" | "pink" | "purple";

// // export default function Home() {
// //   const [entries, setEntries] = useState<any[]>([]);
// //   const [title, setTitle] = useState("");
// //   const [content, setContent] = useState("");
// //   const [category, setCategory] = useState("");
// //   const [editingId, setEditingId] = useState<string | null>(null);
// //   const [theme, setTheme] = useState<Theme>("orkut");
// //   const [sidebarOpen, setSidebarOpen] = useState(false);
// //   const router = useRouter();

// //   // Load theme
// //   useEffect(() => {
// //     const saved = localStorage.getItem("family-theme") as Theme;
// //     if (saved) setTheme(saved);
// //   }, []);

// //   useEffect(() => {
// //     localStorage.setItem("family-theme", theme);
// //   }, [theme]);

// //   // Auth check
// //   useEffect(() => {
// //     const init = async () => {
// //       const { data: { user } } = await supabase.auth.getUser();
// //       if (!user) {
// //         router.replace("/login");
// //         return;
// //       }
// //       loadEntries();
// //     };
// //     init();
// //   }, []);

// //   async function loadEntries() {
// //     const { data } = await supabase
// //       .from("entries")
// //       .select("*")
// //       .order("created_at", { ascending: false });

// //     setEntries(data || []);
// //   }

// //   async function addEntry() {
// //     if (!title || !content || !category) return;

// //     await supabase.from("entries").insert([{ title, content, category }]);

// //     setTitle("");
// //     setContent("");
// //     setCategory("");
// //     loadEntries();
// //   }

// //   async function updateEntry(id: string) {
// //     await supabase
// //       .from("entries")
// //       .update({ title, content, category })
// //       .eq("id", id);

// //     setEditingId(null);
// //     setTitle("");
// //     setContent("");
// //     setCategory("");
// //     loadEntries();
// //   }

// //   async function deleteEntry(id: string) {
// //     if (!confirm("Delete this entry?")) return;
// //     await supabase.from("entries").delete().eq("id", id);
// //     loadEntries();
// //   }

// //   async function logout() {
// //     await supabase.auth.signOut();
// //     router.replace("/login");
// //   }

// //   // Theme styles
// //   const themes = {
// //     orkut: {
// //       bg: "bg-[#F4E8DA]",
// //       nav: "bg-[#7B4B2A]",
// //       border: "border-[#C2A385]",
// //       text: "text-[#3B2A1D]",
// //     },
// //     pink: {
// //       bg: "bg-pink-100",
// //       nav: "bg-pink-600",
// //       border: "border-pink-300",
// //       text: "text-pink-700",
// //     },
// //     purple: {
// //       bg: "bg-purple-100",
// //       nav: "bg-purple-700",
// //       border: "border-purple-300",
// //       text: "text-purple-700",
// //     },
// //   };

// //   const current = themes[theme];

// //   return (
// //     <div className={`min-h-screen ${current.bg}`}>

// //       {/* NAVBAR */}
// //       <div className={`${current.nav} text-white px-6 py-4 flex justify-between items-center`}>
// //         <div className="flex items-center gap-4">
// //           <button
// //             className="md:hidden text-xl"
// //             onClick={() => setSidebarOpen(!sidebarOpen)}
// //           >
// //             ☰
// //           </button>

// //           <h1 className="font-bold text-lg md:text-xl">
// //             🏡 Shukla Family Hub
// //           </h1>
// //         </div>

// //         <div className="flex items-center gap-3">
// //           <select
// //             value={theme}
// //             onChange={(e) => setTheme(e.target.value as Theme)}
// //             className="text-black px-2 py-1 rounded"
// //           >
// //             <option value="orkut">Orkut</option>
// //             <option value="pink">Pink</option>
// //             <option value="purple">Purple</option>
// //           </select>

// //           <button
// //             onClick={logout}
// //             className="bg-white text-black px-3 py-1 font-bold"
// //           >
// //             Logout
// //           </button>
// //         </div>
// //       </div>

// //       <div className="flex max-w-6xl mx-auto mt-6">

// //         {/* SIDEBAR */}
// //         <aside
// //           className={`
// //             ${sidebarOpen ? "block" : "hidden"} 
// //             md:block w-64 mr-6 bg-white 
// //             border-2 ${current.border} p-4
// //           `}
// //         >
// //           <h2 className={`font-bold mb-4 ${current.text}`}>
// //             👤 Family Panel
// //           </h2>

// //           <p className="text-sm mb-4">
// //             Total Entries: {entries.length}
// //           </p>

// //           <nav className="space-y-2 text-sm">
// //             <button className="block text-left w-full hover:underline text-blue-700">
// //               📝 Add Wisdom
// //             </button>
// //             <button className="block text-left w-full hover:underline text-blue-700">
// //               🍲 Recipes
// //             </button>
// //             <button className="block text-left w-full hover:underline text-blue-700">
// //               🌼 Spiritual
// //             </button>
// //             <button className="block text-left w-full hover:underline text-blue-700">
// //               ⏰ Reminders (Soon)
// //             </button>
// //           </nav>
// //         </aside>

// //         {/* MAIN */}
// //         <main className="flex-1">

// //           {/* ADD ENTRY */}
// //           <div className={`bg-white border-2 ${current.border} p-6 mb-6`}>
// //             <h2 className={`font-bold text-lg mb-4 ${current.text}`}>
// //               ✍️ Add Something
// //             </h2>

// //             <input
// //               className="w-full border border-gray-400 p-2 mb-3"
// //               placeholder="Title"
// //               value={title}
// //               onChange={(e) => setTitle(e.target.value)}
// //             />

// //             <select
// //               className="w-full border border-gray-400 p-2 mb-3"
// //               value={category}
// //               onChange={(e) => setCategory(e.target.value)}
// //             >
// //               <option value="">Select Category</option>
// //               <option value="Recipes">Recipes</option>
// //               <option value="Parenting">Parenting</option>
// //               <option value="Spiritual">Spiritual</option>
// //               <option value="Life Lessons">Life Lessons</option>
// //               <option value="Health">Health</option>
// //             </select>

// //             <textarea
// //               className="w-full border border-gray-400 p-2 mb-4 h-28"
// //               placeholder="Write here..."
// //               value={content}
// //               onChange={(e) => setContent(e.target.value)}
// //             />

// //             <button
// //               onClick={editingId ? () => updateEntry(editingId) : addEntry}
// //               className="bg-blue-600 text-white px-6 py-2 font-bold"
// //             >
// //               {editingId ? "Update Entry" : "Save Entry"}
// //             </button>
// //           </div>

// //           {/* ENTRIES */}
// //           {entries.map((entry) => (
// //             <div
// //               key={entry.id}
// //               className={`bg-white border-2 ${current.border} p-6 mb-6`}
// //             >
// //               <h3 className={`font-bold text-xl ${current.text}`}>
// //                 {entry.title}
// //               </h3>

// //               <p className="text-sm text-blue-700 font-bold mb-2">
// //                 {entry.category}
// //               </p>

// //               <p className="mb-4 whitespace-pre-wrap">
// //                 {entry.content}
// //               </p>

// //               <div className="flex gap-6 text-sm font-bold">
// //                 <button
// //                   onClick={() => {
// //                     setEditingId(entry.id);
// //                     setTitle(entry.title);
// //                     setContent(entry.content);
// //                     setCategory(entry.category);
// //                   }}
// //                   className="text-blue-700 hover:underline"
// //                 >
// //                   Edit
// //                 </button>

// //                 <button
// //                   onClick={() => deleteEntry(entry.id)}
// //                   className="text-red-600 hover:underline"
// //                 >
// //                   Delete
// //                 </button>
// //               </div>
// //             </div>
// //           ))}
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import { useEffect, useState } from "react";
// import { supabase } from "../lib/supabase";
// import { useRouter } from "next/navigation";

// export default function Home() {
//   const router = useRouter();

//   const [entries, setEntries] = useState<any[]>([]);
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [category, setCategory] = useState("");
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   // ---- AUTH ----
//   useEffect(() => {
//     const init = async () => {
//       const { data: { user } } = await supabase.auth.getUser();
//       if (!user) {
//         router.replace("/login");
//         return;
//       }
//       loadEntries();
//     };
//     init();
//   }, []);

//   // ---- DATA ----
//   async function loadEntries() {
//     const { data } = await supabase
//       .from("entries")
//       .select("*")
//       .order("created_at", { ascending: false });

//     setEntries(data || []);
//   }

//   async function saveEntry() {
//     if (!title || !content || !category) return;

//     if (editingId) {
//       await supabase
//         .from("entries")
//         .update({ title, content, category })
//         .eq("id", editingId);
//     } else {
//       await supabase
//         .from("entries")
//         .insert([{ title, content, category }]);
//     }

//     resetForm();
//     loadEntries();
//   }

//   async function deleteEntry(id: string) {
//     if (!confirm("Delete this entry?")) return;
//     await supabase.from("entries").delete().eq("id", id);
//     loadEntries();
//   }

//   async function logout() {
//     await supabase.auth.signOut();
//     router.replace("/login");
//   }

//   function resetForm() {
//     setEditingId(null);
//     setTitle("");
//     setContent("");
//     setCategory("");
//   }

//   // ---- UI ----
//   return (
//     <div className="min-h-screen bg-[#F4E8DA]">

//       {/* HEADER BAR */}
//       <header className="bg-[#7B4B2A] text-white">
//         <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
//           <div className="flex items-center gap-4">
//             <button
//               className="md:hidden text-xl"
//               onClick={() => setSidebarOpen(!sidebarOpen)}
//             >
//               ☰
//             </button>
//             <h1 className="text-xl font-bold tracking-wide">
//               🏡 The Shukla Family
//             </h1>
//           </div>

//           <button
//             onClick={logout}
//             className="bg-white text-[#7B4B2A] px-3 py-1 font-bold border border-[#3B2A1D]"
//           >
//             Logout
//           </button>
//         </div>
//       </header>

//       {/* MAIN LAYOUT */}
//       <div className="max-w-5xl mx-auto mt-6 px-6 flex gap-6">

//         {/* SIDEBAR */}
//         <aside
//           className={`
//             ${sidebarOpen ? "block" : "hidden"}
//             md:block w-64 shrink-0
//           `}
//         >
//           <div className="bg-white border border-[#C2A385] p-4 mb-6">
//             <h2 className="font-bold text-[#3B2A1D] mb-2">
//               👤 Family Overview
//             </h2>
//             <p className="text-sm text-gray-700">
//               Total Entries: {entries.length}
//             </p>
//           </div>

//           <div className="bg-white border border-[#C2A385] p-4">
//             <h3 className="font-bold text-[#3B2A1D] mb-3">
//               📚 Sections
//             </h3>

//             <nav className="space-y-2 text-sm">
//               <button className="text-blue-700 hover:underline block">
//                 📝 All Wisdom
//               </button>
//               <button className="text-blue-700 hover:underline block">
//                 🍲 Recipes
//               </button>
//               <button className="text-blue-700 hover:underline block">
//                 🌼 Spiritual
//               </button>
//               <button className="text-blue-700 hover:underline block">
//                 👶 Parenting
//               </button>
//             </nav>
//           </div>
//         </aside>

//         {/* CONTENT */}
//         <main className="flex-1">

//           {/* ADD / EDIT BOX */}
//           <section className="bg-white border border-[#C2A385] p-6 mb-6">
//             <h2 className="text-lg font-bold text-[#3B2A1D] mb-4">
//               {editingId ? "Edit Entry" : "Add New Entry"}
//             </h2>

//             <input
//               className="w-full border border-gray-400 p-2 mb-3"
//               placeholder="Title"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//             />

//             <select
//               className="w-full border border-gray-400 p-2 mb-3"
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//             >
//               <option value="">Select Category</option>
//               <option value="Recipes">Recipes</option>
//               <option value="Parenting">Parenting</option>
//               <option value="Spiritual">Spiritual</option>
//               <option value="Life Lessons">Life Lessons</option>
//               <option value="Health">Health</option>
//             </select>

//             <textarea
//               className="w-full border border-gray-400 p-2 mb-4 h-28"
//               placeholder="Write here..."
//               value={content}
//               onChange={(e) => setContent(e.target.value)}
//             />

//             <div className="flex gap-4">
//               <button
//                 onClick={saveEntry}
//                 className="bg-blue-600 text-white px-5 py-2 font-bold"
//               >
//                 {editingId ? "Update" : "Save"}
//               </button>

//               {editingId && (
//                 <button
//                   onClick={resetForm}
//                   className="border border-gray-400 px-5 py-2"
//                 >
//                   Cancel
//                 </button>
//               )}
//             </div>
//           </section>

//           {/* ENTRIES */}
//           {entries.map((entry) => (
//             <section
//               key={entry.id}
//               className="bg-white border border-[#C2A385] p-6 mb-6"
//             >
//               <h3 className="text-xl font-bold text-[#3B2A1D]">
//                 {entry.title}
//               </h3>

//               <p className="text-sm text-blue-700 font-semibold mb-2">
//                 {entry.category}
//               </p>

//               <p className="text-gray-800 mb-4 whitespace-pre-wrap">
//                 {entry.content}
//               </p>

//               <div className="flex gap-6 text-sm font-semibold">
//                 <button
//                   onClick={() => {
//                     setEditingId(entry.id);
//                     setTitle(entry.title);
//                     setContent(entry.content);
//                     setCategory(entry.category);
//                   }}
//                   className="text-blue-700 hover:underline"
//                 >
//                   Edit
//                 </button>

//                 <button
//                   onClick={() => deleteEntry(entry.id)}
//                   className="text-red-600 hover:underline"
//                 >
//                   Delete
//                 </button>
//               </div>
//             </section>
//           ))}

//         </main>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ---- AUTH ----
  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.replace("/login");
        return;
      }
      loadEntries();
    };
    init();
  }, []);

  // ---- LOAD ----
  async function loadEntries() {
    setLoading(true);

    let query = supabase.from("entries").select("*");

    if (filterCategory !== "All") {
      query = query.eq("category", filterCategory);
    }

    if (search.trim()) {
      query = query.ilike("content", `%${search}%`);
    }

    query =
      sort === "newest"
        ? query.order("created_at", { ascending: false })
        : query.order("created_at", { ascending: true });

    const { data } = await query;
    setEntries(data || []);
    setLoading(false);
  }

  useEffect(() => {
    loadEntries();
  }, [filterCategory, sort]);

  // ---- SAVE ----
  async function saveEntry() {
    if (!title || !content || !category) return;

    if (editingId) {
      await supabase
        .from("entries")
        .update({ title, content, category })
        .eq("id", editingId);
    } else {
      await supabase
        .from("entries")
        .insert([{ title, content, category }]);
    }

    resetForm();
    loadEntries();
  }

  async function deleteEntry(id: string) {
    if (!confirm("Delete this entry?")) return;
    await supabase.from("entries").delete().eq("id", id);
    loadEntries();
  }

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setContent("");
    setCategory("");
  }

  // ---- UI ----
  return (
    <div className="min-h-screen bg-[#F4E8DA]">

      {/* HEADER */}
      <header className="bg-[#7B4B2A] text-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden text-xl"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              ☰
            </button>
            <h1 className="text-xl font-bold tracking-wide">
              🏡 The Shukla Family
            </h1>
          </div>

          <button
            onClick={logout}
            className="bg-white text-[#7B4B2A] px-3 py-1 font-bold border border-[#3B2A1D]"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto mt-6 px-6 flex gap-6">

        {/* SIDEBAR */}
        <aside
          className={`${sidebarOpen ? "block" : "hidden"} md:block w-64 shrink-0`}
        >
          <div className="bg-white border border-[#C2A385] p-4 mb-6">
            <h2 className="font-bold text-[#3B2A1D] mb-2">
              📊 Overview
            </h2>
            <p className="text-sm text-gray-700">
              Total Entries: {entries.length}
            </p>
          </div>

          <div className="bg-white border border-[#C2A385] p-4">
            <h3 className="font-bold text-[#3B2A1D] mb-3">
              📚 Filter By Category
            </h3>

            <select
              className="w-full border border-gray-400 p-2"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option>All</option>
              <option>Recipes</option>
              <option>Parenting</option>
              <option>Spiritual</option>
              <option>Life Lessons</option>
              <option>Health</option>
            </select>
          </div>
        </aside>

        {/* MAIN */}
        <main className="flex-1">

          {/* SEARCH + SORT */}
          <div className="bg-white border border-[#C2A385] p-4 mb-6 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <input
              className="border border-gray-400 p-2 w-full md:w-2/3"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && loadEntries()}
            />

            <select
              className="border border-gray-400 p-2"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>

          {/* ADD FORM */}
          <div className="bg-white border border-[#C2A385] p-6 mb-6">
            <h2 className="font-bold text-lg text-[#3B2A1D] mb-4">
              {editingId ? "Edit Entry" : "Add New Entry"}
            </h2>

            <input
              className="w-full border border-gray-400 p-2 mb-3"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <select
              className="w-full border border-gray-400 p-2 mb-3"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select Category</option>
              <option>Recipes</option>
              <option>Parenting</option>
              <option>Spiritual</option>
              <option>Life Lessons</option>
              <option>Health</option>
            </select>

            <textarea
              className="w-full border border-gray-400 p-2 mb-4 h-28"
              placeholder="Write here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <div className="flex gap-4">
              <button
                onClick={saveEntry}
                className="bg-blue-600 text-white px-5 py-2 font-bold"
              >
                {editingId ? "Update" : "Save"}
              </button>

              {editingId && (
                <button
                  onClick={resetForm}
                  className="border border-gray-400 px-5 py-2"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          {/* RESULTS */}
          {loading ? (
            <div className="text-center py-8 font-bold text-gray-600">
              Loading...
            </div>
          ) : entries.length === 0 ? (
            <div className="bg-white border border-[#C2A385] p-6 text-center">
              <h3 className="font-bold text-[#3B2A1D] mb-2">
                No Entries Found
              </h3>
              <p className="text-gray-600 text-sm">
                Try adjusting search or filters.
              </p>
            </div>
          ) : (
            entries.map((entry) => (
              <section
                key={entry.id}
                className="bg-white border border-[#C2A385] p-6 mb-6"
              >
                <h3 className="text-xl font-bold text-[#3B2A1D]">
                  {entry.title}
                </h3>

                <p className="text-sm text-blue-700 font-semibold mb-2">
                  {entry.category}
                </p>

                <p className="text-gray-800 mb-4 whitespace-pre-wrap">
                  {entry.content}
                </p>

                <div className="flex gap-6 text-sm font-semibold">
                  <button
                    onClick={() => {
                      setEditingId(entry.id);
                      setTitle(entry.title);
                      setContent(entry.content);
                      setCategory(entry.category);
                    }}
                    className="text-blue-700 hover:underline"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteEntry(entry.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </section>
            ))
          )}

        </main>
      </div>
    </div>
  );
}
