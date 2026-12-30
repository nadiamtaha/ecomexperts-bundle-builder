import { useEffect } from "react";
import {
  Camera,
  Shield,
  Radio,
  House,
  ChevronDown,
  ChevronUp,
  Check,
} from "lucide-react";
import productsJson from "./data/products.json";
import type { Product, Category } from "./types";
import { useBundleStore } from "./store/useBundleStore";
import { ProductCard } from "./components/ProductCard";
import { ReviewPanel } from "./components/ReviewPanel";
import "./styles.css";
const products = productsJson as Product[];
const steps: { title: string; category: Category; icon: any; next: string }[] =
  [
    {
      title: "Choose your cameras",
      category: "cameras",
      icon: Camera,
      next: "Choose your plan",
    },
    {
      title: "Choose your plan",
      category: "plan",
      icon: Shield,
      next: "Choose your sensors",
    },
    {
      title: "Choose your sensors",
      category: "sensors",
      icon: Radio,
      next: "Add extra protection",
    },
    {
      title: "Add extra protection",
      category: "accessories",
      icon: House,
      next: "Review your system",
    },
  ];
function App() {
  const { lines, activeStep, setStep, restore } = useBundleStore();
  useEffect(() => restore(), [restore]);
  const selectedCount = (category: Category) =>
    new Set(
      lines
        .filter(
          (l) =>
            products.find((p) => p.id === l.productId)?.category === category,
        )
        .map((l) => l.productId),
    ).size;
  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark">
          <Shield size={20} />
        </div>
        <div>
          <span className="brand-name">wyze</span>
          <span className="brand-sub">SECURITY BUNDLE BUILDER</span>
        </div>
        <div className="topbar-note">
          Build your perfect home security system
        </div>
      </header>
      <div className="page-title">
        <span>HOME SECURITY</span>
        <h1>Let's get started!</h1>
        <p>Build a system that fits your home and your peace of mind.</p>
      </div>
      <div className="content-grid">
        <div className="builder">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const open = activeStep === index;
            const items = products.filter(
              (p) => p.category === step.category && !p.included,
            );
            return (
              <section
                className={`builder-step ${open ? "open" : ""}`}
                key={step.category}
              >
                <button
                  className="step-header"
                  onClick={() => setStep(open ? -1 : index)}
                >
                  <div className="step-icon">
                    <Icon size={17} />
                  </div>
                  <div className="step-heading">
                    <small>STEP {index + 1} OF 4</small>
                    <h2>{step.title}</h2>
                  </div>
                  <div className="step-status">
                    {selectedCount(step.category) > 0 && (
                      <span>{selectedCount(step.category)} selected</span>
                    )}
                    {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </div>
                </button>
                {open && (
                  <div className="step-content">
                    {items.length > 0 ? (
                      <div className="product-grid">
                        {items.map((p) => (
                          <ProductCard key={p.id} product={p} />
                        ))}
                      </div>
                    ) : (
                      <div className="empty-step">
                        <p>
                          Your {step.category} is already included in this
                          bundle.
                        </p>
                        <p className="muted">
                          Your current selection is shown in the review panel.
                        </p>
                      </div>
                    )}
                    <div className="step-actions">
                      <button
                        className="next-button"
                        onClick={() => setStep(Math.min(index + 1, 3))}
                      >
                        Next: {step.next} <span>→</span>
                      </button>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
        <ReviewPanel products={products} />
      </div>
      <footer>
        © 2026 Security Bundle Builder{" "}
        <span>Built with care for your home.</span>
      </footer>
    </main>
  );
}
export default App;
