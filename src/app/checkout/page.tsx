"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CreditCard,
  Lock,
  ChevronRight,
  CheckCircle,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";
import { CheckoutFormData } from "@/types";

const initialForm: CheckoutFormData = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  postcode: "",
  country: "GB",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
  cardName: "",
};

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
  return digits;
}

function InputField({
  label,
  id,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-neutral-700 mb-1.5">
        {label}
      </label>
      <input
        id={id}
        className="w-full px-3.5 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-900 text-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
        {...props}
      />
    </div>
  );
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [form, setForm] = useState<CheckoutFormData>(initialForm);
  const [step, setStep] = useState<"details" | "payment" | "success">("details");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});

  const shipping = 0;
  const tax = totalPrice * 0.2;
  const orderTotal = totalPrice + shipping + tax;

  const update = (field: keyof CheckoutFormData, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validateDetails = () => {
    const newErrors: typeof errors = {};
    if (!form.email || !form.email.includes("@")) newErrors.email = "Valid email required";
    if (!form.firstName.trim()) newErrors.firstName = "First name required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name required";
    if (!form.address.trim()) newErrors.address = "Address required";
    if (!form.city.trim()) newErrors.city = "City required";
    if (!form.postcode.trim()) newErrors.postcode = "Postcode required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors: typeof errors = {};
    const cardDigits = form.cardNumber.replace(/\s/g, "");
    if (cardDigits.length < 16) newErrors.cardNumber = "Enter a valid 16-digit card number";
    if (!form.cardExpiry || form.cardExpiry.length < 5) newErrors.cardExpiry = "Enter expiry (MM/YY)";
    if (!form.cardCvc || form.cardCvc.length < 3) newErrors.cardCvc = "Enter 3-digit CVC";
    if (!form.cardName.trim()) newErrors.cardName = "Cardholder name required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDetailsNext = () => {
    if (validateDetails()) setStep("payment");
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePayment()) return;
    setLoading(true);
    // Simulate payment processing
    await new Promise((res) => setTimeout(res, 1800));
    setLoading(false);
    setStep("success");
    clearCart();
  };

  if (items.length === 0 && step !== "success") {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <ShoppingBag className="w-16 h-16 text-neutral-200 mx-auto mb-4" aria-hidden="true" />
        <h1 className="text-xl font-bold text-neutral-900 mb-2">Your cart is empty</h1>
        <p className="text-neutral-500 mb-6">Add some products before checking out.</p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-10">
          <CheckCircle
            className="w-16 h-16 text-emerald-500 mx-auto mb-6"
            aria-hidden="true"
          />
          <h1 className="text-2xl font-extrabold text-neutral-900 mb-2">
            Order confirmed!
          </h1>
          <p className="text-neutral-500 mb-2">
            Thank you, {form.firstName}! Your order has been placed.
          </p>
          <p className="text-sm text-neutral-400 mb-8">
            A confirmation email has been sent to{" "}
            <span className="font-medium text-neutral-700">{form.email}</span>.
          </p>
          <p className="text-sm font-medium text-neutral-500 mb-1">Order total</p>
          <p className="text-3xl font-extrabold text-indigo-600 mb-8">
            £{orderTotal.toFixed(2)}
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-indigo-600 transition-colors mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        Continue Shopping
      </Link>

      <h1 className="text-2xl font-extrabold text-neutral-900 mb-8">Checkout</h1>

      {/* Progress steps */}
      <div className="flex items-center gap-2 mb-8" aria-label="Checkout steps">
        {[
          { key: "details", label: "Delivery" },
          { key: "payment", label: "Payment" },
        ].map((s, i) => (
          <div key={s.key} className="flex items-center gap-2">
            <div
              className={`flex items-center gap-2 text-sm font-medium ${
                step === s.key
                  ? "text-indigo-600"
                  : step === "payment" && s.key === "details"
                  ? "text-emerald-600"
                  : "text-neutral-400"
              }`}
              aria-current={step === s.key ? "step" : undefined}
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  step === "payment" && s.key === "details"
                    ? "bg-emerald-100 text-emerald-700"
                    : step === s.key
                    ? "bg-indigo-600 text-white"
                    : "bg-neutral-100 text-neutral-400"
                }`}
              >
                {step === "payment" && s.key === "details" ? "✓" : i + 1}
              </span>
              {s.label}
            </div>
            {i < 1 && (
              <ChevronRight className="w-4 h-4 text-neutral-300" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <div className="lg:col-span-3 space-y-6">
          {step === "details" && (
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 space-y-6">
              <h2 className="text-lg font-bold text-neutral-900">Contact & Delivery</h2>

              <InputField
                label="Email address"
                id="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                aria-describedby={errors.email ? "email-error" : undefined}
                aria-invalid={!!errors.email}
                autoComplete="email"
              />
              {errors.email && (
                <p id="email-error" className="text-xs text-red-600 -mt-4" role="alert">
                  {errors.email}
                </p>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <InputField
                    label="First name"
                    id="firstName"
                    placeholder="Jane"
                    value={form.firstName}
                    onChange={(e) => update("firstName", e.target.value)}
                    aria-invalid={!!errors.firstName}
                    autoComplete="given-name"
                  />
                  {errors.firstName && (
                    <p className="text-xs text-red-600 mt-1" role="alert">
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <InputField
                    label="Last name"
                    id="lastName"
                    placeholder="Smith"
                    value={form.lastName}
                    onChange={(e) => update("lastName", e.target.value)}
                    aria-invalid={!!errors.lastName}
                    autoComplete="family-name"
                  />
                  {errors.lastName && (
                    <p className="text-xs text-red-600 mt-1" role="alert">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <InputField
                  label="Address"
                  id="address"
                  placeholder="123 Main Street"
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  aria-invalid={!!errors.address}
                  autoComplete="street-address"
                />
                {errors.address && (
                  <p className="text-xs text-red-600 mt-1" role="alert">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <InputField
                    label="City"
                    id="city"
                    placeholder="London"
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                    aria-invalid={!!errors.city}
                    autoComplete="address-level2"
                  />
                  {errors.city && (
                    <p className="text-xs text-red-600 mt-1" role="alert">
                      {errors.city}
                    </p>
                  )}
                </div>
                <div>
                  <InputField
                    label="Postcode"
                    id="postcode"
                    placeholder="SW1A 1AA"
                    value={form.postcode}
                    onChange={(e) => update("postcode", e.target.value.toUpperCase())}
                    aria-invalid={!!errors.postcode}
                    autoComplete="postal-code"
                  />
                  {errors.postcode && (
                    <p className="text-xs text-red-600 mt-1" role="alert">
                      {errors.postcode}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="country" className="block text-sm font-medium text-neutral-700 mb-1.5">
                  Country
                </label>
                <select
                  id="country"
                  value={form.country}
                  onChange={(e) => update("country", e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  autoComplete="country"
                >
                  <option value="GB">United Kingdom</option>
                  <option value="US">United States</option>
                  <option value="DE">Germany</option>
                  <option value="FR">France</option>
                  <option value="AU">Australia</option>
                </select>
              </div>

              <button
                onClick={handleDetailsNext}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {step === "payment" && (
            <form
              onSubmit={handlePayment}
              noValidate
              className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-neutral-900">Payment Details</h2>
                <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  Secure & encrypted
                </div>
              </div>

              <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-200">
                <p className="text-xs font-semibold text-indigo-600 mb-1 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4" aria-hidden="true" />
                  Demo mode — no real payment taken
                </p>
                <p className="text-xs text-neutral-500">
                  Enter any values in the fields below to simulate a successful payment.
                </p>
              </div>

              <div>
                <InputField
                  label="Card number"
                  id="cardNumber"
                  inputMode="numeric"
                  placeholder="1234 5678 9012 3456"
                  value={form.cardNumber}
                  onChange={(e) =>
                    update("cardNumber", formatCardNumber(e.target.value))
                  }
                  aria-invalid={!!errors.cardNumber}
                  autoComplete="cc-number"
                  maxLength={19}
                />
                {errors.cardNumber && (
                  <p className="text-xs text-red-600 mt-1" role="alert">
                    {errors.cardNumber}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <InputField
                    label="Expiry date"
                    id="cardExpiry"
                    inputMode="numeric"
                    placeholder="MM/YY"
                    value={form.cardExpiry}
                    onChange={(e) => update("cardExpiry", formatExpiry(e.target.value))}
                    aria-invalid={!!errors.cardExpiry}
                    autoComplete="cc-exp"
                    maxLength={5}
                  />
                  {errors.cardExpiry && (
                    <p className="text-xs text-red-600 mt-1" role="alert">
                      {errors.cardExpiry}
                    </p>
                  )}
                </div>
                <div>
                  <InputField
                    label="CVC"
                    id="cardCvc"
                    inputMode="numeric"
                    placeholder="123"
                    value={form.cardCvc}
                    onChange={(e) =>
                      update("cardCvc", e.target.value.replace(/\D/g, "").slice(0, 4))
                    }
                    aria-invalid={!!errors.cardCvc}
                    autoComplete="cc-csc"
                    maxLength={4}
                  />
                  {errors.cardCvc && (
                    <p className="text-xs text-red-600 mt-1" role="alert">
                      {errors.cardCvc}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <InputField
                  label="Name on card"
                  id="cardName"
                  placeholder="JANE SMITH"
                  value={form.cardName}
                  onChange={(e) => update("cardName", e.target.value.toUpperCase())}
                  aria-invalid={!!errors.cardName}
                  autoComplete="cc-name"
                />
                {errors.cardName && (
                  <p className="text-xs text-red-600 mt-1" role="alert">
                    {errors.cardName}
                  </p>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep("details")}
                  className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-[2] bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 text-white font-semibold py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 flex items-center justify-center gap-2"
                  aria-live="polite"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v8z"
                        />
                      </svg>
                      Processing…
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      Pay £{orderTotal.toFixed(2)}
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Order summary */}
        <aside className="lg:col-span-2" aria-label="Order summary">
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 sticky top-24">
            <h2 className="text-base font-bold text-neutral-900 mb-4">
              Order Summary
            </h2>
            <ul className="space-y-3 mb-5" aria-label="Cart items">
              {items.map((item) => (
                <li key={item.product.id} className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-neutral-50 border border-neutral-100 shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                    <span
                      className="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
                      aria-label={`Quantity: ${item.quantity}`}
                    >
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-900 truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-neutral-500">{item.product.category}</p>
                  </div>
                  <span className="text-sm font-semibold text-neutral-900 shrink-0">
                    £{(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-t border-neutral-100 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span>£{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>Shipping</span>
                <span className="text-emerald-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>VAT (20%)</span>
                <span>£{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-neutral-900 text-base pt-2 border-t border-neutral-100">
                <span>Total</span>
                <span>£{orderTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
