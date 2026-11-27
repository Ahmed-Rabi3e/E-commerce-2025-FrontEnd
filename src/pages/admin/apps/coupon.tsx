import { FormEvent, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import AdminPageHeader from "../../../components/admin/AdminPageHeader";
import AdminSidebar from "../../../components/admin/AdminSidebar";
import { useNewCouponMutation } from "../../../redux/api/paymentAPI";
import { responseToast } from "../../../utils/features";

const allLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const allNumbers = "1234567890";
const allSymbols = "!@#$%^&*()_+";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

const Coupon = () => {
  const [newCouponMutation, { isLoading: isSaving }] = useNewCouponMutation();
  const [size, setSize] = useState<number>(100);
  const [prefix, setPrefix] = useState<string>("");
  const [includeNumbers, setIncludeNumbers] = useState<boolean>(false);
  const [includeCharacters, setIncludeCharacters] = useState<boolean>(false);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [coupon, setCoupon] = useState<string>("");

  const copyText = async () => {
    try {
      await window.navigator.clipboard.writeText(coupon);
      setIsCopied(true);
    } catch {
      setIsCopied(false);
      toast.error(
        "Copy is unavailable. You can select and copy the code manually."
      );
    }
  };

  const submitHandler = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!includeNumbers && !includeCharacters && !includeSymbols) {
      toast.error("Please select at least one character type.");
      return;
    }

    if (size < 100 || size > 500000) {
      toast.error("Discount amount must be between $100 and $500,000.");
      return;
    }

    let result = prefix;
    const loopLength = 10 - result.length;

    for (let i = 0; i < loopLength; i++) {
      let availableCharacters = "";
      if (includeCharacters) availableCharacters += allLetters;
      if (includeNumbers) availableCharacters += allNumbers;
      if (includeSymbols) availableCharacters += allSymbols;

      const randomIndex = Math.floor(
        Math.random() * availableCharacters.length
      );
      result += availableCharacters[randomIndex];
    }

    setCoupon(result);
  };

  const saveCoupon = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!coupon) return;

    const response = await newCouponMutation({ coupon, amount: size });
    responseToast(response, null, "");
    if ("data" in response) setCoupon("");
  };

  useEffect(() => {
    setIsCopied(false);
  }, [coupon]);

  return (
    <div className="admin-container dashboard-layout admin-route-layout">
      <AdminSidebar />
      <main className="admin-route-main">
        <AdminPageHeader
          title="Coupon builder"
          description="Generate a unique discount code and add it to your store."
          action={
            <Link to="/admin/app/coupons" className="admin-primary-button">
              View all coupons
            </Link>
          }
        />
        <div className="admin-route-content coupon-page-content">
          <div className="coupon-tool-grid">
            <section className="admin-app-card coupon-config-card">
              <div className="admin-app-card-heading">
                <span className="admin-app-card-kicker">CONFIGURATION</span>
                <h2>Set up your coupon</h2>
                <p>Choose the discount and define how the code is generated.</p>
              </div>

              <form className="coupon-generator-form" onSubmit={submitHandler}>
                <label className="coupon-field">
                  <span>Code prefix <small>Optional</small></span>
                  <input
                    type="text"
                    placeholder="e.g. SUMMER"
                    value={prefix}
                    onChange={(event) => setPrefix(event.target.value)}
                    maxLength={10}
                  />
                </label>

                <label className="coupon-field">
                  <span>Discount amount</span>
                  <div className="coupon-amount-input">
                    <span>$</span>
                    <input
                      type="number"
                      value={size}
                      onChange={(event) => setSize(Number(event.target.value))}
                      min={100}
                      max={500000}
                      step={1}
                      required
                    />
                  </div>
                </label>

                <fieldset className="coupon-character-options">
                  <legend>Include in code</legend>
                  <div className="coupon-checkbox-list">
                    <label>
                      <input
                        type="checkbox"
                        checked={includeCharacters}
                        onChange={() =>
                          setIncludeCharacters((previous) => !previous)
                        }
                      />
                      Letters
                    </label>
                    <label>
                      <input
                        type="checkbox"
                        checked={includeNumbers}
                        onChange={() =>
                          setIncludeNumbers((previous) => !previous)
                        }
                      />
                      Numbers
                    </label>
                    <label>
                      <input
                        type="checkbox"
                        checked={includeSymbols}
                        onChange={() =>
                          setIncludeSymbols((previous) => !previous)
                        }
                      />
                      Symbols
                    </label>
                  </div>
                </fieldset>

                <button
                  className="admin-primary-button"
                  type="submit"
                  disabled={isSaving}
                >
                  Generate code
                </button>
              </form>
            </section>

            <section className="admin-app-card coupon-preview-card">
              <div className="admin-app-card-heading">
                <span className="admin-app-card-kicker">PREVIEW</span>
                <h2>Your new coupon</h2>
                <p>Review the code before saving it to your store.</p>
              </div>

              <div
                className={`coupon-preview-value${
                  coupon ? " has-coupon" : ""
                }`}
                aria-live="polite"
              >
                {coupon ? (
                  <>
                    <code>{coupon}</code>
                    <button
                      type="button"
                      className="coupon-copy-button"
                      onClick={copyText}
                    >
                      {isCopied ? "Copied" : "Copy code"}
                    </button>
                  </>
                ) : (
                  <span>Your generated code will appear here.</span>
                )}
              </div>

              <div className="coupon-discount-summary">
                <span>Discount value</span>
                <strong>{formatCurrency(size)}</strong>
              </div>

              <form className="coupon-save-form" onSubmit={saveCoupon}>
                <button
                  type="submit"
                  className="admin-primary-button"
                  disabled={!coupon || isSaving}
                >
                  {isSaving ? "Saving..." : "Save coupon"}
                </button>
              </form>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Coupon;
