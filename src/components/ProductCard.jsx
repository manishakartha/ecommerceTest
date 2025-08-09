
import React, { useMemo, useState } from "react";

export default function ProductCard({ product, onAddToCart = () => {} }) {
    console.log(product)
  const { title, price, image, variants = [], stock } = product || {};
  const [selectedVariantId, setSelectedVariantId] = useState(
    variants?.[0]?.id ?? null
  );

  const chosenVariant = useMemo(() => {
    return variants.find((v) => v.id === selectedVariantId) ?? null;
  }, [variants, selectedVariantId]);

  const isOutOfStock = useMemo(() => {
    if (typeof stock === "number") return stock <= 0;
    if (variants.length > 0) {
      if (chosenVariant) return !chosenVariant.available;
      return !variants.some((v) => v.available);
    }
    return false;
  }, [stock, variants, chosenVariant]);

  const formattedPrice = useMemo(() => {
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(price ?? 0);
    } catch (e) {
      return `$${price ?? 0}`;
    }
  }, [price]);

  return (
    <article className="max-w-sm w-full bg-white rounded-2xl shadow-md overflow-hidden ring-1 ring-gray-100">
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="md:w-1/2 w-full flex items-center justify-center bg-gray-50 p-4">
          <img
            src={image}
            alt={title}
            className="object-contain h-48 w-full md:h-40"
            loading="lazy"
          />
        </div>

        <div className="md:w-1/2 w-full p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm text-gray-500 uppercase tracking-wide">
              {product?.brand || ""}
            </h3>
            <h2 className="mt-1 text-lg font-semibold text-gray-900 leading-tight">
              {title}
            </h2>

            <p className="mt-2 text-xl text-gray-800 font-medium">{formattedPrice}</p>

            {variants && variants.length > 0 ? (
              <div className="mt-3">
                <label htmlFor={`variant-${product.id}`} className="block text-xs text-gray-600 mb-1">
                  Options
                </label>
                <select
                  id={`variant-${product.id}`}
                  value={selectedVariantId ?? ""}
                  onChange={(e) => setSelectedVariantId(e.target.value)}
                  className="block w-full rounded-md border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-200 px-3 py-2 text-sm"
                  aria-label="Choose product option"
                >
                  {variants.map((v) => (
                    <option key={v.id} value={v.id} disabled={!v.available}>
                      {v.name} {v.available ? "" : " (Unavailable)"}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="mt-3">
                <span className="inline-block text-sm text-gray-600 px-2 py-1 bg-gray-100 rounded">
                  No options
                </span>
              </div>
            )}

            <div className="mt-3 text-sm">
              {isOutOfStock ? (
                <span className="inline-flex items-center px-2 py-1 rounded text-red-700 bg-red-50">
                  Out of stock
                </span>
              ) : (
                <span className="inline-flex items-center px-2 py-1 rounded text-green-700 bg-green-50">
                  In stock
                </span>
              )}
            </div>

            {product?.shortDescription && (
              <p className="mt-3 text-sm text-gray-600">{product.shortDescription}</p>
            )}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={() => onAddToCart(product, chosenVariant)}
              disabled={isOutOfStock}
              aria-disabled={isOutOfStock}
              className={`flex-1 rounded-md py-2 px-3 text-sm font-semibold transition-shadow focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-300
                ${isOutOfStock ? "bg-gray-200 text-gray-500 cursor-not-allowed" : "bg-indigo-600 text-white hover:shadow-lg"}`}
            >
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </button>

            <a
              href={`/product/${product?.id}`}
              className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-md border border-gray-200 hover:bg-gray-50"
            >
              View
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}