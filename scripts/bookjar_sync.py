#!/usr/bin/env python3
"""Book jar robot: turns Shopify "Book jar" orders into the jar tally and thank-you slips.

Runs on a schedule from .github/workflows/bookjar-sync.yml. Standard library only.

What it does each run:
  1. Reads every order since STATE["since"] that has the Book jar product in it.
  2. Adds each new paid order to the tally (bookjar/jar.json "given") right away.
     Totals are only dollar amounts, so they go up with no OK needed.
  3. Gives each new gift the next slip number (BJ-000N) and decides its slip:
       - anonymous, no note           -> slip goes up as "From a neighbor." (nothing to check)
       - a name or a note             -> waits until the owner tags the order in Shopify:
             slip-ok    post it with their name and note
             slip-anon  post it as "From a neighbor." with no name or note
             slip-no    no slip (the money still counts)
     Names and notes never leave Shopify until the owner tags the order, because this repo is public.
  4. Refunded or cancelled jar money comes back out of the tally.

Cash gifts and hand-made slips still go in by hand: add the dollars to STATE "hand_given"
(bookjar/jar-orders.json) and the slip to jar.json "slips" as before.

Environment: SHOPIFY_SHOP (subdomain before .myshopify.com), SHOPIFY_CLIENT_ID, SHOPIFY_CLIENT_SECRET.
Run with --dry-run to print what would change, or --orders file.json to test without Shopify.
"""
import hashlib, json, os, re, sys, urllib.request, urllib.parse
from datetime import datetime, timezone, timedelta

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JAR = os.path.join(ROOT, 'bookjar', 'jar.json')
STATE = os.path.join(ROOT, 'bookjar', 'jar-orders.json')
PRODUCT = 'gid://shopify/Product/10675443106074'
API = '2025-10'
OK_STATUS = {'PAID', 'PARTIALLY_REFUNDED'}

def central_date(iso):
    # Antigo is on Central time; Dec-Mar is CST (UTC-6), summer CDT (UTC-5). Close enough for a slip date.
    t = datetime.fromisoformat(iso.replace('Z', '+00:00'))
    off = -5 if 3 < t.month < 11 else -6
    return (t + timedelta(hours=off)).strftime('%Y-%m-%d')

def clean(text, n):
    text = re.sub(r'[\x00-\x1f\x7f]+', ' ', str(text or ''))
    return re.sub(r'\s+', ' ', text).strip()[:n]

def key_of(order_id):
    return hashlib.sha256(order_id.encode()).hexdigest()[:12]

def slip_text(attrs, tags):
    """Return (state, note). state: 'posted', 'pending' or 'declined'."""
    tags = {t.strip().lower() for t in tags}
    named = attrs.get('Book jar slip', '').lower().startswith('name')
    name = clean(attrs.get('Name on slip'), 40) if named else ''
    note = clean(attrs.get('Note for the board'), 120)
    if 'slip-no' in tags:
        return 'declined', ''
    if 'slip-anon' in tags or (not name and not note):
        return 'posted', 'From a neighbor.'
    if 'slip-ok' in tags:
        lead = 'From %s.' % name.rstrip('.') if name else 'From a neighbor.'
        return 'posted', (lead + ' ' + note).strip()
    return 'pending', ''

# ---- Shopify ----
def token():
    shop = os.environ['SHOPIFY_SHOP']
    body = urllib.parse.urlencode({'grant_type': 'client_credentials',
                                   'client_id': os.environ['SHOPIFY_CLIENT_ID'],
                                   'client_secret': os.environ['SHOPIFY_CLIENT_SECRET']}).encode()
    req = urllib.request.Request('https://%s.myshopify.com/admin/oauth/access_token' % shop, data=body,
                                 headers={'Content-Type': 'application/x-www-form-urlencoded'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)['access_token']

QUERY = '''query($q: String!, $after: String) {
  orders(first: 50, after: $after, query: $q, sortKey: CREATED_AT) {
    pageInfo { hasNextPage endCursor }
    nodes { id createdAt cancelledAt displayFinancialStatus tags
      customAttributes { key value }
      lineItems(first: 30) { nodes { currentQuantity product { id }
        originalUnitPriceSet { shopMoney { amount } } } } } } }'''

def fetch_orders(since):
    shop, tok = os.environ['SHOPIFY_SHOP'], token()
    out, after = [], None
    while True:
        payload = json.dumps({'query': QUERY, 'variables': {'q': 'created_at:>=%s' % since, 'after': after}}).encode()
        req = urllib.request.Request('https://%s.myshopify.com/admin/api/%s/graphql.json' % (shop, API), data=payload,
                                     headers={'Content-Type': 'application/json', 'X-Shopify-Access-Token': tok})
        with urllib.request.urlopen(req, timeout=60) as r:
            data = json.load(r)
        if data.get('errors'):
            raise SystemExit('Shopify said: %s' % data['errors'])
        page = data['data']['orders']
        out += page['nodes']
        if not page['pageInfo']['hasNextPage']:
            return out
        after = page['pageInfo']['endCursor']

def jar_amount(order):
    total = 0.0
    for li in order['lineItems']['nodes']:
        if (li.get('product') or {}).get('id') == PRODUCT:
            total += li['currentQuantity'] * float(li['originalUnitPriceSet']['shopMoney']['amount'])
    total = round(total, 2)
    return int(total) if total == int(total) else total

# ---- the update ----
def next_no(jar, state):
    nums = [int(s['no'][3:]) for s in jar.get('slips', []) if re.fullmatch(r'BJ-\d+', s.get('no', ''))]
    nums += [int(o['no'][3:]) for o in state['orders'].values()]
    return 'BJ-%04d' % (max(nums or [0]) + 1)

def update(jar, state, orders, today):
    changes = []
    for o in sorted(orders, key=lambda o: o['createdAt']):
        amount = jar_amount(o)
        k = key_of(o['id'])
        rec = state['orders'].get(k)
        counts = amount > 0 and not o.get('cancelledAt') and o.get('displayFinancialStatus') in OK_STATUS
        if rec is None:
            if not counts:
                continue
            rec = state['orders'][k] = {'no': next_no(jar, state), 'date': central_date(o['createdAt']),
                                        'amount': amount, 'slip': 'pending'}
            changes.append('new gift %s $%g' % (rec['no'], amount))
        new_amount = amount if counts else 0
        if new_amount != rec['amount']:
            changes.append('%s amount $%g -> $%g' % (rec['no'], rec['amount'], new_amount))
            rec['amount'] = new_amount
        attrs = {a['key']: a['value'] for a in o.get('customAttributes') or []}
        st, note = slip_text(attrs, o.get('tags') or [])
        if rec['amount'] == 0:
            st = 'declined'
        slips = jar.setdefault('slips', [])
        have = next((s for s in slips if s['no'] == rec['no']), None)
        if st == 'posted':
            slip = {'no': rec['no'], 'date': rec['date'], 'amount': rec['amount'], 'note': note}
            if have != slip:
                if have: slips.remove(have)
                slips.append(slip)
                changes.append('slip %s on the board' % rec['no'])
        elif have:
            slips.remove(have)
            changes.append('slip %s taken down' % rec['no'])
        if st != rec['slip']:
            rec['slip'] = st
            if st == 'pending':
                changes.append('slip %s waits for a tag in Shopify' % rec['no'])
    jar['slips'].sort(key=lambda s: s['no'])
    given = round(state.get('hand_given', 0) + sum(r['amount'] for r in state['orders'].values()), 2)
    if given != jar.get('given'):
        changes.append('given $%g -> $%g' % (jar.get('given', 0), given))
        jar['given'] = int(given) if given == int(given) else given
    if changes:
        jar['updated'] = today
    return changes

def main(argv):
    dry = '--dry-run' in argv
    jar = json.load(open(JAR))
    state = json.load(open(STATE))
    if '--orders' in argv:
        orders = json.load(open(argv[argv.index('--orders') + 1]))
    else:
        # look back at most 60 days so the robot doesn't read the whole order history forever;
        # a refund on a gift older than that has to be fixed by hand.
        floor = (datetime.now(timezone.utc) - timedelta(days=60)).strftime('%Y-%m-%dT%H:%M:%SZ')
        orders = fetch_orders(max(state['since'], floor))
    today = central_date(datetime.now(timezone.utc).isoformat())
    changes = update(jar, state, orders, today)
    print('\n'.join(changes) or 'no changes')
    waiting = [r['no'] for r in state['orders'].values() if r['slip'] == 'pending']
    if waiting:
        print('waiting for a slip-ok / slip-anon / slip-no tag in Shopify: ' + ', '.join(waiting))
    if changes and not dry:
        for path, obj in ((JAR, jar), (STATE, state)):
            with open(path, 'w') as f:
                json.dump(obj, f, indent=2, ensure_ascii=False)
                f.write('\n')
    return 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
