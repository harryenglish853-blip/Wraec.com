import { currencies } from "@/lib/currency";
import { countriesByRegion, regions } from "@/lib/markets";

/** Every destination the house delivers to, grouped by region. */
export function Destinations() {
  return (
    <div className="mt-8 space-y-10">
      <p className="text-[0.8125rem] text-stone">Delivery times are in business days from dispatch.</p>
      {countriesByRegion().map((group) => (
        <div key={group.region}>
          <div className="flex flex-col gap-1 border-b border-ink/20 pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h3 className="font-serif text-2xl text-ink">{group.name}</h3>
            <p className="label-sm min-w-0 text-stone sm:text-right">{regions[group.region].summary}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[0.8125rem] sm:text-[0.875rem]">
              <caption className="sr-only">Delivery to {group.name}</caption>
              <thead>
                <tr>
                  <th scope="col" className="label-sm py-3 pr-3 font-normal text-stone">
                    Destination
                  </th>
                  <th scope="col" className="label-sm py-3 pr-4 font-normal text-stone">
                    Currency
                  </th>
                  <th scope="col" className="label-sm py-3 pr-4 font-normal text-stone">
                    Delivery
                  </th>
                  <th scope="col" className="label-sm py-3 font-normal text-stone">
                    Duties
                  </th>
                </tr>
              </thead>
              <tbody>
                {group.countries.map((c) => (
                  <tr key={c.code} className="border-t border-ink/10">
                    <th scope="row" className="py-2.5 pr-4 font-normal text-ink">
                      {c.name}
                    </th>
                    <td className="py-2.5 pr-4 tabular-nums">{currencies[c.currency].code}</td>
                    <td className="py-2.5 pr-4 whitespace-nowrap tabular-nums">{c.delivery[0]}–{c.delivery[1]} days</td>
                    <td className="py-2.5">{c.eu ? "VAT included" : "Prepaid at checkout"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
