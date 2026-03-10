import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/layout/PageWrapper";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import SectionHeader from "../components/ui/SectionHeader";
import { ROUTES } from "../constants/routes";
import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../utils/formatters";

export default function CartPage() {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart, removeFromCart, updateQuantity } = useCart();
  const taxAmount = cartTotal * 0.08;
  const finalTotal = cartTotal + taxAmount;

  const handleCheckout = () => {
    if (!cartItems.length) return;
    clearCart();
    toast.success("Order placed successfully!");
  };

  return (
    <PageWrapper>
      <section className="section-shell">
        <div className="container-shell">
          <SectionHeader
            title="Your Cart"
          />
          {!cartItems.length ? (
            <EmptyState
              icon={ShoppingBag}
              title="Your cart is empty"
              actionLabel="Browse Products"
              onAction={() => navigate(ROUTES.products)}
            />
          ) : (
            <div className="grid gap-8 xl:grid-cols-[1.3fr_0.7fr]">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <article
                    key={item.id}
                    className="panel flex flex-col gap-5 p-5 sm:flex-row sm:items-center"
                  >
                    <img
                      src={item.thumbnail || item.images?.[0]}
                      alt={item.title}
                      className="h-24 w-24 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium uppercase tracking-[0.24em] text-black dark:text-white">
                        {item.category}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm text-[#6B6B6B] dark:text-[#CCCCCC]">
                        {formatCurrency(item.price)} each
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        className="border border-black bg-black p-3 text-white dark:border-white dark:bg-white dark:text-black"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="min-w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        className="border border-black bg-black p-3 text-white dark:border-white dark:bg-white dark:text-black"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <div className="ml-auto flex items-center gap-4">
                      <p className="font-semibold">{formatCurrency(item.price * item.quantity)}</p>
                      <button
                        className="border border-black p-3 text-black dark:border-white dark:text-white"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="panel h-fit p-6">
                <h2 className="font-serif text-3xl font-semibold">Order Summary</h2>
                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B6B6B] dark:text-[#CCCCCC]">Subtotal</span>
                    <span>{formatCurrency(cartTotal)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B6B6B] dark:text-[#CCCCCC]">Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B6B6B] dark:text-[#CCCCCC]">Tax</span>
                    <span>{formatCurrency(taxAmount)}</span>
                  </div>
                  <div className="border-t border-dashed border-line pt-4 text-base font-semibold dark:border-[#2A2A2A]">
                    <div className="flex items-center justify-between">
                      <span>Total</span>
                      <span>{formatCurrency(finalTotal)}</span>
                    </div>
                  </div>
                </div>
                <Button className="mt-6 w-full" size="lg" onClick={handleCheckout}>
                  Checkout
                </Button>
              </aside>
            </div>
          )}
        </div>
      </section>
    </PageWrapper>
  );
}
