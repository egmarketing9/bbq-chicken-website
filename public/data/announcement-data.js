/* =====================================================
   ANNOUNCEMENT BANNER DATA
   -----------------------------------------------------
   A slim red bar at the very top of every page, e.g.
   "New outlet opening soon!" or "Closed on 1 January".

   HOW TO ADD AN ANNOUNCEMENT
   1. Copy the example below and paste it inside the [ ].
   2. Remove the "// " at the start of each copied line.
   3. Fill in the fields (keep the quotes ' ' around text).

   FIELDS
   - id:        unique name, lowercase, dashes instead of spaces.
                Use a NEW id for every new announcement: visitors
                who closed (✕) an announcement never see that id again.
   - message:   one short sentence (it wraps on phones)
   - linkText:  optional – text of the link at the end, e.g. 'View promotions'
   - linkUrl:   optional – where the link goes: a page like 'promotions.html'
                or a full address starting with https://
                (leave out linkText and linkUrl for no link)
   - startDate: first day it shows, format YYYY-MM-DD
   - endDate:   last day it shows, format YYYY-MM-DD

   An announcement only appears between its startDate and endDate
   (both days included, Malaysia time) and disappears automatically
   afterwards. If several are active, only the FIRST one is shown.
   If none are active, no bar is shown at all.
   ===================================================== */

export const announcements = [
  // {
  //   id: 'example-announcement',
  //   message: 'One short sentence for the announcement.',
  //   linkText: 'Find out more',
  //   linkUrl: 'promotions.html',
  //   startDate: '2026-12-01',
  //   endDate: '2026-12-31',
  // },
];
