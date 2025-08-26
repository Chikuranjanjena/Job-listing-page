// "use client";

// import { useRouter, useSearchParams } from "next/navigation";
// import { useState, useEffect } from "react";

// export default function FilterBar() {
//   const router = useRouter();
//   const sp = useSearchParams();

//   const [title, setTitle] = useState(sp.get("title") || "");
//   const [location, setLocation] = useState(sp.get("location") || "");

//   useEffect(() => {
//     // keep local state in sync when user navigates
//     setTitle(sp.get("title") || "");
//     setLocation(sp.get("location") || "");
//   }, [sp]);

//   function apply() {
//     const params = new URLSearchParams();
//     if (title.trim()) params.set("title", title.trim());
//     if (location.trim()) params.set("location", location.trim());
//     router.push(`/?${params.toString()}`);
//   }

//   function reset() {
//     setTitle("");
//     setLocation("");
//     router.push("/");
//   }

//   return (
//     <div className="filters">
//       <input
//         className="input"
//         placeholder="Filter by title (e.g., frontend)"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />
//       <input
//         className="input"
//         placeholder="Filter by location (e.g., Delhi)"
//         value={location}
//         onChange={(e) => setLocation(e.target.value)}
//       />
//       <button className="btn" onClick={apply}>Apply</button>
//       <button className="btn btn-outline" onClick={reset}>Reset</button>
//     </div>
//   );
// }

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function FilterBar() {
  const router = useRouter();
  const sp = useSearchParams();

  const [title, setTitle] = useState(sp.get("title") || "");
  const [location, setLocation] = useState(sp.get("location") || "");

  useEffect(() => {
    setTitle(sp.get("title") || "");
    setLocation(sp.get("location") || "");
  }, [sp]);

  function apply() {
    const params = new URLSearchParams();
    if (title.trim()) params.set("title", title.trim());
    if (location.trim()) params.set("location", location.trim());
    router.push(`/?${params.toString()}`);
  }

  function reset() {
    setTitle("");
    setLocation("");
    router.push("/");
  }

  return (
    <div className="filters">
      {/* Title Dropdown */}
      <select
        className="input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      >
        <option value="">All Roles</option>
        <option value="frontend">Frontend Developer</option>
        <option value="backend">Backend Developer</option>
        <option value="fullstack">Fullstack Engineer</option>
        <option value="ui/ux">UI/UX Designer</option>
        <option value="devops">DevOps Engineer</option>
        <option value="data">Data Scientist</option>
        <option value="mobile">Mobile Developer</option>
        <option value="cybersecurity">Cybersecurity Analyst</option>
        <option value="cloud">Cloud Architect</option>
        <option value="product">Product Manager</option>
      </select>

      {/* Location Dropdown */}
      <select
        className="input"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      >
        <option value="">All Locations</option>
        <option value="delhi">Delhi</option>
        <option value="mumbai">Mumbai</option>
        <option value="bengaluru">Bengaluru</option>
        <option value="pune">Pune</option>
        <option value="hyderabad">Hyderabad</option>
        <option value="chennai">Chennai</option>
        <option value="noida">Noida</option>
        <option value="gurgaon">Gurgaon</option>
        <option value="remote">Remote</option>
      </select>

      <button className="btn" onClick={apply}>Apply</button>
      <button className="btn btn-outline" onClick={reset}>Reset</button>
    </div>
  );
}
