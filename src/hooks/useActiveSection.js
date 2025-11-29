



// import { useEffect, useState } from "react";

// export default function useActiveSection() {
//   const [active, setActive] = useState("home");

//   useEffect(() => {
//     const sections = document.querySelectorAll("section");

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting && entry.intersectionRatio > 0.2) {
//             setActive(entry.target.id);
//           }
//         });
//       },
//       {
//         threshold: [0.2, 0.4, 0.6], // 20% visible = active
//         rootMargin: "0px 0px -30% 0px", // triggers earlier
//       }
//     );

//     sections.forEach((sec) => observer.observe(sec));

//     return () => observer.disconnect();
//   }, []);

//   return active;
// }






import { useEffect, useState } from "react";

export default function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        let mostVisible = null;

        entries.forEach((entry) => {
          if (!mostVisible || entry.intersectionRatio > mostVisible.intersectionRatio) {
            mostVisible = entry;
          }
        });

        if (mostVisible && mostVisible.intersectionRatio > 0.15) {
          setActive(mostVisible.target.id);
        }
      },
      {
        threshold: Array.from({ length: 20 }, (_, i) => i / 20), // 0 to 1 in small steps
        rootMargin: "-10% 0px -10% 0px", // safe for last section
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  return active;
}
