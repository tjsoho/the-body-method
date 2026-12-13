# Momence, and what it will and will not let us do

Written 12 December 2026, from the studio's own Momence account
(host id **344753**) and from Momence's own schedule plugin.

## The short version

Momence has no developer API. We can read the timetable, and we can
hand a booking over to Momence at the last step. We cannot take a
payment ourselves, and we should not try.

## What does not exist

- **No public or partner REST API.** `docs.momence.com` and
  `developers.momence.com` do not resolve. `momence.com/developers`
  is a 404. The help centre has no API or developer section.
- **No API keys.** The dashboard's only integrations page
  (Studio set-up → Apps & Integrations → Third-party integrations)
  lists Zoom, Mailchimp, Zapier, Google, ClassPass, Wellhub, Spivi,
  Kisi, Passport, Quickbooks and Xero. There is nowhere to issue a key.
- **No published webhooks.**

## What does exist

### 1. The read-only schedule service

This is what Momence's own embeddable plugin reads, and what
`src/lib/momence.ts` reads. Public, unauthenticated, CORS-open.

```
GET https://readonly-api.momence.com/host-plugins/host/344753/host-schedule
GET https://readonly-api.momence.com/host-plugins/host/344753/host-schedule/dates
GET https://readonly-api.momence.com/host-plugins/host/344753/host-schedule/sessions
```

`/host-schedule` returns the studio, its two locations, its 25
teachers, its currency and timezone, and the OAuth client the plugin
uses.

`/sessions` takes `fromDate`, `toDate`, `pageSize`, `page`,
`timeZone`, and repeatable `locationIds[]`, `teacherIds[]`,
`tagIds[]`, `sessionTypes[]`. Leave `sessionTypes[]` off to get
everything; passing a value Momence does not recognise returns an
empty list rather than an error, which is a good way to ship a blank
timetable by accident.

Each session carries its name, description (in a field called
`level`), banner image, start and end, duration, location, teacher,
drop-in price, capacity, spots remaining, waitlist state, and a
`link` of the form `https://momence.com/s/{id}`.

Session types, as the plugin defines them: `private`, `special-event`,
`special-event-new`, `retreat`, `fitness`, `course`, `course-class`,
`semester`, `recital`.

### 2. The pass and membership records

The landing payload says which products the studio shows
publicly, with ids and a display order, but no prices:

```
GET https://api.momence.com/schedule/GetLatestStandalone
    ?hostUrl=the-body-method-QJrwuU&timezoneOffset=10&excludeCollections=true
```

The price lives on a per-product record, which is public and
needs no token:

```
GET https://momence.com/_api/primary/plugin/memberships/{id}
```

It carries `price`, `currency`, `type` (`subscription` or
`package-events`), `numberOfEvents`, `duration` + `durationUnit`,
`autoRenew` and `activateOnFirstUse`, along with the studio's
full terms and privacy policy, which is why each response is
around 40 KB. `src/lib/momence-passes.ts` reads all 25 of these
once an hour and throws the legal text away.

There is no bulk endpoint. This was found by watching what a
checkout page loads, not from any documentation.

### 3. The plugin's private booking API

Momence's own plugin books through these. We do **not** use them.

```
GET  .../host-schedule/session/{sessionId}/booking-options   Bearer token
POST .../host-schedule/session/{sessionId}/book              Bearer token
     { roomSpotId, boughtMembershipIds, addToWaitlist }
GET  .../host-schedule/user-info                             Bearer token
```

The token comes from an OAuth authorization-code flow against
`https://api.momence.com/auth/authorize` with `client_id`
`plugin-344753` and scope `host-schedule-plugin`, exchanged at
`https://api.momence.com/auth/token`.

Two reasons we do not use it:

1. **It cannot take money.** `book` spends a membership or class pack
   the customer already owns. A first-timer has nothing to spend, and
   there is no card step in this flow at all. The people we most want
   to convert are exactly the people it cannot serve.
2. **It needs Momence to let us in.** The flow only runs from a
   redirect URL registered against the host's OAuth client, and that
   list is empty for this studio. There is no field anywhere in the
   dashboard to add one. Only Momence can.

If Momence ever registers `thebodymethod.com.au`, booking in-page
becomes possible for members who already hold a pass. It would still
be an undocumented API that can change without notice, and it would
mean holding customer refresh tokens, which is a real obligation we do
not have today.

### 4. Checkout pages, and the embeds

All of these are Momence's own pages. None of them sets
`X-Frame-Options` or a `frame-ancestors` policy, so all can be
embedded.

| What | URL |
|---|---|
| One class | `https://momence.com/s/{sessionId}?skipPreview=true` |
| A pass or membership | `https://momence.com/The-Body-Method/membership/{slug}/{id}` |
| Appointments | `https://momence.com/appointments/344753` |
| Gift cards | `https://momence.com/gcc/344753` |

The appointments and gift card embeds post their height to the parent
window as `{ type: "iframe_appointments_344753_resize", height }`.
Momence's copy-paste snippet acts on that message without checking
where it came from; ours checks the origin and the source frame
(`src/components/booking/AppointmentsEmbed.tsx`).

Classes are deliberately **not** embedded. The class checkout is a
full sign-in and payment page, and third-party cookies inside an
iframe are blocked outright in Safari, which is most of this studio's
traffic. Classes open in a new tab instead.

## What the studio sells

- 2 studios: Tugun Beach (312444), Cornerstone Studio (312445)
- 25 teachers
- ~15 classes a day across both studios
- 41 products, of which 24 are flagged "featured at checkout" and
  are the only ones shown publicly. The hidden 17 are retired
  Black Friday packs, two staff industry rates, a VIP variant and
  a migration placeholder
- 19 distinct class names across the two studios
- 1 appointment board, "Private Appointments": Initial Consult
  (60 min, $100), Returning Client Private Session (60 min, $100),
  Duet Session (60 min, $65)
- Gift cards
- No courses and no on-demand video on this account

## Kinds of class

Momence has no category on a session. It has a name, and the
studio names classes for the people who already come: "Studio
Pilates", "Power Pilates", "Yin, Roll, + Release". Our classes
page groups them the way a stranger would look for them.

`src/config/class-types.ts` joins the two with one regex per
category, which is what lets "View times" on a class card open
the timetable already filtered.

Checked against every class scheduled over four weeks in
December 2026: nineteen distinct names, all matched. Two were
settled by reading the studio's own description rather than
guessing from the name. "Strength + Stretch" says it uses the
reformer. "Power Pilates" is mat work at Cornerstone.

Useful rule of thumb, taken from the membership names rather
than assumed: **Tugun Beach is the Reformer studio, Cornerstone
is the Mat studio.**

A class whose name matches nothing still shows on the timetable.
It is simply not reachable through a category filter until a
pattern covers it, which is the right way round.

## If any of this breaks

Everything above was read off a live account and a minified plugin
bundle, not off documentation, so Momence owes us no warning before
changing it. The failure is designed to be quiet:
`src/lib/momence.ts` returns null rather than throwing, and the page
says the timetable is unavailable and sends people to the Momence
page, which is where every booking link pointed before this existed.
