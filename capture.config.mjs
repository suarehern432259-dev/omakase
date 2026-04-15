/**
 * OMAKASE · capture config
 *
 * Defines the screen-capture scenario used by
 *   .claude/scripts/capture.mjs
 *
 * Run from this project's directory:
 *   node ../.claude/scripts/capture.mjs
 * or:
 *   npm run capture
 *
 * The dev server must be running on port 3008.
 * Output → studio/social/omakase/screens/
 */

export default {
  device: 'iPhone 15 Pro',
  baseUrl: 'http://localhost:3008/?mock_tg=1',
  output: '../social/omakase/screens',

  async flow({ page, shot, sleep, scrollTo, scrollToBottom, click, type }) {
    /* 01 — DesktopSplash (visit root without ?mock_tg=1) */
    await page.goto('http://localhost:3008/', { waitUntil: 'networkidle0' });
    await sleep(1200);
    await shot('desktop-splash');

    /* Navigate back into the in-app mock */
    await page.goto('http://localhost:3008/?mock_tg=1', {
      waitUntil: 'networkidle0',
    });
    await sleep(1400);

    /* 02 — Hero */
    await scrollTo(0);
    await shot('hero');

    /* 03 — Season courses */
    await scrollTo(900);
    await shot('season-courses');

    /* 04 — Calendar */
    await scrollTo(1700);
    await shot('calendar');

    /* 05 — Footer */
    await scrollToBottom();
    await shot('footer');

    /* Open the third table (SAT 25 · IV) */
    await scrollTo(1700);
    await click('.cal-row', 2);
    await sleep(500);

    /* Fill the booking form */
    await type('#booking-name', 'Yegor Rumynin');
    await type(
      '#booking-allergies',
      'Sheep yoghurt only — no cow dairy. Otherwise omnivore.'
    );
    // bump party size twice (1 → 3)
    await page.evaluate(() => {
      const plus = [...document.querySelectorAll('button')].find(
        (b) => b.getAttribute('aria-label') === 'Increase party size'
      );
      plus?.click();
      plus?.click();
      window.scrollTo(0, 0);
    });
    await sleep(400);

    /* 06 — Booking form filled */
    await shot('booking-form');

    /* Advance to review */
    await page.evaluate(() => {
      [...document.querySelectorAll('button.pill')]
        .find((b) => /review/i.test(b.textContent))
        ?.click();
    });
    await sleep(500);
    await scrollTo(0);

    /* 07 — Review */
    await shot('booking-review');

    /* Confirm */
    await page.evaluate(() => {
      [...document.querySelectorAll('button.pill')]
        .find((b) => /confirm/i.test(b.textContent))
        ?.click();
    });
    await sleep(500);
    await scrollTo(0);

    /* 08 — Confirmation */
    await shot('confirmation');
  },
};
