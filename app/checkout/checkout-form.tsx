"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../cart-context";
import { formatBRL } from "@/lib/format";
import { lineTotalCents } from "@/lib/order";

export function CheckoutForm() {
  const { ready, lines, subtotalCents, clear } = useCart();
  const [done, setDone] = useState(false);
  if (!ready) return <p className="wrap py-20">Carregando pedido…</p>;

  return (
    <section className="mx-auto max-w-xl px-6 py-16 md:py-24" aria-live="polite">
      {done || !lines.length ? (
        <div className="text-center">
          {done && <span aria-hidden className="mx-auto mb-6 grid size-14 place-items-center rounded-full bg-ink text-2xl text-paper">✓</span>}
          <h1 className="font-display text-5xl">{done ? "Seu pedido foi concluído!" : "Seu carrinho está vazio"}</h1>
          {done && <p className="mt-5 text-stone-dark">Esta foi uma simulação. Nenhum pedido foi enviado ao açougue e nenhuma cobrança foi feita.</p>}
          <Link href="/produtos" className="btn btn-solid mt-8">Voltar aos cortes</Link>
        </div>
      ) : (
        <>
          <h1 className="font-display text-5xl">Confira seu pedido</h1>
          <ul className="mt-8">
            {lines.map(({ product, qty }) => (
              <li key={product.id} className="flex justify-between gap-4 border-b border-line py-4">
                <span>{qty} × {product.name}</span>
                <span className="whitespace-nowrap tabular">{formatBRL(lineTotalCents({ product, qty }))}</span>
              </li>
            ))}
          </ul>
          <p className="flex justify-between py-5 text-lg font-semibold">Total estimado <span>{formatBRL(subtotalCents)}</span></p>
          <p className="text-sm text-stone-dark">Pedido demonstrativo, sem pagamento ou entrega.</p>
          <button type="button" className="btn btn-solid mt-6 w-full" onClick={() => {
            setDone(true);
            clear();
            window.scrollTo(0, 0);
          }}>Concluir pedido</button>
          <Link href="/carrinho" className="mt-5 block text-center underline">Editar carrinho</Link>
        </>
      )}
    </section>
  );
}
