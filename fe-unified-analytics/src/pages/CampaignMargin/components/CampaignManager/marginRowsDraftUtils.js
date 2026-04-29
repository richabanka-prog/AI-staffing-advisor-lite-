function newLocalId() {
  return (
    globalThis.crypto?.randomUUID?.() ?? `m-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  );
}

export function createEmptyDraftRow(overrides = {}) {
  return {
    localId: newLocalId(),
    value: "",
    startDate: "",
    endDate: "",
    updatedBy: undefined,
    updatedAt: undefined,
    ...overrides,
  };
}

export function cloneDraftRows(rows) {
  const raw = Array.isArray(rows) ? rows : [];
  return raw.map((row) =>
    createEmptyDraftRow({
      value: row.value != null ? String(row.value) : "",
      startDate: row.startDate ? String(row.startDate).slice(0, 10) : "",
      endDate:
        row.endDate != null && String(row.endDate).trim() !== ""
          ? String(row.endDate).slice(0, 10)
          : "",
    })
  );
}

function sortDraftRowsByStart(rows) {
  return [...rows].sort((a, b) => {
    const sa = String(a.startDate ?? "").slice(0, 10);
    const sb = String(b.startDate ?? "").slice(0, 10);
    return sa.localeCompare(sb);
  });
}

/** yyyy-MM-dd → UTC ms; NaN if invalid (aligns with marginTimelineValidation). */
function parseYmdUtc(s) {
  if (s == null || String(s).trim() === "") return NaN;
  const str = String(s).slice(0, 10);
  const [y, m, d] = str.split("-").map(Number);
  if (!y || !m || !d) return NaN;
  return Date.UTC(y, m - 1, d);
}

/**
 * Append validated template margin rows to existing drafts.
 * - Uses the first template row's startDate as `bridgeStart`.
 * - Drops existing rows with startDate >= bridgeStart (replaced by the template block).
 * - Sets the chronologically last *kept* row's endDate to bridgeStart so [start, bridge) meets
 *   the first template row [bridge, …) under half-open rules.
 * - Appends all template rows (sorted by start) with new localIds.
 *
 * @param {Array} baseRows existing draft rows
 * @param {Array} segmentsToAppend draft rows to append (cloned internally)
 * @returns {Array} new draft rows
 */
export function appendChainedMarginSegments(baseRows, segmentsToAppend) {
  const sortedSegs = sortDraftRowsByStart(
    cloneDraftRows(Array.isArray(segmentsToAppend) ? segmentsToAppend : [])
  );
  if (sortedSegs.length === 0) {
    return cloneDraftRows(Array.isArray(baseRows) ? baseRows : []);
  }

  const bridgeStart = String(sortedSegs[0].startDate ?? "").slice(0, 10);
  const bridgeMs = parseYmdUtc(bridgeStart);

  const sortedBase = sortDraftRowsByStart(cloneDraftRows(Array.isArray(baseRows) ? baseRows : []));

  const kept = sortedBase.filter((r) => {
    const s = parseYmdUtc(r.startDate);
    if (!Number.isFinite(bridgeMs) || !Number.isFinite(s)) return true;
    return s < bridgeMs;
  });

  let merged = [...kept];
  if (merged.length > 0) {
    const lastKept = merged[merged.length - 1];
    const lastStart = parseYmdUtc(lastKept.startDate);
    if (Number.isFinite(bridgeMs) && Number.isFinite(lastStart) && bridgeMs > lastStart) {
      merged = merged.map((r) =>
        r.localId === lastKept.localId ? { ...r, endDate: bridgeStart } : r
      );
    }
  }

  const appended = sortedSegs.map((seg) =>
    createEmptyDraftRow({
      value: seg.value != null ? String(seg.value) : "",
      startDate: String(seg.startDate ?? "").slice(0, 10),
      endDate:
        seg.endDate != null && String(seg.endDate).trim() !== ""
          ? String(seg.endDate).slice(0, 10)
          : "",
    })
  );

  return sortDraftRowsByStart([...merged, ...appended]);
}

/** Deep clone API margin rows into editable drafts (with localId). */
export function marginsToDraftRows(margins) {
  const raw = Array.isArray(margins) ? margins : [];
  return raw.map((m) =>
    createEmptyDraftRow({
      value: m.value != null ? String(m.value) : "",
      startDate: m.startDate ? String(m.startDate).slice(0, 10) : "",
      endDate:
        m.endDate != null && String(m.endDate).trim() !== "" ? String(m.endDate).slice(0, 10) : "",
      updatedBy: m.updatedBy,
      updatedAt: m.updatedAt ? String(m.updatedAt).slice(0, 10) : undefined,
    })
  );
}

/** Map draft rows to API margin objects (camelCase), sorted by startDate (yyyy-MM-dd). */
export function draftRowsToApiMargins(rows) {
  const sorted = [...rows].sort((a, b) => {
    const sa = String(a.startDate ?? "").slice(0, 10);
    const sb = String(b.startDate ?? "").slice(0, 10);
    return sa.localeCompare(sb);
  });
  return sorted.map(({ value, startDate, endDate, updatedBy, updatedAt }) => {
    const num = typeof value === "number" ? value : parseFloat(String(value).trim());
    const o = {
      value: num,
      startDate: String(startDate).slice(0, 10),
      endDate:
        endDate == null || String(endDate).trim() === "" ? null : String(endDate).slice(0, 10),
    };
    if (updatedBy) o.updatedBy = updatedBy;
    if (updatedAt) o.updatedAt = updatedAt;
    return o;
  });
}
