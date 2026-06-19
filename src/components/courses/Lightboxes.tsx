import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cartStore, useCart } from "@/lib/cart-store";
import { lightboxStore, useLightbox } from "@/lib/lightbox-store";
import { COMBOS, combosContaining, getCombo, getOffering } from "@/lib/courses-data";
import { formatPrice } from "@/lib/format";

export function Lightboxes() {
  const { open } = useLightbox();
  const close = () => lightboxStore.close();
  return (
    <Dialog
      open={open !== null}
      onOpenChange={(v) => {
        if (!v) close();
      }}
    >
      <DialogContent>
        {open === "L1" && <L1Confirm />}
        {open === "L2" && <L2ComboSelector />}
        {open === "L3" && <L3QuickInfo />}
        {open === "L4" && <L4MiniCart />}
        {open === "L5" && <L5Enquiry />}
        {open === "CHECKOUT" && <CheckoutStub />}
      </DialogContent>
    </Dialog>
  );
}

function L1Confirm() {
  const { ctx } = useLightbox();
  const navigate = useNavigate();
  return (
    <>
      <DialogHeader>
        <DialogTitle>Added to cart</DialogTitle>
        <DialogDescription>
          {ctx.title ?? "Item"} · {formatPrice(ctx.price ?? 0)}
        </DialogDescription>
      </DialogHeader>
      <DialogFooter className="gap-2">
        <Button variant="outline" onClick={() => lightboxStore.close()}>
          Continue Shopping
        </Button>
        <Button
          onClick={() => {
            lightboxStore.close();
            navigate({ to: "/cart" });
          }}
        >
          Go to Cart
        </Button>
      </DialogFooter>
    </>
  );
}

function L2ComboSelector() {
  const { ctx } = useLightbox();
  const list = ctx.originatingOfferingSlug ? combosContaining(ctx.originatingOfferingSlug) : COMBOS;
  const initial = ctx.preselectedComboSlug ?? list[0]?.slug ?? "";
  const [selected, setSelected] = useState(initial);
  const empty = list.length === 0;
  return (
    <>
      <DialogHeader>
        <DialogTitle>Choose a Combo</DialogTitle>
        <DialogDescription>Pick a combo that includes this offering.</DialogDescription>
      </DialogHeader>
      {empty ? (
        <p className="text-sm text-muted-foreground">No combos include this offering yet.</p>
      ) : (
        <ul className="space-y-2">
          {list.map((c) => (
            <li key={c.slug}>
              <label className="flex cursor-pointer items-start gap-2 rounded-md border p-3 transition-colors hover:bg-accent has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <input
                  type="radio"
                  name="combo"
                  className="mt-1"
                  checked={selected === c.slug}
                  onChange={() => setSelected(c.slug)}
                />
                <span>
                  <span className="block font-medium">{c.title}</span>
                  <span className="block text-xs text-muted-foreground">{c.summary}</span>
                  <span className="block text-xs">
                    <span className="font-medium">{formatPrice(c.priceCurrent)}</span> ·{" "}
                    {c.savingsLabel}
                  </span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
      <DialogFooter className="gap-2">
        <Button variant="outline" onClick={() => lightboxStore.close()}>
          Cancel
        </Button>
        <Button
          disabled={empty || !selected}
          onClick={() => {
            const combo = getCombo(selected);
            if (!combo) return;
            cartStore.add(combo.slug, "combo");
            lightboxStore.open("L1", { title: combo.title, price: combo.priceCurrent });
          }}
        >
          Add to Cart
        </Button>
      </DialogFooter>
    </>
  );
}

function L3QuickInfo() {
  const { ctx } = useLightbox();
  const navigate = useNavigate();
  const o = ctx.offeringSlug ? getOffering(ctx.offeringSlug) : undefined;
  if (!o) {
    return (
      <>
        <DialogHeader>
          <DialogTitle>Quick info</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">No offering selected.</p>
      </>
    );
  }
  return (
    <>
      <DialogHeader>
        <DialogTitle>{o.title}</DialogTitle>
        <DialogDescription>{o.summary}</DialogDescription>
      </DialogHeader>
      <DialogFooter className="gap-2">
        <Button
          variant="outline"
          onClick={() => {
            lightboxStore.close();
            navigate({ to: "/courses/$slug", params: { slug: o.slug } });
          }}
        >
          View Full Page
        </Button>
        <Button
          onClick={() => {
            cartStore.add(o.slug, "offering");
            lightboxStore.open("L1", { title: o.title, price: o.priceCurrent });
          }}
        >
          Add to Cart
        </Button>
      </DialogFooter>
    </>
  );
}

function L4MiniCart() {
  const navigate = useNavigate();
  const { items, itemCount, subtotal } = useCart();
  return (
    <>
      <DialogHeader>
        <DialogTitle>Your Cart</DialogTitle>
        <DialogDescription>
          {itemCount} item{itemCount === 1 ? "" : "s"} · Subtotal: {formatPrice(subtotal)}
        </DialogDescription>
      </DialogHeader>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">Your cart is empty.</p>
      ) : (
        <ul className="space-y-2 max-h-72 overflow-auto">
          {items.map((i) => (
            <li
              key={`${i.type}:${i.slug}`}
              className="flex items-center justify-between gap-3 rounded-md border p-2 text-sm"
            >
              <div>
                <div className="font-medium">{i.title}</div>
                <div className="text-xs text-muted-foreground capitalize">
                  {i.type} · qty {i.qty} · {formatPrice(i.priceCurrent)}
                </div>
              </div>
              <Button size="sm" variant="ghost" onClick={() => cartStore.remove(i.slug, i.type)}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
      )}
      <DialogFooter className="gap-2">
        <Button variant="outline" onClick={() => lightboxStore.close()}>
          Close
        </Button>
        <Button
          onClick={() => {
            lightboxStore.close();
            navigate({ to: "/cart" });
          }}
        >
          View Cart
        </Button>
      </DialogFooter>
    </>
  );
}

function L5Enquiry() {
  const { ctx } = useLightbox();
  const [submitted, setSubmitted] = useState(false);
  return (
    <>
      <DialogHeader>
        <DialogTitle>Talk to us</DialogTitle>
        <DialogDescription>
          We'll get back to you shortly. (Mock form — no backend)
        </DialogDescription>
      </DialogHeader>
      {submitted ? (
        <div className="space-y-3">
          <p className="text-sm">Thanks! Your enquiry was received — we'll be in touch shortly.</p>
          <Button
            onClick={() => {
              setSubmitted(false);
              lightboxStore.close();
            }}
          >
            Close
          </Button>
        </div>
      ) : (
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="space-y-1">
            <Label>Name</Label>
            <Input placeholder="Your name" required />
          </div>
          <div className="space-y-1">
            <Label>Email</Label>
            <Input type="email" placeholder="you@example.com" required />
          </div>
          <div className="space-y-1">
            <Label>Phone</Label>
            <Input placeholder="+91 98765 43210" />
          </div>
          <div className="space-y-1">
            <Label>Offering</Label>
            <Input defaultValue={ctx.prefilledOffering ?? ""} placeholder="Offering of interest" />
          </div>
          <div className="space-y-1">
            <Label>Message</Label>
            <Textarea placeholder="How can we help?" />
          </div>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => lightboxStore.close()}>
              Cancel
            </Button>
            <Button type="submit">Submit</Button>
          </DialogFooter>
        </form>
      )}
    </>
  );
}

function CheckoutStub() {
  return (
    <>
      <DialogHeader>
        <DialogTitle>Checkout coming soon</DialogTitle>
        <DialogDescription>
          Payments aren't enabled in this prototype — your selection stays saved in the cart.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <Button onClick={() => lightboxStore.close()}>Close</Button>
      </DialogFooter>
    </>
  );
}
