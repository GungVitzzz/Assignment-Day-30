import { Slider } from "@/components/ui/slider";
import { priceRange } from "@/data/filters";
import { style } from "@/data/styles";

function PriceFilter({ range, setRange, priceBounds }) {
  return (
    <section className={style.section}>
      <h2 className={style.h2}>Price</h2>

      <Slider
        value={range}
        onValueChange={setRange}
        min={priceBounds[0]}
        max={priceBounds[1]}
        step={priceRange.step}
        getAriaLabel={(index) =>
          index === 0 ? "Harga minimum" : "Harga maksimum"
        }
      />

      <div className="flex justify-between text-sm font-normal">
        <span>${range[0].toFixed(2)}</span>
        <span>${range[1].toFixed(2)}</span>
      </div>
    </section>
  );
}

export default PriceFilter;
