# GoHighLevel integration map (NOT yet implemented)

Every conversion point below currently routes to phone or local state.
Structured so a single lead-submit adapter can be dropped in later.

| # | Conversion point | Component | Current behaviour | Next-phase GHL behaviour |
|---|---|---|---|---|
| 1 | Hero standard booking form | HeroSection (BookingForm type="standard") | setSubmitted(true), no transmit | Create GHL contact + opportunity, pipeline "Party Booking" |
| 2 | Corporate booking form | HeroSection (BookingForm type="corporate") | setSubmitted(true), no transmit | Contact + opportunity, tag `corporate` |
| 3 | Newsletter signup | Navbar handleSubscribe | toast only | GHL contact, tag `newsletter`, discount workflow |
| 4 | Party Builder | PartyBuilderSection | configurator, no submit path | Submit selections as opportunity with line items |
| 5 | Navbar phone CTA | Navbar | tel:+19724394895 | Tracked number / call attribution |
| 6 | Hero phone CTA | HeroSection | tel:+19724394895 | Tracked number |
| 7 | Floating Book Now | StickyBookNow | opens booking form | Same as #1 |
| 8 | Entertainment modal CTAs | EntertainmentSection | tel: link per service | Pre-fill service name on lead |
| 9 | Party Art modal CTAs | ServicesSection | tel: link per service | Pre-fill service name |
| 10 | Character modal CTAs | CharactersSection | tel: link | Pre-fill character name |
| 11 | Food & Treats CTAs | FoodSection | tel: link | Pre-fill item |
| 12 | Packages CTAs | PackagesSection | tel: link | Pre-fill package + price tier |
| 13 | Footer contact | FooterSection | tel: + mailto: | Route to shared inbox / GHL |

## Note
`(972) 000-0000` is the HTML `placeholder` attribute on the phone input in
HeroSection.tsx line 126. It is greyed-out example text inside an empty field,
never a displayed business number, and is never submitted. It is CORRECT as-is
and should NOT be replaced with the real number — doing so would put text in the
field that users would have to delete. No action needed.
