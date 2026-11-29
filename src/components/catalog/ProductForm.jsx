import { useState } from "react";
import { Button } from "@/components/ui/button";
import { priceRange } from "@/data/filters";
import { style } from "@/data/styles";
import { cn } from "@/lib/utils";

function Field({ label, className, children }) {
  return (
    <label className={cn("flex flex-col gap-1 text-sm font-medium", className)}>
      {label}
      {children}
    </label>
  );
}

function ProductForm({ product, categories, saving, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => ({
    title: product?.title ?? "",
    category: product?.category ?? categories[0] ?? "",
    description: product?.description ?? "",
    image: product?.image ?? "",
    price: product ? String(product.price) : ""
  }));

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...values,
      price: Number(values.price),
      rating: product?.rating ?? { rate: 0, count: 0 }
    });
  };

  const idleLabel = product ? "Save changes" : "Add product";

  return (
    <form
      className="grid gap-4 rounded-xl border border-border bg-card p-4 md:grid-cols-2"
      onSubmit={handleSubmit}
    >
      <Field label="Product name">
        <input
          className={style.input}
          name="title"
          value={values.title}
          onChange={handleChange}
          required
        />
      </Field>
      <Field label="Category">
        <select
          className={style.input}
          name="category"
          value={values.category}
          onChange={handleChange}
          required
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Price (USD)">
        <input
          className={style.input}
          name="price"
          type="number"
          min={priceRange.min}
          step={priceRange.step}
          value={values.price}
          onChange={handleChange}
          required
        />
      </Field>
      <Field label="Image URL">
        <input
          className={style.input}
          name="image"
          type="url"
          value={values.image}
          onChange={handleChange}
          required
        />
      </Field>
      <Field label="Description" className="md:col-span-2">
        <textarea
          className={style.input}
          name="description"
          rows={4}
          value={values.description}
          onChange={handleChange}
          required
        />
      </Field>
      <div className="flex gap-2 md:col-span-2">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : idleLabel}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default ProductForm;
