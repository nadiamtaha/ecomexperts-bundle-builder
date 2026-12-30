import { ShieldCheck, Truck, CheckCircle2 } from "lucide-react";
import type { Product, Category } from "../types";
import { useBundleStore } from "../store/useBundleStore";
import { money, getTotals } from "../utils/pricing";
import { QuantityStepper } from "./QuantityStepper";
const sections: { id: Category; label: string }[] = [
  { id: "cameras", label: "CAMERAS" },
  { id: "sensors", label: "SENSORS" },
  { id: "accessories", label: "ACCESSORIES" },
  { id: "plan", label: "PLAN" },
];
export function ReviewPanel({ products }: { products: Product[] }) {
  const { lines, setQuantity, save } = useBundleStore();
  const totals = getTotals(products, lines);
  return (
    <aside className="review-panel">
      <div className="review-heading">
        <span className="eyebrow">REVIEW</span>
        <h2>Your security system</h2>
        <p>
          Review your personalized protection system designed to keep what
          matters most safe.
        </p>
      </div>
      {sections.map((section) => {
        const items = lines.filter(
          (l) =>
            products.find((p) => p.id === l.productId)?.category === section.id,
        );
        if (!items.length) return null;
        return (
          <section className="review-section" key={section.id}>
            <h4>{section.label}</h4>
            {items.map((line) => {
              const p = products.find((x) => x.id === line.productId)!;
              const variant = p.variants?.find((v) => v.id === line.variantId);
              return (
                <div
                  className="review-item"
                  key={`${line.productId}-${line.variantId ?? "default"}`}
                >
                  <div className="review-thumb">
                    <img
                      src={p.image}
                      alt=""
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.opacity =
                          "0";
                      }}
                    />
                  </div>
                  <div className="review-name">
                    {p.name}
                    {variant && <small>{variant.label}</small>}
                  </div>
                  <QuantityStepper
                    compact
                    value={line.quantity}
                    onChange={(v) =>
                      setQuantity(line.productId, line.variantId, v)
                    }
                  />
                  <div className="review-price">
                    <del>
                      {p.compareAt ? money(p.compareAt * line.quantity) : ""}
                    </del>
                    <b>{money(p.price * line.quantity)}</b>
                  </div>
                </div>
              );
            })}
          </section>
        );
      })}
      <div className="shipping-row">
        <div className="shipping-icon">
          <Truck size={17} />
        </div>
        <div>
          <b>Fast Shipping</b>
          <small>Ships with your bundle</small>
        </div>
        <div className="review-price">
          <del>$5.99</del>
          <b className="free">FREE</b>
        </div>
      </div>
      <div className="guarantee">
        <div className="guarantee-seal">
          <ShieldCheck size={27} />
          <b>100%</b>
        </div>
        <div>
          <b>30-day hassle-free returns</b>
          <p>
            If you're not totally in love with the product, we will refund you
            100%.
          </p>
        </div>
      </div>
      <div className="financing">
        As low as <b>$17/mo</b> with financing options
      </div>
      <div className="totals">
        <span>Bundle total</span>
        <div>
          <del>{money(totals.compare + 5.99)}</del>
          <strong>{money(totals.subtotal)}</strong>
        </div>
      </div>
      <div className="savings">
        <CheckCircle2 size={15} /> Congrats! You're saving{" "}
        {money(totals.savings + 5.99)} on your security bundle!
      </div>
      <button
        className="checkout"
        onClick={() => window.alert("Your bundle is ready for checkout!")}
      >
        Checkout
      </button>
      <button
        className="save-link"
        onClick={() => {
          save();
          window.alert(
            "Your system has been saved. Come back anytime to continue.",
          );
        }}
      >
        Save my system for later
      </button>
    </aside>
  );
}
