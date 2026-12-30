import { useState } from "react";
import { Info } from "lucide-react";
import type { Product } from "../types";
import { useBundleStore } from "../store/useBundleStore";
import { money } from "../utils/pricing";
import { QuantityStepper } from "./QuantityStepper";
export function ProductCard({ product }: { product: Product }) {
  const { lines, activeVariants, setVariant, setQuantity } = useBundleStore();
  const [showInfo, setShowInfo] = useState(false);
  const variant = product.variants?.length
    ? (activeVariants[product.id] ?? product.variants[0].id)
    : undefined;
  const line = lines.find(
    (l) =>
      l.productId === product.id && (l.variantId ?? "") === (variant ?? ""),
  );
  const qty = line?.quantity ?? 0;
  return (
    <article className={`product-card ${qty > 0 ? "selected" : ""}`}>
      {product.badge && <span className="discount-badge">{product.badge}</span>}
      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.opacity = "0";
          }}
        />
        <span className="image-fallback">
          {product.category === "cameras"
            ? "◉"
            : product.category === "sensors"
              ? "⌁"
              : "▣"}
        </span>
      </div>
      <h3>{product.name}</h3>
      <p className="description">{product.description}</p>
      <button className="learn-more" onClick={() => setShowInfo((v) => !v)}>
        Learn More <Info size={11} />
      </button>
      {showInfo && (
        <p className="product-info">
          {product.description} Designed to work seamlessly with your Wyze
          security system.
        </p>
      )}
      {product.variants && (
        <div className="variants">
          {product.variants.map((v) => (
            <button
              key={v.id}
              className={variant === v.id ? "variant active" : "variant"}
              onClick={() => setVariant(product.id, v.id)}
            >
              <i style={{ background: v.swatch }} />
              {v.label}
            </button>
          ))}
        </div>
      )}
      <div className="card-bottom">
        <QuantityStepper
          value={qty}
          onChange={(v) => setQuantity(product.id, variant, v)}
        />
        <div className="price">
          <strong>{money(product.price)}</strong>
          {product.compareAt && <del>{money(product.compareAt)}</del>}
        </div>
      </div>
    </article>
  );
}
