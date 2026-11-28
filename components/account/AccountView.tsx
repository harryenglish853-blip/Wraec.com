"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button, LinkButton } from "@/components/ui/Button";
import { CurrencySelect } from "@/components/ui/CurrencySelect";
import { TLink } from "@/components/ui/TLink";
import { createStore, useHydrated, useStore } from "@/lib/store/persistent";
import { useAccount, useCart, useWishlist } from "@/lib/store/shop";
import type { Account } from "@/lib/store/shop";
import { EASE_LUXE, isValidEmail } from "@/lib/utils";

/**
 * PREVIEW ACCOUNTS. Profiles live in this browser only and there is no
 * password: nothing here pretends to be a secure login. Swap `useAccount`
 * and this registry for your authentication provider (see README).
 */
const profiles = createStore<Record<string, Account>>({}, "wraec.profiles.v1", (raw) =>
  raw && typeof raw === "object" ? (raw as Record<string, Account>) : {},
);

function PreviewNotice() {
  return (
    <p className="border-l border-gold pl-4 text-[0.8125rem] leading-relaxed text-graphite">
      <strong className="font-normal text-ink">Preview accounts.</strong> Your profile is kept privately on this device.
      Secure online accounts, with order history across devices, open when the house&apos;s client platform is connected.
    </p>
  );
}

function SignIn() {
  const registry = useStore(profiles);
  const { signIn } = useAccount();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const key = email.trim().toLowerCase();
        if (!isValidEmail(key)) return setError("Please enter a valid email address.");
        const found = registry[key];
        if (!found) return setError("No account for this email on this device. Create one opposite.");
        signIn(found);
      }}
    >
      <h2 className="font-serif text-3xl">Sign in</h2>
      <p className="mt-3 text-[0.875rem] text-graphite">Return to an account created on this device.</p>
      <label htmlFor="signin-email" className="label-sm mt-10 block text-stone">
        Email
      </label>
      <input
        id="signin-email"
        type="email"
        autoComplete="email"
        className="field"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setError("");
        }}
        aria-describedby="signin-error"
        aria-invalid={Boolean(error)}
      />
      <p id="signin-error" aria-live="polite" className="mt-2 min-h-5 text-[0.8125rem] text-[#8a2f22]">
        {error}
      </p>
      <Button type="submit" className="mt-6 w-full" variant="outline-dark">
        Sign In
      </Button>
    </form>
  );
}

function Register() {
  const { signIn } = useAccount();
  const [f, setF] = useState({ firstName: "", lastName: "", email: "", newsletter: false });
  const [error, setError] = useState("");
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!f.firstName.trim() || !f.lastName.trim()) return setError("Please enter your first and last name.");
        if (!isValidEmail(f.email)) return setError("Please enter a valid email address.");
        const account: Account = {
          firstName: f.firstName.trim(),
          lastName: f.lastName.trim(),
          email: f.email.trim().toLowerCase(),
          newsletter: f.newsletter,
          createdAt: new Date().toISOString(),
        };
        profiles.set((prev) => ({ ...prev, [account.email]: account }));
        signIn(account);
      }}
    >
      <h2 className="font-serif text-3xl">Create an account</h2>
      <p className="mt-3 text-[0.875rem] text-graphite">Save your details, wishlist and preferences.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="reg-first" className="label-sm text-stone">
            First name
          </label>
          <input id="reg-first" autoComplete="given-name" className="field" value={f.firstName} onChange={(e) => setF({ ...f, firstName: e.target.value })} />
        </div>
        <div>
          <label htmlFor="reg-last" className="label-sm text-stone">
            Last name
          </label>
          <input id="reg-last" autoComplete="family-name" className="field" value={f.lastName} onChange={(e) => setF({ ...f, lastName: e.target.value })} />
        </div>
      </div>
      <label htmlFor="reg-email" className="label-sm mt-6 block text-stone">
        Email
      </label>
      <input id="reg-email" type="email" autoComplete="email" className="field" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <label className="mt-6 flex items-start gap-3 text-[0.8125rem] text-graphite">
        <input type="checkbox" className="mt-0.5 accent-gold" checked={f.newsletter} onChange={(e) => setF({ ...f, newsletter: e.target.checked })} />
        Receive letters from the house — new collections and private appointments.
      </label>
      <p aria-live="polite" className="mt-3 min-h-5 text-[0.8125rem] text-[#8a2f22]">
        {error}
      </p>
      <Button type="submit" className="mt-4 w-full">
        Create Account
      </Button>
    </form>
  );
}

function Dashboard({ account }: { account: Account }) {
  const { signOut, update } = useAccount();
  const wishlist = useWishlist();
  const cart = useCart();
  const [first, setFirst] = useState(account.firstName);
  const [last, setLast] = useState(account.lastName);
  const [saved, setSaved] = useState(false);
  const since = new Date(account.createdAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-x-8">
      <div className="lg:col-span-4">
        <p className="eyebrow text-gold">Welcome</p>
        <p className="display mt-4 text-6xl">{account.firstName}.</p>
        <p className="mt-4 text-[0.875rem] text-graphite">
          {account.email} · Client since {since}
        </p>
        <button type="button" onClick={signOut} className="eyebrow link-static mt-10">
          Sign out
        </button>
      </div>
      <div className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:col-span-8">
        <section className="bg-ivory p-6 md:p-10">
          <h2 className="eyebrow">Orders</h2>
          <p className="mt-6 font-serif text-2xl">No orders yet.</p>
          <p className="mt-3 text-[0.8125rem] leading-relaxed text-graphite">
            Order history appears here once accounts are connected to the house&apos;s commerce platform. You currently
            have {cart.count} {cart.count === 1 ? "piece" : "pieces"} in your bag.
          </p>
          <TLink href="/bag" className="eyebrow link-static mt-6 inline-block">
            View bag
          </TLink>
        </section>
        <section className="bg-ivory p-6 md:p-10">
          <h2 className="eyebrow">Wishlist</h2>
          <p className="mt-6 font-serif text-2xl">
            {wishlist.count} saved {wishlist.count === 1 ? "piece" : "pieces"}
          </p>
          <TLink href="/wishlist" className="eyebrow link-static mt-6 inline-block">
            View wishlist
          </TLink>
        </section>
        <section className="bg-ivory p-6 md:p-10">
          <h2 className="eyebrow">Profile</h2>
          <form
            className="mt-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!first.trim() || !last.trim()) return;
              const next = { ...account, firstName: first.trim(), lastName: last.trim() };
              update(next);
              profiles.set((prev) => ({ ...prev, [account.email]: next }));
              setSaved(true);
            }}
          >
            <label htmlFor="p-first" className="label-sm mt-4 block text-stone">
              First name
            </label>
            <input id="p-first" className="field" value={first} onChange={(e) => { setFirst(e.target.value); setSaved(false); }} />
            <label htmlFor="p-last" className="label-sm mt-4 block text-stone">
              Last name
            </label>
            <input id="p-last" className="field" value={last} onChange={(e) => { setLast(e.target.value); setSaved(false); }} />
            <div className="mt-6 flex items-center gap-4">
              <Button type="submit" variant="outline-dark" className="min-h-11 px-6">
                Save
              </Button>
              <span aria-live="polite" className="label-sm text-stone">
                {saved ? "Saved" : ""}
              </span>
            </div>
          </form>
        </section>
        <section className="bg-ivory p-6 md:p-10">
          <h2 className="eyebrow">Preferences</h2>
          <label className="mt-6 flex items-start gap-3 text-[0.875rem] text-graphite">
            <input
              type="checkbox"
              className="mt-1 accent-gold"
              checked={account.newsletter}
              onChange={(e) => {
                update({ newsletter: e.target.checked });
                profiles.set((prev) => ({ ...prev, [account.email]: { ...account, newsletter: e.target.checked } }));
              }}
            />
            Letters from the house
          </label>
          <CurrencySelect className="mt-8 text-ink" label="Currency" />
        </section>
      </div>
    </div>
  );
}

export function AccountView() {
  const { account } = useAccount();
  const hydrated = useHydrated();
  if (!hydrated) return <div className="min-h-[40vh]" aria-busy="true" />;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={account ? "in" : "out"}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: EASE_LUXE }}
      >
        {account ? (
          <Dashboard account={account} />
        ) : (
          <div className="grid gap-16 md:grid-cols-2 md:gap-x-16 lg:gap-x-28">
            <div>
              <SignIn />
              <div className="mt-14">
                <PreviewNotice />
              </div>
            </div>
            <Register />
          </div>
        )}
        {!account && (
          <div className="mt-20 border-t border-ink/10 pt-10">
            <LinkButton href="/collections/ready-to-wear" variant="outline-dark">
              Continue shopping
            </LinkButton>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
