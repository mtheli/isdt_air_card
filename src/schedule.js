/**
 * MASS2 schedules in the card: quiet hours (header sound popover) and the
 * scheduled output of the USB-C ports (popup under a port tile).
 *
 * Entities come from the isdt_air_ble integration:
 *   switch  scheduled_output / quiet_hours      on/off
 *   time    scheduled_output_on/_off,
 *           quiet_hours_start/_end              window
 *   select  scheduled_output_days /
 *           quiet_hours_days                    attribute `days`
 *   switch  force_on                            keep a port on now
 *   sensor  schedule_state                      none | on | waiting | forced
 * Days are written with the `isdt_air_ble.set_schedule` action, so any
 * combination works.
 */

import { esc } from './format.js';

export const WEEKDAYS = [
  'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday',
];

/** "19:02:00" -> "19:02"; anything else -> "" */
export function hhmm(state) {
  return /^\d{2}:\d{2}/.test(state || '') ? state.slice(0, 5) : '';
}

function minutes(t) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

/**
 * Whether `now` is inside the window, with the device's rules: start < end
 * is a same-day window; start >= end runs past midnight and the day bit is
 * the day it starts (start == end is the whole day).
 */
export function inWindow(start, end, days, now = new Date()) {
  if (!start || !end) return false;
  const a = minutes(start), b = minutes(end);
  const m = now.getHours() * 60 + now.getMinutes();
  const today = WEEKDAYS[(now.getDay() + 6) % 7];
  const yesterday = WEEKDAYS[(now.getDay() + 5) % 7];
  if (a < b) return days.includes(today) && m >= a && m < b;
  return (days.includes(today) && m >= a) || (days.includes(yesterday) && m < b);
}

/**
 * Toggle, two times and seven day chips for one schedule.
 * `s` = { key, on, start, end, days, labels: { toggle, times, a, b } }
 * Controls carry data-sched (the schedule key) and data-act.
 */
export function scheduleRowsHTML(tr, s) {
  const off = s.on ? '' : ' sched-disabled';
  const chips = WEEKDAYS.map((d) => {
    const sel = s.days.includes(d);
    return `<button class="day-chip ${sel ? 'sel' : ''}" data-sched="${s.key}"
      data-act="day" data-day="${d}" aria-pressed="${sel}"
      title="${esc(tr('day_' + d))}">${esc(tr('day_short_' + d))}</button>`;
  }).join('');
  return `
    <div class="sched-row">
      <span class="sched-lab">${esc(s.labels.toggle)}</span>
      <label class="sched-toggle">
        <input type="checkbox" data-sched="${s.key}" data-act="toggle"
          ${s.on ? 'checked' : ''} aria-label="${esc(s.labels.toggle)}">
        <span></span>
      </label>
    </div>
    <div class="sched-row${off}">
      <span class="sched-lab">${esc(s.labels.times)}</span>
      <span class="sched-pairs">
      <span class="sched-pair">
        <span class="sched-tl">${esc(s.labels.a)}</span>
        <input class="sched-time" type="time" data-sched="${s.key}" data-act="start"
          value="${esc(s.start)}" aria-label="${esc(s.labels.a)}">
      </span>
      <span class="sched-pair">
        <span class="sched-tl">${esc(s.labels.b)}</span>
        <input class="sched-time" type="time" data-sched="${s.key}" data-act="end"
          value="${esc(s.end)}" aria-label="${esc(s.labels.b)}">
      </span>
      </span>
    </div>
    <div class="sched-row${off}">
      <span class="sched-lab">${esc(tr('sched_days'))}</span>
      <div class="day-chips">${chips}</div>
    </div>`;
}
