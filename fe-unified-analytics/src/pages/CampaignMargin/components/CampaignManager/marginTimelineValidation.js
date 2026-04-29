/**
 * Validates margin rows: half-open intervals [startDate, endDate), endDate exclusive.
 * Gaps between rows are allowed. At most one open-ended row (null endDate), must be last by startDate.
 */

function parseYmd(s) {
  if (s == null || String(s).trim() === "") return NaN;
  const str = String(s).slice(0, 10);
  const [y, m, d] = str.split("-").map(Number);
  if (!y || !m || !d) return NaN;
  return Date.UTC(y, m - 1, d);
}

function isOpenEnded(row) {
  return row.endDate == null || String(row.endDate).trim() === "";
}

function endExclusiveMs(row) {
  if (isOpenEnded(row)) return Infinity;
  return parseYmd(row.endDate);
}

/**
 * @param {Array<{ value: unknown, startDate: unknown, endDate: unknown }>} rows
 * @returns {{ ok: boolean, messages: string[] }}
 */
export function validateMarginsTimeline(rows) {
  const messages = [];

  if (!Array.isArray(rows) || rows.length === 0) {
    messages.push("Add at least one margin row.");
    return { ok: false, messages };
  }

  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const v = r.value;
    const num = typeof v === "number" ? v : parseFloat(String(v).trim());
    if (v === "" || v == null || Number.isNaN(num) || num < 0 || num > 100) {
      messages.push(`Row ${i + 1}: enter a margin % between 0 and 100.`);
    }
    const s = r.startDate;
    if (s == null || String(s).trim() === "") {
      messages.push(`Row ${i + 1}: start date is required.`);
    } else if (!Number.isFinite(parseYmd(s))) {
      messages.push(`Row ${i + 1}: invalid start date.`);
    }
    if (!isOpenEnded(r)) {
      const es = parseYmd(r.endDate);
      const ss = parseYmd(s);
      if (!Number.isFinite(es)) {
        messages.push(`Row ${i + 1}: invalid end date.`);
      } else if (Number.isFinite(ss) && es <= ss) {
        messages.push(
          `Row ${i + 1}: end date must be after start date (end is exclusive: [start, end)).`
        );
      }
    }
  }

  const sorted = [...rows].sort((a, b) => {
    const sa = parseYmd(a.startDate);
    const sb = parseYmd(b.startDate);
    if (sa !== sb) return sa - sb;
    const ea = endExclusiveMs(a);
    const eb = endExclusiveMs(b);
    return ea - eb;
  });

  const openRows = sorted.filter(isOpenEnded);
  if (openRows.length > 1) {
    messages.push("At most one margin may have an empty end date (open-ended).");
  }
  if (openRows.length === 1) {
    const last = sorted[sorted.length - 1];
    if (!isOpenEnded(last)) {
      messages.push("Open-ended margin (no end date) must be the row with the latest start date.");
    }
  }

  for (let i = 0; i < sorted.length - 1; i++) {
    const r1 = sorted[i];
    const r2 = sorted[i + 1];
    const s1 = parseYmd(r1.startDate);
    const s2 = parseYmd(r2.startDate);
    if (!Number.isFinite(s1) || !Number.isFinite(s2)) continue;
    const e1 = endExclusiveMs(r1);
    if (s2 < e1) {
      messages.push(
        "Margin date ranges overlap. Intervals are [start, end) with exclusive end; ranges must not overlap."
      );
      break;
    }
  }

  return { ok: messages.length === 0, messages };
}
