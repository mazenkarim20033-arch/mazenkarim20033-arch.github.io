/**
 * A stand-in for the Tably server that runs inside the page, for the portfolio demo.
 *
 * What is real: the bill view, every total, and the split rules come from the project's own Worker code
 * (`apps/worker/src/views.ts` and `compute.ts`), imported unchanged. What is re-created here: storage (memory only)
 * and the rules for joining, claiming and paying, written to match `apps/worker/src/app.ts` and `payments.ts`.
 * Everything resets when the page reloads. Nothing is sent anywhere. The sample bill is invented.
 */
import { publicView } from '@worker/views';
import type { Bundle, ClaimRow, ParticipantRow, PaymentRow } from '@worker/types';

const TOKEN = 'demo';
const PINNING = ['initiated', 'awaiting_confirmation', 'verified'];
const t0 = '2026-11-20T19:30:00.000Z';

const bundle: Bundle = {
  bill: {
    id: 'bill-demo', store: 'Sample Grill (invented)', receipt_date: '2026-11-20', currency: 'EGP',
    discounts: 0, tax: 16100, service: 13800, tip: 0, tax_included: 0, printed_total: 144900, status: 'open',
    payee_name: 'Layla (the host)', instapay_address: 'layla.demo@instapay', instapay_phone: null, instapay_link: null,
    payee_extra: JSON.stringify([{ kind: 'telda', value: '@layla.demo' }, { kind: 'cash' }]),
    version: 1, share_token: TOKEN, share_disabled: 0, share_expires_at: null, admin_token_hash: '', created_at: t0,
  },
  items: [
    ['Mixed grill', 1, 28500], ['Grilled chicken', 2, 36000], ['Kofta plate', 1, 19500], ['Fattoush', 1, 7500],
    ['Hummus', 2, 9000], ['Pepsi', 4, 6000], ['Baklava', 1, 8500],
  ].map(([description, quantity, line_total], position) => ({
    id: `item-${position}`, bill_id: 'bill-demo', position, description: description as string,
    quantity: quantity as number, line_total: line_total as number,
  })),
  people: ['Nour', 'Omar', 'Salma'].map((name, n): ParticipantRow => ({
    id: `p-${n}`, bill_id: 'bill-demo', name, name_key: name.toLowerCase(), secret_hash: `s-${n}`, created_at: t0,
    last_reminded_at: null, reminder_count: 0,
  })),
  claims: [
    { participant_id: 'p-0', item_id: 'item-1', units: 1, shared: 0 }, // Nour: one grilled chicken
    { participant_id: 'p-0', item_id: 'item-5', units: 1, shared: 0 }, //       and a Pepsi
    { participant_id: 'p-1', item_id: 'item-0', units: 1, shared: 0 }, // Omar: the mixed grill
    { participant_id: 'p-1', item_id: 'item-5', units: 1, shared: 0 }, //       and a Pepsi
    { participant_id: 'p-2', item_id: 'item-2', units: 1, shared: 0 }, // Salma: the kofta
    { participant_id: 'p-2', item_id: 'item-5', units: 1, shared: 0 }, //        a Pepsi
  ] as ClaimRow[],
  transfers: [],
  payments: [],
};

export class DemoError extends Error {
  constructor(public status: number, public detail: unknown) { super(String(detail)); }
}
const bump = () => { bundle.bill.version += 1; };
const secrets = new Map<string, string>(); // participant id -> secret (only for people who joined in this page)
let seq = 0;
const newId = () => `x${(seq += 1)}-${Math.random().toString(36).slice(2, 8)}`;
const REF = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const newReference = () => 'TBL-' + Array.from({ length: 6 }, () => REF[Math.floor(Math.random() * REF.length)]).join('');

const pinnedIds = () => new Set(bundle.payments.filter((p) => PINNING.includes(p.status)).map((p) => p.participant_id));

function who(h: Headers): ParticipantRow {
  const id = h.get('x-participant-id');
  const p = bundle.people.find((x) => x.id === id);
  if (!p || secrets.get(p.id) !== h.get('x-participant-token')) throw new DemoError(401, 'Join the bill first.');
  return p;
}

function setClaim(p: ParticipantRow, body: { item_id: string; units?: number; share?: boolean }) {
  const item = bundle.items.find((i) => i.id === body.item_id);
  if (!item) throw new DemoError(404, 'Item not found.');
  const locked = pinnedIds();
  const on = bundle.claims.filter((c) => c.item_id === item.id);
  const others = on.filter((c) => c.participant_id !== p.id);
  const othersExcl = others.filter((c) => !c.shared).reduce((s, c) => s + c.units, 0);
  const otherSharers = others.filter((c) => c.shared).length;
  const mine = on.find((c) => c.participant_id === p.id);
  const lockedMsg = { code: 'locked', message: "Payment for this has started, so it can't change. Ask the bill creator." };
  if (locked.has(p.id)) throw new DemoError(409, lockedMsg);
  if (on.some((c) => c.shared && locked.has(c.participant_id))) throw new DemoError(409, lockedMsg);

  const taken = (available: number) => new DemoError(409, { code: 'taken', available, message: 'Someone else already took that.' });
  if (body.share === true) {
    if (item.quantity - othersExcl < 1) throw taken(0);
    if (mine) { mine.shared = 1; mine.units = 0; } else bundle.claims.push({ participant_id: p.id, item_id: item.id, units: 0, shared: 1 });
  } else if (body.units) {
    const cap = item.quantity - othersExcl - (otherSharers ? 1 : 0);
    if (body.units > cap) throw taken(Math.max(cap, 0));
    if (mine) { mine.shared = 0; mine.units = body.units; } else bundle.claims.push({ participant_id: p.id, item_id: item.id, units: body.units, shared: 0 });
  } else if (mine && (body.units === 0 || (body.share === false && mine.shared))) {
    bundle.claims = bundle.claims.filter((c) => c !== mine);
  }
  bump();
}

function total(p: ParticipantRow): number {
  return publicView(bundle).participants.find((r) => r.id === p.id)?.total ?? 0;
}

const payload = (pay: PaymentRow) => ({
  payment: { id: pay.id, status: pay.status, amount: pay.amount, currency: pay.currency, reference: pay.reference, provider: pay.provider },
  instructions: {
    provider: pay.provider, payee_name: bundle.bill.payee_name, instapay_address: bundle.bill.instapay_address,
    instapay_phone: null, instapay_link: null, amount: pay.amount, currency: pay.currency, reference: pay.reference,
    steps: [
      `Open your banking app or InstaPay and send exactly the amount to ${bundle.bill.payee_name}.`,
      `Put ${pay.reference} in the transfer note so they can match it.`,
      'Come back here and tap "I\'ve paid". It is only marked paid once they confirm they received it.',
    ],
  },
});

function paymentOf(p: ParticipantRow, id: string): PaymentRow {
  const pay = bundle.payments.find((x) => x.id === id && x.participant_id === p.id);
  if (!pay) throw new DemoError(404, 'Payment not found.');
  return pay;
}

/** Handle one request. Returns the JSON body and status, or throws DemoError. */
export function handle(method: string, path: string, headers: Headers, rawBody: string): { status: number; body: unknown } {
  const m = path.match(/^\/api\/s\/([\w-]+)(\/.*)?$/);
  if (!m || m[1] !== TOKEN) throw new DemoError(404, 'Bill not found.');
  const rest = m[2] ?? '';
  const body = rawBody ? JSON.parse(rawBody) : {};

  if (method === 'GET' && rest === '') return { status: 200, body: publicView(bundle) };
  if (method === 'GET' && rest === '/version') return { status: 200, body: { version: bundle.bill.version, status: bundle.bill.status } };

  if (method === 'POST' && rest === '/participants') {
    const name = String(body.name ?? '').trim();
    if (!name || name.length > 40) throw new DemoError(422, [{ msg: 'Enter a name up to 40 letters.' }]);
    if (bundle.people.some((p) => p.name_key === name.toLowerCase())) {
      throw new DemoError(409, 'Someone already uses that name on this bill. Try adding an initial.');
    }
    const id = newId();
    const secret = newId();
    secrets.set(id, secret);
    bundle.people.push({ id, bill_id: bundle.bill.id, name, name_key: name.toLowerCase(), secret_hash: secret, created_at: new Date().toISOString(), last_reminded_at: null, reminder_count: 0 });
    bump();
    return { status: 201, body: { participant_id: id, participant_token: secret, name } };
  }

  if (method === 'PUT' && rest === '/claims') {
    setClaim(who(headers), body);
    return { status: 200, body: publicView(bundle) };
  }

  if (method === 'POST' && rest === '/payments') {
    const me = who(headers);
    const existing = bundle.payments.find((p) => p.participant_id === me.id && PINNING.includes(p.status));
    if (existing) return { status: 201, body: payload(existing) };
    const amount = total(me);
    if (amount <= 0) throw new DemoError(409, { code: 'nothing_due', message: 'You have nothing to pay yet. Pick your items first.' });
    const pay: PaymentRow = {
      id: newId(), bill_id: bundle.bill.id, participant_id: me.id, provider: 'manual_instapay', amount, currency: 'EGP',
      status: 'initiated', reference: newReference(), external_id: null, payer_note: null, idempotency_key: headers.get('idempotency-key'),
      created_at: new Date().toISOString(), expires_at: null,
    };
    bundle.payments.push(pay);
    bump();
    return { status: 201, body: payload(pay) };
  }

  const pm = rest.match(/^\/payments\/([\w-]+)(\/paid|\/cancel)?$/);
  if (pm) {
    const me = who(headers);
    const pay = paymentOf(me, pm[1]!);
    if (method === 'GET' && !pm[2]) return { status: 200, body: payload(pay) };
    if (method === 'POST' && pm[2] === '/paid') {
      if (pay.status !== 'initiated') throw new DemoError(409, `A payment that is ${pay.status.replace('_', ' ')} cannot be changed that way.`);
      if (body.payer_note) pay.payer_note = String(body.payer_note).slice(0, 80);
      pay.status = 'awaiting_confirmation';
      bump();
      return { status: 200, body: payload(pay) };
    }
    if (method === 'POST' && pm[2] === '/cancel') {
      if (!['initiated', 'awaiting_confirmation'].includes(pay.status)) throw new DemoError(409, `A payment that is ${pay.status.replace('_', ' ')} cannot be changed that way.`);
      pay.status = 'cancelled';
      bump();
      return { status: 200, body: payload(pay) };
    }
  }
  throw new DemoError(404, 'Not found.');
}

/** Replace `fetch` for /api/ calls so the real web page runs against the in-page server. */
export function install() {
  const real = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.pathname : input.url;
    if (!url.startsWith('/api/')) return real(input, init);
    await new Promise((r) => setTimeout(r, 60)); // a little latency so taps feel like a network call
    try {
      const r = handle(init?.method ?? 'GET', url, new Headers(init?.headers), typeof init?.body === 'string' ? init.body : '');
      return new Response(JSON.stringify(r.body), { status: r.status, headers: { 'Content-Type': 'application/json' } });
    } catch (e) {
      if (e instanceof DemoError) return new Response(JSON.stringify({ detail: e.detail }), { status: e.status, headers: { 'Content-Type': 'application/json' } });
      throw e;
    }
  };
}
