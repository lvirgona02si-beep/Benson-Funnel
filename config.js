/* Benson Casimir, The Shift Structure: every setting in one place.
   ------------------------------------------------------------------
   Every page in this folder loads this file first. The opt-in webhook is
   connected; the pixel is not yet. Each empty value fails safe.

   To click through before anything is connected, open
   index.html?preview=1. That skips the opt-in webhook only. */

window.BENSON = {

  // ---- Brand and legal -------------------------------------------------
  brandName: 'The Shift Structure',
  // An image for the header and footer, light on dark, e.g. 'assets/logo.png'.
  // Empty: the name is set in type instead.
  logo: '',
  coachName: 'Benson Casimir',
  coachFirstName: 'Benson',
  coachRole: 'Coach for Shift Workers',
  // A square photo of Benson's face: the booking page's badge, the top of
  // confirmed.html and the booking pop-up. Empty: a "BC" monogram stands in.
  coachPhoto: 'assets/benson-headshot.jpg',
  // From the live strategy session page's P.S.
  coachPhone: '+61 485 070 822',
  contactEmail: 'coachbcasimir@gmail.com',
  // The text of the live GHL pages, as pages in this folder.
  privacyUrl: 'privacy.html',
  termsUrl: 'terms.html',
  // The live pages link to no Instagram. Empty: the footer link is hidden.
  instagramUrl: '',

  // ---- The calculator --------------------------------------------------
  // Copied from the GHL form on theshiftstructure.com/free-3-step-health-system
  // (fetched 2026-12-12):
  //   BMR      = 10 x weight(kg) + 6.25 x height(cm) - 5 x age + offset
  //   Target   = BMR x activity x goal
  //   Protein  = 30% of target / 4,  Carbs = 45% / 4,  Fats = 25% / 9
  //
  // That is Mifflin-St Jeor: -161 for women, +5 for men, as on his form.
  // One fix: on the GHL form a man's carbs are worked out from the women's
  // target. Here every macro comes from the person's own target.
  bmrOffset: { female: -161, male: 5 },
  activityLevels: [
    { key: 'sedentary', factor: 1.2,   label: 'Sedentary (Spend most of the day sitting, with little or no exercise)' },
    { key: 'light',     factor: 1.375, label: 'Lightly Active (Exercise 1-3 times/week)' },
    { key: 'moderate',  factor: 1.465, label: 'Moderate (Exercise 4-5 times/week)' },
    { key: 'active',    factor: 1.55,  label: 'Active (Daily exercise or intense exercise 3-4 times/week)' },
    { key: 'very',      factor: 1.725, label: 'Very Active (Intense exercise 6-7 times/week)' },
    { key: 'extra',     factor: 1.9,   label: 'Extra Active (Very intense exercise daily, or physical job)' }
  ],
  goals: [
    { key: 'loss',      factor: 0.8, label: 'Weight Loss' },
    { key: 'mild-loss', factor: 0.9, label: 'Mild Weight Loss' },
    { key: 'maintain',  factor: 1,   label: 'Maintain Weight' },
    { key: 'mild-gain', factor: 1.1, label: 'Mild Weight Gain' },
    { key: 'gain',      factor: 1.2, label: 'Weight Gain' }
  ],
  macroSplit: { protein: 0.30, carbs: 0.45, fats: 0.25 },

  // Receives { gender, age, height, weight } and returns the BMR in
  // calories per day, or null if something is missing.
  bmr: function (i) {
    var c = window.BENSON;
    var a = Number(i && i.age), h = Number(i && i.height), w = Number(i && i.weight);
    var offset = c.bmrOffset[i && i.gender];
    if (!(a > 0 && h > 0 && w > 0) || offset === undefined) return null;
    return 10 * w + 6.25 * h - 5 * a + offset;
  },
  // The same plus { activity, goal } (their keys above). Returns every
  // figure the results page shows, rounded, or null.
  targets: function (i) {
    var c = window.BENSON, bmr = c.bmr(i);
    var act = c.activityLevels.filter(function (x) { return x.key === i.activity; })[0];
    var goal = c.goals.filter(function (x) { return x.key === i.goal; })[0];
    if (!(bmr > 0) || !act || !goal) return null;
    var cal = bmr * act.factor * goal.factor, m = c.macroSplit;
    return {
      bmr: Math.round(bmr),
      calories: Math.round(cal),
      protein: Math.round(cal * m.protein / 4),
      carbs: Math.round(cal * m.carbs / 4),
      fats: Math.round(cal * m.fats / 9),
      activityLabel: act.label,
      goalLabel: goal.label
    };
  },

  // ---- CRM (GoHighLevel) -----------------------------------------------
  // An inbound webhook in Benson's sub-account. While it is empty the form
  // shows an error and refuses to submit, so a lead is never lost quietly.
  registrationWebhook: 'https://services.leadconnectorhq.com/hooks/xiJZhUoXpu4F027jgJRW/webhook-trigger/e2356a5e-486a-46b9-9457-650b0642ea76',
  // Where the form goes once it is sent.
  resultUrl: 'result.html',
  // The results page sends watched-start, watched-25, -50, -75,
  // watched-complete, protocol-unlocked and protocol-claimed here.
  progressWebhook: '',

  // ---- The video on result.html (Tella) ---------------------------------
  // vslTellaId is the video on Tella: its ID, its link or its whole embed
  // code. While it is empty, vslWistiaId plays, then vslFile. With all three
  // empty the page shows a placeholder.
  // vslFile is only a fallback here: the booking confirmation video.
  // Benson's VSL (3:34, edited 2026-12-31) is on Tella.
  vslTellaId: 'vid_cmyaz66a2005v08l220psdrxv',
  // How fast the Tella video plays: 1 is normal, 1.1 is 10% faster.
  vslSpeed: 1.1,
  vslWistiaId: '',
  vslFile: 'assets/confirm-video.mp4',
  seconds: 214,              // runtime; corrected from the video once it loads
  // At this share of the video the gift is reached and the Training
  // Protocol & Recipe Bible buttons unlock. They open the booking pop-up.
  // 81.4% is 2:54 of the video, as Benson says "the button under this video
  // has just unlocked". Re-time it if the video is re-cut.
  unlockAtPercent: 81.4,

  // ---- Booking ---------------------------------------------------------
  // The live GHL calendar "Free 20-min Chat" (20 minutes, Australia/Perth),
  // embedded in the pop-up on result.html and on booking.html.
  bookingCalendarId: 'XMiM9RxSMlZf1T3UxrEN',
  // Where a booking made in it goes next. In GHL, leave the calendar's own
  // redirect off: the listener at the bottom of this file does it, and
  // passes the booked time so confirmed.html can offer "add to calendar".
  confirmedUrl: 'confirmed.html',
  // The call's length, for "add to calendar" on confirmed.html.
  sessionMinutes: 20,

  // ---- The video on confirmed.html -------------------------------------
  // The live booking-confirmation page's video ("What You Get On The Call +
  // FAQs"), copied from GHL's storage on 2026-12-12. A Wistia ID, if it is
  // moved there, takes priority over the file.
  confirmVideoWistiaId: '',
  confirmVideoFile: 'assets/confirm-video.mp4',
  confirmVideoPoster: 'assets/confirm-video-poster.jpg',
  // Its height as a share of its width. This one is 1470 x 920, not 16:9.
  confirmVideoRatio: '62.585%',

  // ---- Meta pixel ------------------------------------------------------
  metaPixelId: ''
};

/* ---- Below here is plumbing, not settings ---------------------------- */

// When the embedded GHL calendar confirms a booking, it posts
// "msgsndr-booking-complete" to the page. The visitor goes on to
// confirmedUrl, with the booked time as ?start= when the message carries
// one. GHL does not document this message, so the time is looked for under
// several likely names. Test with a real booking: the console logs it.
window.addEventListener('message', function (e) {
  if (!/^https:\/\/([a-z0-9-]+\.)*(leadconnectorhq\.com|msgsndr\.com)$/.test(e.origin)) return;
  var d = e.data;
  if (!Array.isArray(d) || d[0] !== 'msgsndr-booking-complete') return;
  try { console.log('[BENSON] GHL booking message', d); } catch (x) {}
  if (typeof fbq === 'function') fbq('track', 'Schedule');
  var keys = ['startTime', 'start_time', 'appointmentStartTime', 'appointment_start_time',
              'selectedSlot', 'selected_slot', 'slot', 'startDate', 'start_date', 'start'];
  function find(o, depth) {
    if (typeof o === 'string') { try { o = JSON.parse(o); } catch (x) { return null; } }
    if (!o || typeof o !== 'object' || depth > 4) return null;
    for (var i = 0; i < keys.length; i++) {
      var v = o[keys[i]];
      if (v && (typeof v === 'string' || typeof v === 'number') && !isNaN(new Date(v))) return new Date(v);
    }
    for (var k in o) { var r = find(o[k], depth + 1); if (r) return r; }
    return null;
  }
  var when = null;
  for (var i = 1; i < d.length && !when; i++) when = find(d[i], 0);
  var u = new URL((window.BENSON && window.BENSON.confirmedUrl) || 'confirmed.html', window.location.href);
  if (when) u.searchParams.set('start', when.toISOString());
  // A short pause so GHL's own confirmation and tracking finish first.
  setTimeout(function () { window.location.href = u.toString(); }, 1200);
});

(function (c) {
  if (!c.metaPixelId) return;
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', c.metaPixelId);
  fbq('track', 'PageView');
})(window.BENSON);

// data-bc="coachName" fills an element's text from the settings above;
// data-bc-href="privacyUrl" sets a link, and hides it if the setting is
// empty; data-bc-tel="coachPhone" makes a phone link; data-bc-photo
// takes Benson's photo when coachPhoto is set, and data-bc-logo the logo.
document.addEventListener('DOMContentLoaded', function () {
  var c = window.BENSON || {};
  document.querySelectorAll('[data-bc]').forEach(function (el) {
    var v = c[el.getAttribute('data-bc')];
    if (v) el.textContent = v;
  });
  document.querySelectorAll('[data-bc-href]').forEach(function (el) {
    var v = c[el.getAttribute('data-bc-href')];
    if (v) el.href = v; else el.hidden = true;
  });
  document.querySelectorAll('[data-bc-tel]').forEach(function (el) {
    var v = c[el.getAttribute('data-bc-tel')];
    if (v) { el.textContent = v; el.href = 'tel:' + v.replace(/[^\d+]/g, '').replace(/^0/, '+61'); }
  });
  if (c.logo) {
    document.querySelectorAll('[data-bc-logo]').forEach(function (el) {
      el.innerHTML = '';
      var img = document.createElement('img');
      img.src = c.logo; img.alt = c.brandName || '';
      el.appendChild(img);
    });
  }
  if (c.coachPhoto) {
    document.querySelectorAll('[data-bc-photo]').forEach(function (el) {
      el.style.background = 'url("' + c.coachPhoto + '") center / cover no-repeat';
      el.classList.add('has-photo');
    });
  }
});
