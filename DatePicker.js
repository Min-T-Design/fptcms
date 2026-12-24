/* FPT DatePicker — faithful browser adaptation of DS DatePicker.jsx
   Extends window.ZENKaizenDesignSystem_4069b4 with: Calendar, DatePicker, DateRangePicker
   Load AFTER _ds_bundle.js */
(function init(retry) {
  var React = window.React;
  if (!React) { if (retry < 20) setTimeout(function(){ init(retry+1); }, 30); return; }
  var h = React.createElement;
  var DS = window.ZENKaizenDesignSystem_4069b4 || {};
  var Icon = DS.Icon;

  /* ── helpers ───────────────────────────────────────────────────────────── */
  function daysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
  function firstDow(y, m) { return (new Date(y, m, 1).getDay() + 6) % 7; } // Mon=0
  function same(a, b) {
    return !!(a && b && a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() && a.getDate() === b.getDate());
  }
  function fmtD(d, fmt) {
    if (!d) return "";
    return (fmt || "dd/MM/yyyy")
      .replace("dd", String(d.getDate()).padStart(2, "0"))
      .replace("MM", String(d.getMonth() + 1).padStart(2, "0"))
      .replace("yyyy", String(d.getFullYear()));
  }
  function startOfDay(d) {
    if (!d) return null;
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }
  // Dates are selected at day precision. Normalising prevents the current day
  // from being accidentally disabled after midnight because `new Date()` has a time.
  // allowPast opts a picker out of the today-floor default — needed for pickers that
  // filter/report on historical records (e.g. "ngày tạo đơn hàng") rather than schedule
  // something upcoming; default stays false so every existing scheduling-style picker
  // keeps its current can't-pick-the-past behavior unchanged.
  function effectiveMinDate(minDate, allowPast) {
    if (allowPast) return startOfDay(minDate);
    var today = startOfDay(new Date());
    var requestedMin = startOfDay(minDate);
    return requestedMin && requestedMin > today ? requestedMin : today;
  }
  function inBound(d, mn, mx) {
    var day = startOfDay(d), min = startOfDay(mn), max = startOfDay(mx);
    return !(min && day < min) && !(max && day > max);
  }

  var DOW = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  var MOS = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
    "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
  var SZ = {
    sm: { h: 40, fs: 14, px: 12, ic: 18 },
    md: { h: 48, fs: 15, px: 14, ic: 20 },
    lg: { h: 56, fs: 16, px: 16, ic: 22 }
  };

  /* ── NavBtn ─────────────────────────────────────────────────────────────── */
  function NavBtn(props) {
    var hs = React.useState(false); var hov = hs[0], setH = hs[1];
    return h("button", {
      type: "button", "aria-label": props.label, onClick: props.onClick,
      onMouseEnter: function () { setH(true); }, onMouseLeave: function () { setH(false); },
      style: {
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: 32, height: 32, border: "1px solid var(--color-border)",
        borderRadius: "50%", padding: 0,
        background: hov ? "var(--color-surface-sunken)" : "var(--color-surface)",
        color: "var(--color-text)", cursor: "pointer", outline: "none", flexShrink: 0,
        transition: "background var(--dur-fast)"
      }
    }, h(Icon, { name: props.icon, size: 14 }));
  }

  /* ── DayCell ────────────────────────────────────────────────────────────── */
  function DayCell(props) {
    var hs = React.useState(false); var hov = hs[0], setH = hs[1];
    var isSelected = props.isSelected, inRange = props.inRange, disabled = props.disabled;
    var isToday = props.isToday, isRangeStart = props.isRangeStart, isRangeEnd = props.isRangeEnd;

    var circleBg = "transparent";
    var cc = disabled ? "var(--color-text-disabled)" : "var(--color-text)";
    if (isSelected) { circleBg = "var(--color-accent)"; cc = "#ffffff"; }
    else if (hov && !disabled) { circleBg = "var(--color-surface-sunken)"; }

    var wrapBg = "transparent";
    if (inRange) {
      wrapBg = "var(--color-accent-bg)";
    } else if (isRangeStart && !isRangeEnd) {
      wrapBg = "linear-gradient(90deg, transparent 50%, var(--color-accent-bg) 50%)";
    } else if (isRangeEnd && !isRangeStart) {
      wrapBg = "linear-gradient(90deg, var(--color-accent-bg) 50%, transparent 50%)";
    }

    return h("div", { style: { background: wrapBg, display: "flex", alignItems: "center", justifyContent: "center" } },
      h("button", {
        type: "button", onClick: props.onClick, disabled: disabled,
        onMouseEnter: function () { setH(true); }, onMouseLeave: function () { setH(false); },
        style: {
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          width: 34, height: 34, border: "none", borderRadius: "50%",
          background: circleBg, color: cc,
          fontSize: 13, fontFamily: "var(--font-sans)", fontWeight: isSelected ? 700 : 400,
          cursor: disabled ? "not-allowed" : "pointer", outline: "none", position: "relative",
          transition: "background var(--dur-fast),color var(--dur-fast)"
        }
      },
        props.label,
        isToday && !isSelected && h("div", {
          style: {
            width: 4, height: 4, borderRadius: "50%", background: "var(--color-accent)",
            position: "absolute", bottom: 3, left: "50%", transform: "translateX(-50%)"
          }
        })
      )
    );
  }

  /* ── CalendarGrid ───────────────────────────────────────────────────────── */
  function CalendarGrid(props) {
    var view = props.view, value = props.value, mode = props.mode;
    var rangeStart = props.rangeStart, rangeEnd = props.rangeEnd;
    var onDayClick = props.onDayClick, minDate = props.minDate, maxDate = props.maxDate;
    var today = new Date();
    var offset = firstDow(view.year, view.month);
    var total = daysInMonth(view.year, view.month);
    var cells = [];
    for (var i = 0; i < offset; i++) cells.push(null);
    for (var d = 1; d <= total; d++) cells.push(new Date(view.year, view.month, d));

    function isSel(date) {
      if (!date) return false;
      return mode === "single" ? same(date, value) : same(date, rangeStart) || same(date, rangeEnd);
    }
    function inRng(date) {
      return !(!date || mode !== "range" || !rangeStart || !rangeEnd) && date > rangeStart && date < rangeEnd;
    }

    return h("div", null,
      h("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,1fr)", marginBottom: 4 } },
        DOW.map(function (d, i) {
          return h("div", {
            key: i,
            style: { textAlign: "center", fontSize: 12, fontWeight: 500, color: "var(--color-text-subtle)", padding: "2px 0 8px", fontFamily: "var(--font-sans)" }
          }, d);
        })
      ),
      h("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,1fr)" } },
        cells.map(function (date, idx) {
          if (!date) return h("div", { key: "e" + idx, style: { height: 34 } });
          var sel = isSel(date), inR = inRng(date), tod = same(date, today);
          var dis = !inBound(date, minDate, maxDate);
          var isRS = same(date, rangeStart), isRE = same(date, rangeEnd);
          return h(DayCell, {
            key: idx, label: date.getDate(),
            isToday: tod, isSelected: sel, inRange: inR,
            isRangeStart: isRS, isRangeEnd: isRE, disabled: dis,
            onClick: function () { if (!dis && onDayClick) onDayClick(date); }
          });
        })
      )
    );
  }

  /* ── MonthYearPicker ────────────────────────────────────────────────────── */
  function MonthYearPicker(props) {
    var Y0 = 2000, Y1 = 2050;
    var years = [];
    for (var y = Y0; y <= Y1; y++) years.push(String(y));

    var mIs = React.useState(props.month); var mI = mIs[0], sMI = mIs[1];
    var yIs = React.useState(props.year - Y0); var yI = yIs[0], sYI = yIs[1];

    function Col(cp) {
      var items = cp.items, selIdx = cp.selIdx, onCh = cp.onChange, align = cp.align || "left";
      var alphas = [0.18, 0.45, 1, 0.45, 0.18], sizes = [13, 14, 17, 14, 13];
      return h("div", { style: { flex: 1, display: "flex", flexDirection: "column" } },
        [-2, -1, 0, 1, 2].map(function (off, ri) {
          var idx = selIdx + off;
          var item = (idx >= 0 && idx < items.length) ? items[idx] : "";
          var isSel = off === 0;
          return h("div", {
            key: ri,
            onClick: function () { if (item && !isSel) onCh(idx); },
            style: {
              padding: "9px 16px", fontSize: sizes[ri], fontWeight: isSel ? 700 : 400,
              fontFamily: "var(--font-sans)", opacity: item ? alphas[ri] : 0,
              color: "var(--color-text)", cursor: item && !isSel ? "pointer" : "default",
              textAlign: align, userSelect: "none"
            }
          }, item);
        })
      );
    }

    return h("div", { style: { background: "var(--color-surface)" } },
      h("div", { style: { display: "flex", background: "var(--color-surface-sunken)", padding: "10px 16px", borderBottom: "1px solid var(--color-border-pale)" } },
        h("span", { style: { flex: 1, fontSize: 15, fontWeight: 600, color: "var(--color-text)", fontFamily: "var(--font-sans)" } }, MOS[mI]),
        h("span", { style: { fontSize: 15, fontWeight: 600, color: "var(--color-text)", fontFamily: "var(--font-sans)" } }, years[yI])
      ),
      h("div", { style: { display: "flex" } },
        Col({ items: MOS, selIdx: mI, onChange: sMI, align: "left" }),
        Col({ items: years, selIdx: yI, onChange: sYI, align: "right" })
      ),
      h("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, padding: "12px 16px", borderTop: "1px solid var(--color-border-pale)" } },
        h("button", {
          type: "button", onClick: props.onCancel,
          style: { padding: "8px 20px", borderRadius: "var(--radius-full)", border: "1px solid var(--color-border)", background: "transparent", fontFamily: "var(--font-sans)", fontSize: 14, cursor: "pointer", color: "var(--color-text)" }
        }, "Hủy"),
        h("button", {
          type: "button", onClick: function () { if (props.onSubmit) props.onSubmit(mI, Y0 + yI); },
          style: { padding: "8px 20px", borderRadius: "var(--radius-full)", border: "none", background: "var(--color-accent)", fontFamily: "var(--font-sans)", fontSize: 14, cursor: "pointer", color: "#fff", fontWeight: 600 }
        }, "Áp dụng")
      )
    );
  }

  /* ── Calendar ───────────────────────────────────────────────────────────── */
  function Calendar(props) {
    var value = props.value, onChange = props.onChange;
    var rangeStart = props.rangeStart, rangeEnd = props.rangeEnd, onDayClick = props.onDayClick;
    var mode = props.mode || "single", minDate = effectiveMinDate(props.minDate, props.allowPast), maxDate = props.maxDate, style = props.style;
    var today = new Date();
    var seed = value || rangeStart || today;
    var vs = React.useState({ year: seed.getFullYear(), month: seed.getMonth() });
    var view = vs[0], setView = vs[1];
    var ps = React.useState(false); var picker = ps[0], setPicker = ps[1];

    React.useEffect(function () {
      if (value) setView({ year: value.getFullYear(), month: value.getMonth() });
    }, [value]);

    function prev() { setView(function (v) { var d = new Date(v.year, v.month - 1); return { year: d.getFullYear(), month: d.getMonth() }; }); }
    function next() { setView(function (v) { var d = new Date(v.year, v.month + 1); return { year: d.getFullYear(), month: d.getMonth() }; }); }
    function handleDay(date) {
      if (!inBound(date, minDate, maxDate)) return;
      if (mode === "single") { if (onChange) onChange(date); }
      else { if (onDayClick) onDayClick(date); }
    }

    return h("div", {
      style: Object.assign({
        background: "var(--color-surface)", border: "1px solid var(--color-border-pale)",
        borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-overlay)",
        padding: 16, width: 296, boxSizing: "border-box",
        userSelect: "none", fontFamily: "var(--font-sans)", overflow: "hidden"
      }, style)
    },
      picker
        ? h(MonthYearPicker, {
          month: view.month, year: view.year,
          onCancel: function () { setPicker(false); },
          onSubmit: function (m, y) { setView({ year: y, month: m }); setPicker(false); }
        })
        : h("div", null,
          h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 } },
            h(NavBtn, { icon: "chevron-left-01-line", label: "Prev month", onClick: prev }),
            h("button", {
              type: "button", onClick: function () { setPicker(true); },
              style: { fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 700, color: "var(--color-text)", background: "transparent", border: "none", cursor: "pointer", outline: "none" }
            }, MOS[view.month] + " " + view.year),
            h(NavBtn, { icon: "chevron-right-01-line", label: "Next month", onClick: next })
          ),
          h(CalendarGrid, { view: view, value: value, mode: mode, rangeStart: rangeStart, rangeEnd: rangeEnd, onDayClick: handleDay, minDate: minDate, maxDate: maxDate })
        )
    );
  }

  /* ── usePanelPosition ───────────────────────────────────────────────────── */
  // Panel lịch (Calendar/DateRangePicker) neo theo viewport (position: fixed, đo tọa độ thật từ
  // getBoundingClientRect của nút trigger) thay vì position: absolute theo DOM — tránh bị kẹt dưới
  // stacking context của một ancestor khác (vd thanh "Tất cả các kênh" sticky của module Checkout có
  // z-index riêng: dù panel để z-index cao hơn, nó vẫn bị đè nếu nằm trong 1 stacking context khác bị
  // "nhốt" thấp hơn). Cùng kỹ thuật đã dùng để sửa DS.Select (CLAUDE.md §8): đo lại khi mở + theo
  // scroll/resize (lắng nghe trên window với capture:true vì scroll của 1 container lồng không nổi bọt),
  // và lật lên trên khi không đủ chỗ phía dưới, kèm maxHeight theo khoảng trống thật.
  function usePanelPosition(open, triggerRef, estHeight) {
    var pps = React.useState(null); var pos = pps[0], setPos = pps[1];
    function compute() {
      if (!triggerRef.current) return;
      var r = triggerRef.current.getBoundingClientRect();
      var vh = window.innerHeight, vw = window.innerWidth;
      var spaceBelow = vh - r.bottom, spaceAbove = r.top;
      var flip = spaceBelow < estHeight && spaceAbove > spaceBelow;
      setPos({
        left: Math.max(8, Math.min(r.left, vw - 8)),
        top: flip ? null : r.bottom + 6,
        bottom: flip ? (vh - r.top + 6) : null,
        maxHeight: Math.max(160, (flip ? spaceAbove : spaceBelow) - 12)
      });
    }
    React.useLayoutEffect(function () {
      if (!open) { setPos(null); return; }
      compute();
      function onWin() { compute(); }
      window.addEventListener("scroll", onWin, true);
      window.addEventListener("resize", onWin);
      return function () {
        window.removeEventListener("scroll", onWin, true);
        window.removeEventListener("resize", onWin);
      };
    }, [open]);
    return pos;
  }

  /* ── DatePicker ─────────────────────────────────────────────────────────── */
  function DatePicker(props) {
    var label = props.label, hint = props.hint, error = props.error;
    var required = props.required || false, size = props.size || "md";
    var valueProp = props.value, defaultValue = props.defaultValue, onChange = props.onChange;
    var placeholder = props.placeholder || "dd/mm/yyyy";
    var disabled = props.disabled || false;
    var format = props.format || "dd/MM/yyyy";
    var minDate = props.minDate, maxDate = props.maxDate, containerStyle = props.containerStyle;
    var selectableMinDate = effectiveMinDate(minDate, props.allowPast);

    var os = React.useState(false); var open = os[0], setOpen = os[1];
    var is = React.useState(defaultValue || null); var inner = is[0], setInner = is[1];
    var fs = React.useState(false); var focus = fs[0], setFocus = fs[1];
    var controlled = valueProp !== undefined;
    var date = controlled ? valueProp : inner;
    var ref = React.useRef(null);
    var btnRef = React.useRef(null);
    var panelRef = React.useRef(null);
    var s = SZ[size] || SZ.md, invalid = !!error;
    var panelPos = usePanelPosition(open, btnRef, 360);

    React.useEffect(function () {
      if (!open) return;
      function fn(e) {
        if (ref.current && ref.current.contains(e.target)) return;
        if (panelRef.current && panelRef.current.contains(e.target)) return;
        setOpen(false);
      }
      document.addEventListener("mousedown", fn);
      return function () { document.removeEventListener("mousedown", fn); };
    }, [open]);

    function pick(d) {
      if (d && !inBound(d, selectableMinDate, maxDate)) return;
      if (!controlled) setInner(d); if (onChange) onChange(d); setOpen(false);
    }
    function clear(e) { e.stopPropagation(); pick(null); }

    var bc = invalid ? "var(--color-danger)" : (open || focus) ? "var(--color-accent)" : "var(--color-border)";
    var bs = (open || focus) ? (invalid ? "0 0 0 3px var(--color-danger-bg)" : "var(--shadow-focus)") : "none";

    return h("div", { ref: ref, style: Object.assign({ display: "inline-flex", flexDirection: "column", gap: 6, position: "relative" }, containerStyle) },
      label && h("label", { style: { fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 600, color: "var(--color-text)" } },
        label, required && h("span", { style: { color: "var(--color-danger)", marginLeft: 2 } }, "*")),
      h("button", {
        ref: btnRef,
        type: "button", disabled: disabled,
        onFocus: function () { setFocus(true); }, onBlur: function () { setFocus(false); },
        onClick: function () { if (!disabled) setOpen(function (o) { return !o; }); },
        style: {
          display: "flex", alignItems: "center", gap: 8,
          height: s.h, padding: "0 " + s.px + "px", boxSizing: "border-box", width: 248,
          background: disabled ? "var(--color-surface-sunken)" : "var(--color-surface)",
          border: "1px solid " + bc, borderRadius: "var(--radius-base)",
          boxShadow: bs, opacity: disabled ? 0.6 : 1,
          cursor: disabled ? "not-allowed" : "pointer", outline: "none",
          transition: "border-color var(--dur-fast),box-shadow var(--dur-fast)"
        }
      },
        h(Icon, { name: "calendar-line", size: s.ic, color: date ? "var(--color-accent)" : "var(--color-text-subtle)" }),
        h("span", { style: { flex: 1, textAlign: "left", fontFamily: "var(--font-sans)", fontSize: s.fs, color: date ? "var(--color-text)" : "var(--color-text-subtle)" } },
          date ? fmtD(date, format) : placeholder),
        date && !disabled
          ? h("span", {
            role: "button", tabIndex: 0, onClick: clear,
            onKeyDown: function (e) { if (e.key === "Enter" || e.key === " ") clear(e); },
            style: { display: "inline-flex", padding: 0, cursor: "pointer", color: "var(--color-text-subtle)", flexShrink: 0 }
          }, h(Icon, { name: "x-circle-line", size: 16 }))
          : h(Icon, { name: "chevron-down-line", size: 16, color: "var(--color-text-subtle)" })
      ),
      (error || hint) && h("span", { style: { fontFamily: "var(--font-sans)", fontSize: 13, color: invalid ? "var(--color-danger-text)" : "var(--color-text-subtle)" } }, error || hint),
      open && panelPos && window.ReactDOM.createPortal(
        h("div", {
          ref: panelRef,
          style: {
            position: "fixed", left: panelPos.left,
            top: panelPos.top != null ? panelPos.top : undefined,
            bottom: panelPos.bottom != null ? panelPos.bottom : undefined,
            zIndex: 9999
          }
        },
          h(Calendar, { mode: "single", value: date, onChange: pick, minDate: minDate, maxDate: maxDate,
            style: { maxHeight: panelPos.maxHeight, overflowY: "auto" } })
        ),
        document.body
      )
    );
  }

  /* ── DateRangePicker ────────────────────────────────────────────────────── */
  // Giờ (HH:mm, 24h) được GHÉP THẬT vào giá trị Date trả về qua onChange — trước đây ô giờ chỉ là
  // state hiển thị cosmetic, gõ vào không ảnh hưởng start/end thật. Quy ước mặc định khi để trống giờ
  // (không gõ Từ/Đến mà bấm Xong), chốt lại 2026-12-24 theo yêu cầu cụ thể của user — KHÔNG còn badge
  // "Cả ngày" tách riêng (đã bỏ, xem lý do ở isDefaultStart/dtLabel), chỉ còn 2 mốc giờ mặc định xác
  // định, không phụ thuộc state lịch sử:
  //   Bắt đầu — ngày HÔM NAY & chưa chọn giờ  → giờ HIỆN TẠI (now).
  //            ngày TƯƠNG LAI & chưa chọn giờ → 00:01 đầu ngày đó (không dùng 00:00 — mốc 00:01 vừa là
  //            "đầu ngày" vừa là dấu hiệu nhận biết "đây là giờ tự suy ra", không ai gõ tay trùng đúng
  //            00:01, nên badge có thể tự ẩn mà KHÔNG CẦN state riêng theo dõi "auto hay explicit").
  //   Kết thúc — HÔM NAY lẫn TƯƠNG LAI, chưa chọn giờ → cuối ngày đó (23:59), như cũ, không đổi.
  // Chỉ chặn chọn/nhập giờ ở QUÁ KHỨ cho hôm nay khi người dùng GÕ RÕ một giờ (isPastStart) — không
  // khóa mốc Bắt đầu trong bất kỳ trường hợp nào khác, kể cả khi khoảng đang "chạy" (2026-12-23).
  function hhmm(d) { return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); }
  function parseHHMM(str) {
    var m = /^(\d{1,2}):(\d{2})$/.exec((str || "").trim());
    if (!m) return null;
    var hh = parseInt(m[1], 10), mm = parseInt(m[2], 10);
    if (isNaN(hh) || isNaN(mm) || hh < 0 || hh > 23 || mm < 0 || mm > 59) return null;
    return { h: hh, m: mm };
  }
  // Gõ liền số (vd "1545") tự chèn ":" thành "15:45" — không bắt buộc tự gõ dấu hai chấm.
  // Chỉ giữ chữ số, tối đa 4 số (HHmm); giữ nguyên dấu ":" người dùng tự gõ (bị lọc rồi chèn lại nên vô hại).
  function formatHHMMInput(raw) {
    var digits = (raw || "").replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits;
    return digits.slice(0, 2) + ":" + digits.slice(2);
  }
  function endOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 0, 0); }
  function isDefaultStart(d) { return d.getHours() === 0 && d.getMinutes() === 1; }
  function isDefaultEnd(d) { return d.getHours() === 23 && d.getMinutes() === 59; }
  function defaultStartTime(d) {
    var now = new Date();
    if (same(d, now)) return now;
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 1, 0, 0);
  }
  function resolveStart(d, timeStr) {
    var t = parseHHMM(timeStr);
    return t ? new Date(d.getFullYear(), d.getMonth(), d.getDate(), t.h, t.m, 0, 0) : defaultStartTime(d);
  }
  function resolveEnd(d, timeStr) {
    var t = parseHHMM(timeStr);
    return t ? new Date(d.getFullYear(), d.getMonth(), d.getDate(), t.h, t.m, 0, 0) : endOfDay(d);
  }
  // Chỉ chặn khi người dùng GÕ RÕ một giờ đã qua cho hôm nay — để trống thì luôn hợp lệ (tự suy ra 00:00/hiện tại).
  function isPastStart(d, timeStr) {
    var t = parseHHMM(timeStr);
    if (!t || !same(d, new Date())) return false;
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), t.h, t.m, 0, 0) < new Date();
  }
  function violatesOrder(startDT, endDT) { return !!(startDT && endDT && endDT <= startDT); }
  // Đã gõ đủ 4 số (HHmm) nhưng không parse được (giờ > 23 hoặc phút > 59, vd "90:00") — chỉ báo lỗi khi đã gõ ĐỦ,
  // tránh báo sai lúc đang gõ dở (vd mới gõ "9" hay "15" thì chưa đủ để biết hợp lệ hay không).
  function isMalformedHHMM(str) {
    var digits = (str || "").replace(/\D/g, "");
    return digits.length === 4 && !parseHHMM(str);
  }

  function DateRangePicker(props) {
    var label = props.label, hint = props.hint, error = props.error;
    var required = props.required || false, size = props.size || "md";
    var startDateProp = props.startDate, endDateProp = props.endDate;
    var defaultStart = props.defaultStart, defaultEnd = props.defaultEnd;
    var onChange = props.onChange;
    var placeholderStart = props.placeholderStart || "Start date";
    var placeholderEnd = props.placeholderEnd || "End date";
    var disabled = props.disabled || false;
    var format = props.format || "dd/MM/yyyy";
    var minDate = props.minDate, maxDate = props.maxDate;
    var selectableMinDate = effectiveMinDate(minDate, props.allowPast);
    var showTime = props.showTime !== false;
    var containerStyle = props.containerStyle;

    var today = new Date();
    var os = React.useState(false);   var open = os[0], setOpen = os[1];
    var iSs = React.useState(defaultStart || null); var iS = iSs[0], setIS = iSs[1];
    var iEs = React.useState(defaultEnd || null);   var iE = iEs[0], setIE = iEs[1];
    var pks = React.useState(null);   var picking = pks[0], setPicking = pks[1];
    var fcs = React.useState(false);  var focus = fcs[0], setFocus = fcs[1];
    var lvs = React.useState({ year: today.getFullYear(), month: today.getMonth() });
    var leftView = lvs[0], setLeftView = lvs[1];
    var fTs = React.useState({ value: "" }); var fromTime = fTs[0], setFromTime = fTs[1];
    var tTs = React.useState({ value: "" }); var toTime = tTs[0], setToTime = tTs[1];
    var fADs = React.useState(false); var fromAllDay = fADs[0], setFromAllDay = fADs[1];
    var tADs = React.useState(false); var toAllDay = tADs[0], setToAllDay = tADs[1];
    var fEs = React.useState("");     var fErr = fEs[0], setFErr = fEs[1];
    var tEs = React.useState("");     var tErr = tEs[0], setTErr = tEs[1];
    var shs = React.useState(0);      var shakeN = shs[0], setShakeN = shs[1];

    var ctrl = (startDateProp !== undefined) || (endDateProp !== undefined);
    var rs = ctrl ? startDateProp : iS, re = ctrl ? endDateProp : iE;
    var ref = React.useRef(null);
    var panelRef = React.useRef(null);
    var s = SZ[size] || SZ.md, invalid = !!error, hasValue = rs || re;
    var panelPos = usePanelPosition(open, ref, showTime ? 560 : 400);

    var rvD = new Date(leftView.year, leftView.month + 1);
    var rightView = { year: rvD.getFullYear(), month: rvD.getMonth() };

    React.useEffect(function () {
      if (!open) return;
      function fn(e) {
        if (ref.current && ref.current.contains(e.target)) return;
        if (panelRef.current && panelRef.current.contains(e.target)) return;
        setOpen(false); setPicking(null);
      }
      document.addEventListener("mousedown", fn);
      return function () { document.removeEventListener("mousedown", fn); };
    }, [open]);

    // Mở panel lên là phải nhảy calendar tới đúng tháng của giá trị đã chọn — nếu không, sửa 1 khoảng
    // ngày ở quá khứ/tương lai xa sẽ luôn mở ra tháng hiện tại, buộc người dùng bấm prev/next nhiều lần mới thấy lại lựa chọn cũ.
    // Đồng thời nạp lại ô giờ Từ/Đến từ giá trị rs/re đang có (để trống nếu đang ở đúng mặc định 00:00/23:59).
    React.useEffect(function () {
      if (!open) return;
      var seed = rs || re;
      if (seed) setLeftView({ year: seed.getFullYear(), month: seed.getMonth() });
      setFErr(""); setTErr(""); setFromAllDay(false); setToAllDay(false); setShakeN(0);
      setFromTime({ value: (rs && !isDefaultStart(rs)) ? hhmm(rs) : "" });
      setToTime({ value: (re && !isDefaultEnd(re)) ? hhmm(re) : "" });
    }, [open]);

    function dayClick(d) {
      if (!inBound(d, selectableMinDate, maxDate)) return;
      if (picking === "start" || !rs) {
        if (isMalformedHHMM(fromTime.value)) { setFErr("Giờ không hợp lệ — giờ 00–23, phút 00–59."); return; }
        if (isPastStart(d, fromTime.value)) { setFErr("Giờ đã qua — vui lòng chọn giờ hiện tại trở đi."); return; }
        var startDT = resolveStart(d, fromTime.value);
        if (!ctrl) { setIS(startDT); setIE(null); }
        setPicking("end"); setToTime({ value: "" }); setFErr(""); setTErr("");
        if (onChange) onChange({ start: startDT, end: null });
      } else {
        if (isMalformedHHMM(toTime.value)) { setTErr("Giờ không hợp lệ — giờ 00–23, phút 00–59."); return; }
        var endDT = resolveEnd(d, toTime.value);
        var s2 = rs, e2 = endDT;
        var swapped = endDT < rs;
        if (swapped) { s2 = endDT; e2 = rs; } // bấm ngày trước Bắt đầu → hoán đổi (giữ UX cũ)
        if (!ctrl) { setIS(s2); setIE(e2); }
        if (swapped) {
          // Vai trò Bắt đầu/Kết thúc vừa hoán đổi NGÀY/GIỜ thật (s2/e2) — phải hoán luôn 2 Ô NHẬP giờ
          // Từ/Đến theo đúng vai trò mới, nếu không ô Từ sẽ tiếp tục hiện giờ của ngày đã thành Kết thúc
          // và ngược lại, trông như "Kết thúc đứng trước Bắt đầu" dù thanh đóng vẫn đúng thứ tự thời gian.
          var oldFromTime = fromTime, oldToTime = toTime;
          setFromTime(oldToTime); setToTime(oldFromTime);
        }
        setPicking(null); setTErr("");
        if (onChange) onChange({ start: s2, end: e2 });
      }
    }
    function onFromTimeChange(nextTime) {
      setFromTime(nextTime);
      if (!rs) return;
      if (isMalformedHHMM(nextTime.value)) { setFErr("Giờ không hợp lệ — giờ 00–23, phút 00–59."); return; }
      if (isPastStart(rs, nextTime.value)) { setFErr("Giờ đã qua — vui lòng chọn giờ hiện tại trở đi."); return; }
      var startDT = resolveStart(rs, nextTime.value);
      if (re && violatesOrder(startDT, re)) { setFErr(""); setTErr("Thời gian kết thúc phải sau thời gian bắt đầu."); return; }
      setFErr(""); setTErr("");
      if (!ctrl) setIS(startDT);
      if (onChange) onChange({ start: startDT, end: re });
    }
    function onToTimeChange(nextTime) {
      setToTime(nextTime);
      if (!re) return;
      if (isMalformedHHMM(nextTime.value)) { setTErr("Giờ không hợp lệ — giờ 00–23, phút 00–59."); return; }
      var endDT = resolveEnd(re, nextTime.value);
      if (rs && violatesOrder(rs, endDT)) { setTErr("Thời gian kết thúc phải sau thời gian bắt đầu."); return; }
      setTErr("");
      if (!ctrl) setIE(endDT);
      if (onChange) onChange({ start: rs, end: endDT });
    }
    function onFromAllDayChange(checked) {
      setFromAllDay(checked); setFromTime({ value: "" });
      if (!rs) return;
      var startDT = defaultStartTime(rs);
      if (re && violatesOrder(startDT, re)) { setTErr("Thời gian kết thúc phải sau thời gian bắt đầu."); }
      if (!ctrl) setIS(startDT);
      if (onChange) onChange({ start: startDT, end: re });
    }
    function onToAllDayChange(checked) {
      setToAllDay(checked); setToTime({ value: "" });
      if (!re) return;
      var endDT = endOfDay(re);
      if (rs && violatesOrder(rs, endDT)) { setTErr("Thời gian kết thúc phải sau thời gian bắt đầu."); return; }
      setTErr("");
      if (!ctrl) setIE(endDT);
      if (onChange) onChange({ start: rs, end: endDT });
    }
    function clearRange(e) {
      e.stopPropagation();
      if (!ctrl) { setIS(null); setIE(null); }
      setPicking(null); setOpen(false); setFErr(""); setTErr("");
      if (onChange) onChange({ start: null, end: null });
    }
    function prevMonth() { setLeftView(function (v) { var d = new Date(v.year, v.month - 1); return { year: d.getFullYear(), month: d.getMonth() }; }); }
    function nextMonth() { setLeftView(function (v) { var d = new Date(v.year, v.month + 1); return { year: d.getFullYear(), month: d.getMonth() }; }); }

    // Bấm "Xong" phải kiểm tra lại toàn bộ (không chỉ dựa vào fErr/tErr đang có, vì gõ dở — chưa đủ 4 số —
    // chưa bị coi là sai lúc đang gõ) — gõ dở hoặc sai định dạng/thứ tự thì CHẶN đóng panel, báo lỗi + rung nhẹ.
    function timeFieldInvalidForSubmit(str) {
      var digits = (str || "").replace(/\D/g, "");
      if (!digits.length) return false; // để trống -> hợp lệ, dùng giờ mặc định
      if (digits.length < 4) return true; // gõ dở, chưa đủ 4 số để biết giờ gì
      return !parseHHMM(str);
    }
    function validateForDone() {
      var fBad = timeFieldInvalidForSubmit(fromTime.value);
      var tBad = timeFieldInvalidForSubmit(toTime.value);
      var nextFErr = "", nextTErr = "";
      if (fBad) nextFErr = "Giờ không hợp lệ — giờ 00–23, phút 00–59.";
      else if (rs && isPastStart(rs, fromTime.value)) nextFErr = "Giờ đã qua — vui lòng chọn giờ hiện tại trở đi.";
      if (tBad) nextTErr = "Giờ không hợp lệ — giờ 00–23, phút 00–59.";
      else if (!nextFErr && rs && re && violatesOrder(resolveStart(rs, fromTime.value), resolveEnd(re, toTime.value))) nextTErr = "Thời gian kết thúc phải sau thời gian bắt đầu.";
      setFErr(nextFErr); setTErr(nextTErr);
      return !nextFErr && !nextTErr;
    }
    function handleDone() {
      if (!validateForDone()) { setShakeN(function (n) { return n + 1; }); return; }
      setOpen(false); setPicking(null); setFErr(""); setTErr("");
    }

    var bc = invalid ? "var(--color-danger)" : (open || focus) ? "var(--color-accent)" : "var(--color-border)";
    var bs = (open || focus) ? (invalid ? "0 0 0 3px var(--color-danger-bg)" : "var(--shadow-focus)") : "none";

    function TimeField(tf) {
      return h("div", { style: { display: "flex", flexDirection: "column", gap: 6, flex: 1, minWidth: 0 } },
        h("span", { style: { fontSize: 12, fontWeight: 600, color: "var(--color-text-subtle)", fontFamily: "var(--font-sans)" } }, tf.label),
        h("div", { style: { display: "flex", alignItems: "center", gap: 8 } },
          // 24h duy nhất (không AM/PM) — khớp quy ước giờ của người dùng VN, không cần ô chọn buổi riêng.
          h("input", {
            type: "text", inputMode: "numeric", placeholder: "HH:mm", value: tf.time.value || "", maxLength: 5,
            disabled: tf.allDay,
            onChange: function (e) { if (tf.onTC) tf.onTC({ value: formatHHMMInput(e.target.value) }); },
            style: { flex: 1, minWidth: 0, height: 40, boxSizing: "border-box", border: "1px solid var(--color-border)", borderRadius: "var(--radius-base)", outline: "none", padding: "0 10px", fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--color-text)", background: tf.allDay ? "var(--color-surface-sunken)" : "var(--color-surface)" }
          })
        ),
        h("label", { style: { display: "flex", alignItems: "center", gap: 6, cursor: "pointer", userSelect: "none", fontSize: 13, fontFamily: "var(--font-sans)", color: "var(--color-text)" } },
          h("input", { type: "checkbox", checked: tf.allDay || false, onChange: function (e) { if (tf.onAD) tf.onAD(e.target.checked); }, style: { width: 14, height: 14, accentColor: "var(--color-accent)", cursor: "pointer" } }),
          "Cả ngày"
        ),
        tf.err && h("span", { style: { fontSize: 12, fontFamily: "var(--font-sans)", color: "var(--color-danger-text)" } }, tf.err)
      );
    }

    // isDefault(d) = true khi giờ của d trùng đúng mốc mặc định cố định (00:01 cho Bắt đầu-tương lai,
    // 23:59 cho Kết thúc) → hiện badge chữ "Cả ngày" (không icon đồng hồ) thay vì badge giờ cụ thể.
    // false (bao gồm "Bắt đầu = hôm nay, giờ hiện tại", vd "10:12") → hiện badge giờ cụ thể như bình
    // thường. Đây LÀ SUY RA THẲNG TỪ GIÁ TRỊ DATE hiện có (stateless) — không dùng state riêng để "nhớ"
    // auto hay explicit như bản thử trước (đã bỏ 2026-12-24: state đó lệch khi mở lại panel trên giá
    // trị cũ rồi chọn lại ngày gây hoán đổi Bắt đầu/Kết thúc). Vì 00:01/23:59 là 2 mốc CỐ ĐỊNH, không
    // phụ thuộc "now", nên kiểm tra trực tiếp trên giá trị hiện tại luôn khớp với thực tế, kể cả sau
    // hoán đổi — không có nguy cơ lệch như state đã gặp (đã kiểm chứng lại bằng test5.js).
    function dtLabel(d, placeholder, isDefault) {
      if (!d) return h("span", { style: { fontFamily: "var(--font-sans)", fontSize: s.fs, color: "var(--color-text-subtle)", whiteSpace: "nowrap" } }, placeholder);
      var auto = isDefault(d);
      return h("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, minWidth: 0 } },
        h("span", { style: { fontFamily: "var(--font-sans)", fontSize: s.fs, fontWeight: 600, color: "var(--color-text)", whiteSpace: "nowrap" } }, fmtD(d, format)),
        showTime && h("span", {
          style: { display: "inline-flex", alignItems: "center", gap: 3, fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 500, color: "var(--color-text-subtle)", background: "var(--color-surface-alt)", borderRadius: "var(--radius-full)", padding: auto ? "1px 8px" : "1px 8px 1px 6px", whiteSpace: "nowrap", flexShrink: 0 }
        },
          !auto && h(Icon, { name: "clock-line", size: 12, color: "var(--color-text-subtle)" }),
          auto ? "Cả ngày" : hhmm(d)
        )
      );
    }

    var panel = open && panelPos && window.ReactDOM.createPortal(h("div", {
      key: "rangePanel" + shakeN, // đổi key mỗi lần rung → ép remount để CSS animation luôn chạy lại từ đầu
      ref: panelRef,
      style: {
        position: "fixed",
        left: panelPos.left,
        top: panelPos.top != null ? panelPos.top : undefined,
        bottom: panelPos.bottom != null ? panelPos.bottom : undefined,
        maxHeight: panelPos.maxHeight, overflowY: "auto",
        zIndex: 9999,
        background: "var(--color-surface)", border: "1px solid var(--color-border-pale)",
        borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-overlay)",
        padding: 20, boxSizing: "border-box", userSelect: "none", width: 580,
        animation: shakeN ? "fptShake .4s ease" : undefined
      }
    },
      h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 } },
        h(NavBtn, { icon: "chevron-left-01-line", label: "Prev", onClick: prevMonth }),
        h("div", { style: { display: "flex", flex: 1, justifyContent: "space-around", padding: "0 8px" } },
          h("span", { style: { fontSize: 15, fontWeight: 700, color: "var(--color-text)", fontFamily: "var(--font-sans)" } }, MOS[leftView.month] + " " + leftView.year),
          h("span", { style: { fontSize: 15, fontWeight: 700, color: "var(--color-text)", fontFamily: "var(--font-sans)" } }, MOS[rightView.month] + " " + rightView.year)
        ),
        h(NavBtn, { icon: "chevron-right-01-line", label: "Next", onClick: nextMonth })
      ),
      h("div", { style: { display: "flex", gap: 8 } },
        h("div", { style: { flex: 1 } }, h(CalendarGrid, { view: leftView, mode: "range", rangeStart: rs, rangeEnd: re, onDayClick: dayClick, minDate: selectableMinDate, maxDate: maxDate })),
        h("div", { style: { width: 1, background: "var(--color-border-pale)", alignSelf: "stretch" } }),
        h("div", { style: { flex: 1 } }, h(CalendarGrid, { view: rightView, mode: "range", rangeStart: rs, rangeEnd: re, onDayClick: dayClick, minDate: selectableMinDate, maxDate: maxDate }))
      ),
      showTime && h("div", { style: { marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--color-border-pale)" } },
        h("div", { style: { display: "flex", gap: 16 } },
          TimeField({ label: "Từ", time: fromTime, allDay: fromAllDay, err: fErr, onTC: onFromTimeChange, onAD: onFromAllDayChange }),
          TimeField({ label: "Đến", time: toTime, allDay: toAllDay, err: tErr, onTC: onToTimeChange, onAD: onToAllDayChange })
        )
      ),
      h("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 } },
        h("button", {
          type: "button", onClick: function () { setOpen(false); setPicking(null); setFErr(""); setTErr(""); },
          style: { padding: "8px 20px", borderRadius: "var(--radius-full)", border: "1px solid var(--color-border)", background: "transparent", fontFamily: "var(--font-sans)", fontSize: 14, cursor: "pointer", color: "var(--color-text)" }
        }, "Hủy"),
        h("button", {
          type: "button", onClick: handleDone,
          style: { padding: "8px 20px", borderRadius: "var(--radius-full)", border: "none", background: "var(--color-accent)", fontFamily: "var(--font-sans)", fontSize: 14, cursor: "pointer", color: "#fff", fontWeight: 600 }
        }, "Xong")
      )
    ), document.body);

    return h("div", { ref: ref, style: Object.assign({ display: "inline-flex", flexDirection: "column", gap: 6, position: "relative" }, containerStyle) },
      label && h("label", { style: { fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 600, color: "var(--color-text)" } },
        label, required && h("span", { style: { color: "var(--color-danger)", marginLeft: 2 } }, "*")),
      h("div", {
        style: {
          display: "flex", alignItems: "stretch", height: s.h,
          background: disabled ? "var(--color-surface-sunken)" : "var(--color-surface)",
          border: "1px solid " + bc, borderRadius: "var(--radius-base)",
          boxShadow: bs, opacity: disabled ? 0.6 : 1, overflow: "hidden", width: containerStyle && containerStyle.width ? containerStyle.width : 340, boxSizing: "border-box",
          transition: "border-color var(--dur-fast),box-shadow var(--dur-fast)"
        }
      },
        h("button", {
          type: "button", disabled: disabled,
          onClick: function () { if (!disabled) { setOpen(true); setPicking("start"); setShakeN(0); } },
          onFocus: function () { setFocus(true); }, onBlur: function () { setFocus(false); },
          style: { display: "flex", alignItems: "center", gap: 6, flex: 1, padding: "0 " + s.px + "px", border: "none", outline: "none", cursor: "pointer", background: picking === "start" ? "var(--color-accent-bg)" : "transparent", transition: "background var(--dur-fast)" }
        },
          h(Icon, { name: "calendar-line", size: s.ic, color: rs ? "var(--color-accent)" : "var(--color-text-subtle)" }),
          dtLabel(rs, placeholderStart, isDefaultStart)
        ),
        h("div", { style: { width: 1, alignSelf: "stretch", background: "var(--color-border)", margin: "8px 0" } }),
        h("button", {
          type: "button", disabled: disabled,
          onClick: function () { if (!disabled) { setOpen(true); setPicking("end"); setShakeN(0); } },
          onFocus: function () { setFocus(true); }, onBlur: function () { setFocus(false); },
          style: { display: "flex", alignItems: "center", gap: 6, flex: 1, padding: "0 " + s.px + "px", border: "none", outline: "none", cursor: "pointer", background: picking === "end" ? "var(--color-accent-bg)" : "transparent", transition: "background var(--dur-fast)" }
        },
          h(Icon, { name: "calendar-line", size: s.ic, color: re ? "var(--color-accent)" : "var(--color-text-subtle)" }),
          dtLabel(re, placeholderEnd, isDefaultEnd)
        ),
        h("div", { style: { display: "flex", alignItems: "center", paddingRight: 10, gap: 2 } },
          hasValue && !disabled && h("button", {
            type: "button", onClick: clearRange,
            style: { display: "inline-flex", border: "none", background: "transparent", padding: "0 2px", cursor: "pointer", color: "var(--color-text-subtle)" }
          }, h(Icon, { name: "x-circle-line", size: 16 })),
          h(Icon, { name: "chevron-down-line", size: 16, color: "var(--color-text-subtle)" })
        )
      ),
      (error || hint) && h("span", { style: { fontFamily: "var(--font-sans)", fontSize: 13, color: invalid ? "var(--color-danger-text)" : "var(--color-text-subtle)" } }, error || hint),
      panel
    );
  }

  /* ── Register ───────────────────────────────────────────────────────────── */
  window.ZENKaizenDesignSystem_4069b4 = Object.assign(DS, {
    Calendar: Calendar,
    DatePicker: DatePicker,
    DateRangePicker: DateRangePicker
  });
  // legacy alias
  window.FPTDatePicker = { Calendar: Calendar, DatePicker: DatePicker, DateRangePicker: DateRangePicker };
})(0);
