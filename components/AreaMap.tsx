import Link from "next/link";
import map from "@/data/map.json";

const LEFT = new Set(["macclenny-fl", "hilliard-fl", "middleburg-fl"]);
/** County outlines are real US Census shapes. Rebuild with `npm run map`. */
export default function AreaMap({ active }: { active?: string }) {
  return (
    <svg className="map block h-auto w-full" viewBox="130 20 780 810" role="group" aria-label="Map of the towns Ladson Concrete serves in Duval, Nassau, Baker and Clay counties">
      {map.neighbors.map((d, i) => <path key={i} d={d} className="nbr" />)}
      {map.counties.map((c) => <path key={c.name} d={c.d} className="cty" data-cty />)}
      {map.towns.map((t) => {
        const jax = t.slug === "jacksonville";
        const left = LEFT.has(t.slug);
        const fern = t.slug === "fernandina-beach-fl";
        const label = (
          <>
            <circle className="halo" cx={t.x} cy={t.y} r={20} />
            {jax ? <rect x={t.x - 11} y={t.y - 11} width={22} height={22} fill="var(--color-teal)" stroke="var(--color-petrol)" strokeWidth={3} /> : <circle className="dot" cx={t.x} cy={t.y} r={8} />}
            {active === t.slug ? <circle cx={t.x} cy={t.y} r={20} fill="none" stroke="var(--color-teal)" strokeWidth={5} /> : null}
            <text x={fern ? t.x + 2 : t.x + (left ? -18 : jax ? 22 : 17)} y={fern ? t.y - 22 : t.y + (jax ? 11 : 8)} textAnchor={fern ? "middle" : left ? "end" : "start"} className={jax ? "jx" : "tn"} fill="var(--color-petrol)">{t.name}</text>
          </>
        );
        return <Link key={t.slug} prefetch={false} href={jax ? "/" : `/service-areas/${t.slug}`} aria-label={jax ? "Jacksonville" : `Concrete contractor in ${t.name}`}>
          <rect x={t.x - (left ? 170 : 26)} y={t.y - 26} width={196} height={52} fill="transparent" />{label}</Link>;
      })}
      <g stroke="var(--color-petrol)" strokeWidth={1.5} fill="none"><path d={`M770 790h${map.tenMiles}M770 783v14M${770 + map.tenMiles} 783v14`} /></g>
      <text x={770 + map.tenMiles / 2} y={774} textAnchor="middle" fontSize={18} fill="var(--color-petrol)">10 miles</text>
    </svg>
  );
}
