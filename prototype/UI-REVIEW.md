# Cove Dental prototype review

## Page hierarchy

Keep the two-page structure. The homepage helps a patient decide whether Cove is right for them. The booking page collects their request. The biggest gap is between those pages. A patient can pick an exact time or a cosmetic treatment and carry it into booking, but someone coming for a clean, comparing dates, or looking for urgent care gets a less direct path.

The current reading order is hero and available times → practice facts → signature treatments → smile study → dentist and career → patient journey → studio tour → fees → FAQ → visit and contact. Fees have a navigation shortcut, but a patient scrolling on a phone passes both the career timeline and the full studio tour before reaching the first-visit price.

| Recommended order | What the patient needs here |
| --- | --- |
| 1. Hero and consultation offer | Keep the headline and booking action. Put Bondi, the dentist, 45 minutes and the indicative $250 together beside the first available times. |
| 2. Treatments and everyday care | Keep the four expandable rows with fee units, duration and treatment-specific booking. Give routine care its own clear next step. |
| 3. Dentist and first visit | Introduce the person who will see the patient. Pair a short credential summary with the three visit steps and the existing detail about agreeing on a stop signal. |
| 4. Fees and funds | Show the consultation inclusions, six-month credit condition and treatment ranges together. These answer the next question after choosing a treatment. |
| 5. Case study and studio | Use a verified case when available. Keep the room tour secondary. A patient who already has enough information can go straight to booking. |
| 6. Common questions and visit details | Retain opening hours, parking, phone and directions. Keep emergency calling available throughout both pages. |

## Content and destinations

- **High · Everyday care leads to a dead end.** `index.html:241` — “View all treatments” returns to the four cosmetic/restorative rows directly above it. The booking picker also omits the check-ups and children’s visits advertised here. Link to the existing everyday-care fees and give those patients an accurate booking or phone option. `mock-data.js:54`
- **High · The price depends on which path a patient reads.** `index.html:457` gives the $250 fee and six-month credit condition. The hero lists duration and scan only, and the booking summary promises the credit without its deadline. Put the fee beside the slots and repeat the same credit condition at the decision point. `index.html:99`, `book.html:196`
- **High · Consent links to the footer.** `book.html:177` points to a footer with no policy text. Following it also navigates away from the form. Provide readable privacy information while preserving the request in progress. The footer’s Accessibility and Instagram links need their own destinations or should be omitted. `index.html:630`, `index.html:645`
- **Medium · The dentist link loops.** `index.html:295` — “Meet Dr Okafor” targets the section the visitor is reading. Link directly to the training timeline and label that destination, or remove the link. The existing profile already supplies enough detail for a single-page prototype.
- **Before launch · The smile study reads like an actual patient history.** `index.html:251` gives a veneer count, visit count and named dentist before disclosing the edited stock image. Lead with an illustrative-demo label in the prototype. Publish the case only when the practice supplies the real history, consented photographs and verified details required by its brief. The dentist, credentials, fees and contact details are also documented placeholders. See `SOURCES.md` and `../PRODUCT.md`.

## Features and booking

- **High · Urgent care becomes harder to reach on mobile booking.** `index.html:651` provides a persistent one-tap phone action. On the booking page the bottom bar contains only a summary and “Request”, and the header phone is hidden below 720px. Preserve a visible Call action there. Align the fees row’s “Same day if you call before 10am” with the FAQ’s qualified availability wording. `book.html:255`, `styles.css:145`, `index.html:479`, `index.html:572`
- **Medium · “See all times” opens a different task.** `index.html:101` links to a fresh booking form, which starts with “What brings you in?” An individual slot correctly carries the date and time through. Give the availability link a date-first entry point or label it “Start a booking”. Preserve the existing treatment and slot handoffs. `home.js:78`, `book.js:17`, `book.js:323`
- **Medium · The final action competes with Continue.** `book.html:94`, `book.html:123`, `book.html:257` — phone users see “Request” while still choosing their treatment or time. Pressing it can trigger incomplete-step validation. Give the persistent button the current step’s action and reserve “Request this time” for the details step.
- **Medium · Booking errors can be missed by screen-reader users.** `book.html:145` associates the phone field with the confirmation hint only. The error text has no ID and the validation handler toggles visibility and invalid state. Associate each error with its control or group and announce failed progression. Verify by attempting Continue without a treatment and submitting an invalid phone number. `book.html:93`, `book.js:215`
- **Before launch · The confirmation and calendar imply a real reservation.** `book.js:266` simulates a submission locally, then tells the visitor the slot is held. Mark this as a demo outcome during testing. For the live flow, base the message and calendar status on the practice’s actual response. The calendar export also interprets appointment time in the visitor’s device timezone. Construct the event in Sydney time so a travelling patient gets the correct instant. `book.js:279`, `book.js:300`

## Visual hierarchy

- **Desktop.** The serif headline establishes the practice’s tone, gold identifies the booking action, and the appointment rows let a returning visitor act immediately. Keep that division of attention. The most useful change to the floating panel is the missing fee alongside the existing duration. `index.html:97`
- **Mobile.** The portrait occupies 52% of the small viewport height, with a 20rem minimum, before the headline and service description. The fixed booking bar keeps the action reachable, but a new visitor has less space to understand the offer. Shorten the mobile crop and use the recovered space for location, first-visit cost and duration. Check the result at a short phone height with the bottom bar visible. `styles.css:187`, `styles.css:207`
- **Fees.** The moving strip mixes insurers, a payment system and professional affiliations. Patients checking a specific fund have to wait for it to scroll past, and the pause rule relies on hover. Use a static wrapping list of funds and move professional affiliations into the dentist profile. `index.html:538`, `styles.css:722`

## Review basis

Reviewed the current homepage, booking markup, interaction scripts, styles, project brief and existing desktop and phone captures. The captures predate some copy changes, so source references identify current wording. Interaction findings were traced in source. This was not a fresh browser or assistive-technology test. The supplied ChatGPT link returned “Not Found” in the available session, so decisions recorded only in that conversation could not be verified.
