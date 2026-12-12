"use client";

/* ************************************************************
   Passes and memberships.

   Momence's own page lists all 24 of these as grey chips in one
   undifferentiated block, which tells a first-time visitor
   nothing, and 24 cards open at once is not much better. So
   they are grouped, and every group starts shut.

   What is on a shut row has to be enough to choose by, or the
   whole thing is just a list of doors: each row carries how
   many options are inside and the lowest price among them.

   Every card leaves for Momence's checkout for that product.
   Nothing here takes a payment. See src/lib/momence.ts.
************************************************************ */

import { useState } from "react";
import { MOMENCE_GIFT_CARDS_URL } from "@/config/momence";
import type { Pass, PassGroup } from "@/lib/momence-passes";
import { formatPrice } from "./format";

/* ============ ONE CARD ============ */

type CardProps = {
    href: string;
    meta: string;
    name: string;
    price: string;
    each?: string | null;
    validity?: string | null;
    /** What a screen reader hears in place of the card's layout. */
    spoken: string;
};

function Card({ href, meta, name, price, each, validity, spoken }: CardProps) {
    return (
        <a className="tbm-pass" href={href} target="_blank" rel="noopener noreferrer">
            <span className="tbm-pass-meta">{meta}</span>
            <span className="tbm-pass-name">{name}</span>
            <span className="tbm-pass-price">
                {price}
                {each ? <span className="tbm-pass-each">{each}</span> : null}
            </span>
            {validity ? <span className="tbm-pass-validity">{validity}</span> : null}
            <span className="tbm-pass-go" aria-hidden="true">
                Buy
            </span>
            <span className="tbm-sr-only">{spoken}</span>
        </a>
    );
}

function PassCard({ pass }: { pass: Pass }) {
    return (
        <Card
            href={pass.href}
            meta={pass.meta}
            name={pass.name}
            price={formatPrice(pass.price)}
            each={pass.perClass !== null ? `${formatPrice(pass.perClass)} a class` : null}
            validity={pass.validity}
            /* The card reads fine on screen but makes a poor link name
               out of context, so this gives the product's full Momence
               name instead. */
            spoken={`${pass.fullName}, ${formatPrice(pass.price)}, opens in a new tab`}
        />
    );
}

/* ============ ONE GROUP ============ */

type Section = {
    key: string;
    label: string;
    note: string;
    /** Shown on the shut row, to the right of the label. */
    summary: string;
    body: React.ReactNode;
};

function Accordion({ section }: { section: Section }) {
    const [open, setOpen] = useState(false);
    const panelId = `tbm-pass-panel-${section.key}`;

    return (
        <div className="tbm-pass-group">
            <button
                type="button"
                className="tbm-pass-toggle"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((was) => !was)}
            >
                <span className="tbm-pass-toggle-label">{section.label}</span>
                <span className="tbm-pass-toggle-sum">{section.summary}</span>
                <span className="tbm-pass-toggle-mark" aria-hidden="true">
                    {open ? "−" : "+"}
                </span>
            </button>

            {/* Taken out of the document when shut rather than hidden
                with CSS, so a closed group is not 24 links a screen
                reader or a search engine still has to wade through. */}
            {open ? (
                <div id={panelId} className="tbm-pass-panel">
                    {section.note ? <p className="tbm-pass-note">{section.note}</p> : null}
                    {section.body}
                </div>
            ) : null}
        </div>
    );
}

/* ============ THE SECTION ============ */

function summarise(passes: Pass[]): string {
    const count = passes.length === 1 ? "1 option" : `${passes.length} options`;
    const cheapest = Math.min(...passes.map((p) => p.price));
    return `${count}, from ${formatPrice(cheapest)}`;
}

export default function PassGrid({ groups }: { groups: PassGroup[] }) {
    if (groups.length === 0) return null;

    const sections: Section[] = groups.map((group) => ({
        key: group.key,
        label: group.label,
        note: group.note,
        summary: summarise(group.passes),
        body: (
            <div className="tbm-pass-grid">
                {group.passes.map((pass) => (
                    <PassCard key={pass.id} pass={pass} />
                ))}
            </div>
        ),
    }));

    sections.push({
        key: "gift-cards",
        label: "Gift cards",
        note: "Any amount, sent by email. They pick the class.",
        summary: "Any amount",
        body: (
            <div className="tbm-pass-grid">
                <Card
                    href={MOMENCE_GIFT_CARDS_URL}
                    meta="For someone else"
                    name="Gift card"
                    price="You choose"
                    validity="They pick the class"
                    spoken="Buy a gift card, opens in a new tab"
                />
            </div>
        ),
    });

    return (
        <section id="passes" style={{ background: "var(--tbm-cream)", color: "var(--tbm-ink)" }}>
            <div className="tbm-wrap" style={{ paddingTop: 64, paddingBottom: 8 }}>
                <h2 className="tbm-pass-h">Passes and memberships</h2>
                <p className="tbm-pass-sub">
                    Prices come straight from the studio&rsquo;s booking system, so what
                    you see here is what you pay. Open a section to see what is in it.
                    Buying finishes on Momence.
                </p>

                <div className="tbm-pass-list">
                    {sections.map((section) => (
                        <Accordion key={section.key} section={section} />
                    ))}
                </div>
            </div>
        </section>
    );
}
