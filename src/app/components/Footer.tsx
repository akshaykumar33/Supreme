import Image from "next/image";

const groups = [
  { title: "Applications", items: ["Apparel", "Automotive", "Filtration", "Customised solutions"] },
  { title: "Company", items: ["Innovation", "Global competency"] },
];

export default function Footer() {
  return (
    <footer className="mt-6 bg-panel">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-12 sm:grid-cols-[2fr_1fr_1fr] sm:px-8">
        <Image src="/assets/logo.svg" alt="Supreme Group" width={190} height={54} className="h-12 w-auto" />
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="font-semibold">{group.title}</h2>
            <ul className="mt-3 space-y-2 text-soft">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="text-sm text-soft sm:col-span-3">
          © 2023 Supreme Group. Supreme House, 110, 16th Road, Chembur, Mumbai 400071.
        </p>
      </div>
    </footer>
  );
}
