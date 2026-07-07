/* @ds-bundle: {"format":4,"namespace":"MysteryVoiceDesignSystem_7ed985","components":[{"name":"Transcript","sourcePath":"components/audit/Transcript.jsx"},{"name":"WaveformPlayer","sourcePath":"components/audit/WaveformPlayer.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Skeleton","sourcePath":"components/feedback/Skeleton.jsx"},{"name":"SkeletonCard","sourcePath":"components/feedback/Skeleton.jsx"},{"name":"StateView","sourcePath":"components/feedback/StateView.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Icon","sourcePath":"components/icons/Icon.jsx"},{"name":"KpiCard","sourcePath":"components/metrics/KpiCard.jsx"},{"name":"ScoreCircle","sourcePath":"components/metrics/ScoreCircle.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/audit/Transcript.jsx":"64358a4babfd","components/audit/WaveformPlayer.jsx":"c22ac9c9b940","components/display/Badge.jsx":"13d3f714ab1e","components/display/Card.jsx":"fcff927dd14a","components/feedback/Dialog.jsx":"936f7b8e7dba","components/feedback/Skeleton.jsx":"dbbbd1521a10","components/feedback/StateView.jsx":"65d54a0b4cc4","components/feedback/Toast.jsx":"e8e88a171683","components/feedback/Tooltip.jsx":"89ab4770e0ab","components/forms/Button.jsx":"92fe207cc6ad","components/forms/Checkbox.jsx":"962d44bba17c","components/forms/Input.jsx":"bea029899228","components/forms/Select.jsx":"4085f53e4b12","components/forms/Switch.jsx":"6fa7fcaa1c65","components/icons/Icon.jsx":"4da962ef65ab","components/metrics/KpiCard.jsx":"df605543e958","components/metrics/ScoreCircle.jsx":"f26603c3fceb","components/navigation/Tabs.jsx":"6c7d74904c87","ui_kits/dashboard/AppShell.jsx":"4e6ddd5ed1f4","ui_kits/dashboard/CallDetailScreen.jsx":"bb8e2217797f","ui_kits/dashboard/OverviewScreen.jsx":"d01935bd39dd","ui_kits/dashboard/ScenariosScreen.jsx":"484235fee8e6","ui_kits/dashboard/ScheduleScreen.jsx":"226455a9540f","ui_kits/dashboard/TargetsScreen.jsx":"9ee2f0bdd5ab","ui_kits/dashboard/data.js":"e1f0758ba184"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MysteryVoiceDesignSystem_7ed985 = window.MysteryVoiceDesignSystem_7ed985 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/audit/Transcript.jsx
try { (() => {
/**
 * Mystery Voice — Transcript
 * Speaker-attributed call transcript with timestamps and sentiment highlights.
 * lines: [{ speaker, role, at, text, sentiment }]
 *   role: 'agent' (satış temsilcisi) | 'shopper' (AI gizli müşteri)
 *   sentiment: 'positive' | 'negative' | 'flag' | undefined
 */
function Transcript({
  lines = [],
  activeIndex = -1,
  onLineClick = null,
  style = {}
}) {
  const roleMeta = {
    agent: {
      color: 'var(--primary)',
      bg: 'var(--accent)',
      label: 'Temsilci'
    },
    shopper: {
      color: 'var(--gray-600)',
      bg: 'var(--gray-100)',
      label: 'Gizli müşteri'
    }
  };
  const hlBg = {
    positive: 'var(--hl-positive)',
    negative: 'var(--hl-negative)',
    flag: 'var(--hl-flag)'
  };
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      ...style
    }
  }, lines.map((ln, i) => {
    const m = roleMeta[ln.role] || roleMeta.shopper;
    const active = i === activeIndex;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      onClick: () => onLineClick?.(i, ln),
      style: {
        display: 'grid',
        gridTemplateColumns: '48px 1fr',
        gap: 12,
        padding: '10px 12px',
        borderRadius: 'var(--radius-md)',
        background: active ? 'var(--accent)' : 'transparent',
        boxShadow: active ? 'inset 0 0 0 1px var(--primary)' : 'none',
        cursor: onLineClick ? 'pointer' : 'default',
        transition: 'background var(--dur-fast)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        color: 'var(--muted-foreground)',
        paddingTop: 2
      }
    }, fmt(ln.at)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        font: 'var(--text-caption)',
        fontWeight: 'var(--fw-semibold)',
        color: m.color
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 7,
        height: 7,
        borderRadius: '50%',
        background: m.color
      }
    }), ln.speaker || m.label), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--text-body)',
        color: 'var(--foreground)',
        lineHeight: 'var(--lh-relaxed)',
        background: ln.sentiment ? hlBg[ln.sentiment] : 'transparent',
        borderRadius: 4,
        padding: ln.sentiment ? '2px 6px' : 0,
        width: 'fit-content',
        boxDecorationBreak: 'clone',
        WebkitBoxDecorationBreak: 'clone'
      }
    }, ln.text)));
  }));
}
Object.assign(__ds_scope, { Transcript });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/audit/Transcript.jsx", error: String((e && e.message) || e) }); }

// components/audit/WaveformPlayer.jsx
try { (() => {
/**
 * Mystery Voice — WaveformPlayer
 * Audio waveform scrubber for call recordings. Visual + interactive stub
 * (drives its own progress on play; no real audio decoding required).
 */
function WaveformPlayer({
  peaks = null,
  duration = 132,
  playedColor = 'var(--primary)',
  unplayedColor = 'var(--gray-300)',
  markers = [],
  onSeek = null,
  style = {}
}) {
  const bars = React.useMemo(() => peaks || defaultPeaks(64), [peaks]);
  const [progress, setProgress] = React.useState(0); // 0..1
  const [playing, setPlaying] = React.useState(false);
  const raf = React.useRef(null);
  const last = React.useRef(null);
  React.useEffect(() => {
    if (!playing) return;
    const tick = t => {
      if (last.current == null) last.current = t;
      const dt = (t - last.current) / 1000;
      last.current = t;
      setProgress(p => {
        const next = p + dt / duration;
        if (next >= 1) {
          setPlaying(false);
          return 1;
        }
        return next;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf.current);
      last.current = null;
    };
  }, [playing, duration]);
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const seekTo = frac => {
    const f = Math.max(0, Math.min(1, frac));
    setProgress(f);
    onSeek?.(f * duration);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: 14,
      background: 'var(--surface-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (progress >= 1) setProgress(0);
      setPlaying(!playing);
    },
    "aria-label": playing ? 'Duraklat' : 'Oynat',
    style: {
      width: 42,
      height: 42,
      flex: 'none',
      borderRadius: '50%',
      border: 'none',
      background: 'var(--primary)',
      color: 'var(--primary-foreground)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: 'var(--shadow-sm)'
    }
  }, playing ? /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "6",
    y: "5",
    width: "4",
    height: "14",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "5",
    width: "4",
    height: "14",
    rx: "1"
  })) : /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    style: {
      marginLeft: 2
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 5v14l11-7z"
  }))), /*#__PURE__*/React.createElement("div", {
    onClick: e => {
      const r = e.currentTarget.getBoundingClientRect();
      seekTo((e.clientX - r.left) / r.width);
    },
    style: {
      position: 'relative',
      flex: 1,
      height: 44,
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      cursor: 'pointer'
    }
  }, bars.map((h, i) => {
    const played = i / bars.length <= progress;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        flex: 1,
        height: `${18 + h * 26}px`,
        borderRadius: 2,
        background: played ? playedColor : unplayedColor,
        transition: 'background var(--dur-fast)'
      }
    });
  }), markers.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: `m${i}`,
    title: m.label,
    style: {
      position: 'absolute',
      top: -2,
      bottom: -2,
      left: `${m.at / duration * 100}%`,
      width: 2,
      background: m.color || 'var(--warning)',
      borderRadius: 2
    }
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--muted-foreground)',
      flex: 'none',
      minWidth: 84,
      textAlign: 'right'
    }
  }, fmt(progress * duration), " / ", fmt(duration)));
}
function defaultPeaks(n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const base = Math.sin(i / 3) * 0.3 + 0.5;
    out.push(Math.max(0.08, Math.min(1, base + Math.sin(i * 1.7) * 0.25)));
  }
  return out;
}
Object.assign(__ds_scope, { WaveformPlayer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/audit/WaveformPlayer.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mystery Voice — Badge
 * Compact status/label pill. Tones map to semantic colors.
 */
function Badge({
  tone = 'neutral',
  variant = 'soft',
  size = 'md',
  dot = false,
  leadingIcon = null,
  style = {},
  children,
  ...rest
}) {
  const tones = {
    neutral: {
      fg: 'var(--gray-600)',
      bg: 'var(--gray-100)',
      solid: 'var(--gray-600)',
      dot: 'var(--gray-400)'
    },
    brand: {
      fg: 'var(--blue-700)',
      bg: 'var(--blue-50)',
      solid: 'var(--primary)',
      dot: 'var(--primary)'
    },
    success: {
      fg: 'var(--green-600)',
      bg: 'var(--green-50)',
      solid: 'var(--green-600)',
      dot: 'var(--green-600)'
    },
    warning: {
      fg: 'var(--amber-600)',
      bg: 'var(--amber-50)',
      solid: 'var(--amber-600)',
      dot: 'var(--amber-600)'
    },
    danger: {
      fg: 'var(--red-600)',
      bg: 'var(--red-50)',
      solid: 'var(--red-600)',
      dot: 'var(--red-600)'
    }
  };
  const t = tones[tone] || tones.neutral;
  const sizes = {
    sm: {
      pad: '2px 7px',
      font: 11,
      h: 18
    },
    md: {
      pad: '3px 9px',
      font: 12,
      h: 22
    }
  };
  const s = sizes[size] || sizes.md;
  const styles = variant === 'solid' ? {
    background: t.solid,
    color: '#fff'
  } : variant === 'outline' ? {
    background: 'transparent',
    color: t.fg,
    boxShadow: `inset 0 0 0 1px ${t.fg}`
  } : {
    background: t.bg,
    color: t.fg
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: s.pad,
      minHeight: s.h,
      borderRadius: 'var(--radius-full)',
      fontFamily: 'var(--font-sans)',
      fontSize: s.font,
      fontWeight: 'var(--fw-medium)',
      lineHeight: 1,
      whiteSpace: 'nowrap',
      ...styles,
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: variant === 'solid' ? '#fff' : t.dot
    }
  }), leadingIcon, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mystery Voice — Card
 * Surface container with optional header (title/description/action) and footer.
 */
function Card({
  title = null,
  description = null,
  action = null,
  footer = null,
  padding = 20,
  interactive = false,
  style = {},
  bodyStyle = {},
  children,
  ...rest
}) {
  const hasHeader = title || description || action;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      overflow: 'hidden',
      transition: interactive ? 'box-shadow var(--dur-base), transform var(--dur-base)' : 'none',
      cursor: interactive ? 'pointer' : 'default',
      ...style
    },
    onMouseEnter: interactive ? e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
    } : undefined,
    onMouseLeave: interactive ? e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
    } : undefined
  }, rest), hasHeader && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12,
      padding: `${padding}px ${padding}px 0`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-h3)',
      color: 'var(--card-foreground)'
    }
  }, title), description && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)'
    }
  }, description)), action && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none'
    }
  }, action)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding,
      ...bodyStyle
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: `0 ${padding}px ${padding}px`,
      borderTop: '1px solid var(--border)',
      marginTop: -4,
      paddingTop: 16
    }
  }, footer));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
/**
 * Mystery Voice — Dialog
 * Centered modal with overlay. Controlled via `open` + `onClose`.
 */
function Dialog({
  open = false,
  onClose = null,
  title = null,
  description = null,
  footer = null,
  width = 480,
  closeButton = true,
  children
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      background: 'rgba(11,30,63,0.45)',
      backdropFilter: 'blur(2px)',
      animation: 'mv-fade-in var(--dur-base) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      background: 'var(--popover)',
      color: 'var(--popover-foreground)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--shadow-lg)',
      border: '1px solid var(--border)',
      animation: 'mv-pop-in var(--dur-base) var(--ease-out)',
      overflow: 'hidden'
    }
  }, (title || closeButton) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12,
      padding: '20px 22px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-h3)',
      color: 'var(--foreground)'
    }
  }, title), description && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)'
    }
  }, description)), closeButton && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Kapat",
    style: {
      width: 30,
      height: 30,
      flex: 'none',
      borderRadius: 'var(--radius-md)',
      border: 'none',
      background: 'transparent',
      color: 'var(--muted-foreground)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'var(--muted)',
    onMouseLeave: e => e.currentTarget.style.background = 'transparent'
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18M6 6l12 12"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 22px',
      font: 'var(--text-body)',
      color: 'var(--foreground)'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 10,
      padding: '0 22px 20px'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Skeleton.jsx
try { (() => {
/**
 * Mystery Voice — Skeleton
 * Loading placeholder with a subtle left-to-right shimmer.
 * variant: line | block | circle. Compose several for a skeleton screen.
 */
function Skeleton({
  variant = 'line',
  width,
  height,
  radius,
  style = {}
}) {
  const presets = {
    line: {
      width: width || '100%',
      height: height || 12,
      radius: radius || 'var(--radius-sm)'
    },
    block: {
      width: width || '100%',
      height: height || 80,
      radius: radius || 'var(--radius-md)'
    },
    circle: {
      width: width || 36,
      height: height || 36,
      radius: '50%'
    }
  };
  const p = presets[variant] || presets.line;
  return /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'block',
      width: p.width,
      height: p.height,
      borderRadius: p.radius,
      flex: 'none',
      background: 'linear-gradient(90deg, var(--muted) 25%, color-mix(in srgb, var(--muted) 55%, var(--background)) 37%, var(--muted) 63%)',
      backgroundSize: '200% 100%',
      animation: 'mv-shimmer 1.4s var(--ease-standard) infinite',
      ...style
    }
  });
}

/** Prebuilt KPI-tile skeleton (matches KpiCard footprint). */
function SkeletonCard({
  lines = 2,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      ...style
    }
  }, /*#__PURE__*/React.createElement(Skeleton, {
    variant: "line",
    width: "45%",
    height: 12
  }), /*#__PURE__*/React.createElement(Skeleton, {
    variant: "line",
    width: "65%",
    height: 24
  }), Array.from({
    length: Math.max(0, lines - 1)
  }).map((_, i) => /*#__PURE__*/React.createElement(Skeleton, {
    key: i,
    variant: "line",
    width: `${70 - i * 15}%`,
    height: 10
  })));
}
Object.assign(__ds_scope, { Skeleton, SkeletonCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Skeleton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/StateView.jsx
try { (() => {
/**
 * Mystery Voice — StateView
 * Centered empty / error / no-results placeholder with icon, copy, and action.
 * tone: empty | error | processing
 * Pass an `icon` node (e.g. <Icon name="phone-off" size={26} />).
 */
function StateView({
  tone = 'empty',
  icon = null,
  title,
  description = null,
  action = null,
  compact = false,
  style = {}
}) {
  const tones = {
    empty: {
      color: 'var(--muted-foreground)',
      bg: 'var(--muted)'
    },
    error: {
      color: 'var(--destructive)',
      bg: 'color-mix(in srgb, var(--destructive) 12%, transparent)'
    },
    processing: {
      color: 'var(--primary)',
      bg: 'var(--accent)'
    }
  };
  const t = tones[tone] || tones.empty;
  return /*#__PURE__*/React.createElement("div", {
    role: tone === 'error' ? 'alert' : 'status',
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      gap: 12,
      padding: compact ? '28px 20px' : '52px 24px',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: compact ? 44 : 56,
      height: compact ? 44 : 56,
      borderRadius: 'var(--radius-lg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: t.bg,
      color: t.color
    }
  }, tone === 'processing' ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: '50%',
      border: '2.5px solid currentColor',
      borderTopColor: 'transparent',
      animation: 'mv-spin 0.8s linear infinite'
    }
  }) : icon), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      maxWidth: 380
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-h3)',
      color: 'var(--foreground)'
    }
  }, title), description && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--muted-foreground)',
      lineHeight: 1.5
    }
  }, description)), action && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, action));
}
Object.assign(__ds_scope, { StateView });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/StateView.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
/**
 * Mystery Voice — Toast
 * Single notification bar. Compose your own stack/queue around it.
 * tone: info | success | warning | danger
 */
function Toast({
  tone = 'info',
  title,
  description = null,
  onClose = null,
  style = {}
}) {
  const tones = {
    info: {
      color: 'var(--primary)',
      icon: 'M12 16v-4M12 8h.01',
      ring: 'var(--primary)'
    },
    success: {
      color: 'var(--success)',
      icon: 'M20 6 9 17l-5-5',
      ring: 'var(--success)'
    },
    warning: {
      color: 'var(--warning)',
      icon: 'M12 9v4M12 17h.01',
      ring: 'var(--warning)'
    },
    danger: {
      color: 'var(--destructive)',
      icon: 'M18 6 6 18M6 6l12 12',
      ring: 'var(--destructive)'
    }
  };
  const t = tones[tone] || tones.info;
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      width: 360,
      maxWidth: '100%',
      padding: '14px 16px',
      background: 'var(--popover)',
      color: 'var(--popover-foreground)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      animation: 'mv-pop-in var(--dur-base) var(--ease-out)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      flex: 'none',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'color-mix(in srgb, ' + t.color + ' 14%, transparent)',
      color: t.color
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, tone === 'info' || tone === 'warning' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: t.icon
  })) : /*#__PURE__*/React.createElement("path", {
    d: t.icon
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--foreground)'
    }
  }, title), description && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)'
    }
  }, description)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Kapat",
    style: {
      border: 'none',
      background: 'transparent',
      color: 'var(--muted-foreground)',
      cursor: 'pointer',
      padding: 2,
      display: 'flex',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18M6 6l12 12"
  }))));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
/**
 * Mystery Voice — Tooltip
 * Hover/focus tooltip. Wraps a single trigger child.
 */
function Tooltip({
  content,
  side = 'top',
  children,
  style = {}
}) {
  const [open, setOpen] = React.useState(false);
  const pos = {
    top: {
      bottom: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      marginBottom: 8
    },
    bottom: {
      top: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      marginTop: 8
    },
    left: {
      right: '100%',
      top: '50%',
      transform: 'translateY(-50%)',
      marginRight: 8
    },
    right: {
      left: '100%',
      top: '50%',
      transform: 'translateY(-50%)',
      marginLeft: 8
    }
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false)
  }, children, open && /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      zIndex: 900,
      ...pos[side],
      background: 'var(--navy-900)',
      color: '#fff',
      padding: '6px 10px',
      borderRadius: 'var(--radius-sm)',
      font: 'var(--text-caption)',
      whiteSpace: 'nowrap',
      pointerEvents: 'none',
      boxShadow: 'var(--shadow-md)',
      animation: 'mv-fade-in var(--dur-fast) var(--ease-standard)',
      ...style
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mystery Voice — Button
 * Variants: primary | secondary | outline | ghost | destructive | link
 * Sizes: sm | md | lg | icon
 */
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leadingIcon = null,
  trailingIcon = null,
  fullWidth = false,
  type = 'button',
  style = {},
  children,
  ...rest
}) {
  const sizes = {
    sm: {
      height: 32,
      padding: '0 12px',
      font: 13,
      gap: 6,
      radius: 'var(--radius-md)'
    },
    md: {
      height: 38,
      padding: '0 16px',
      font: 14,
      gap: 8,
      radius: 'var(--radius-md)'
    },
    lg: {
      height: 44,
      padding: '0 20px',
      font: 15,
      gap: 8,
      radius: 'var(--radius-lg)'
    },
    icon: {
      height: 38,
      padding: '0',
      font: 14,
      gap: 0,
      radius: 'var(--radius-md)',
      width: 38
    }
  };
  const variants = {
    primary: {
      background: 'var(--primary)',
      color: 'var(--primary-foreground)',
      border: '1px solid transparent',
      boxShadow: 'var(--shadow-xs)'
    },
    secondary: {
      background: 'var(--secondary)',
      color: 'var(--secondary-foreground)',
      border: '1px solid transparent'
    },
    outline: {
      background: 'transparent',
      color: 'var(--foreground)',
      border: '1px solid var(--border)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--foreground)',
      border: '1px solid transparent'
    },
    destructive: {
      background: 'var(--destructive)',
      color: 'var(--destructive-foreground)',
      border: '1px solid transparent',
      boxShadow: 'var(--shadow-xs)'
    },
    link: {
      background: 'transparent',
      color: 'var(--primary)',
      border: '1px solid transparent',
      textDecoration: 'underline',
      textUnderlineOffset: 3
    }
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;
  const isDisabled = disabled || loading;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: isDisabled,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: s.gap,
      height: s.height,
      width: s.width || (fullWidth ? '100%' : 'auto'),
      padding: s.padding,
      borderRadius: s.radius,
      fontFamily: 'var(--font-sans)',
      fontSize: s.font,
      fontWeight: 'var(--fw-medium)',
      lineHeight: 1,
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      opacity: isDisabled ? 0.55 : 1,
      whiteSpace: 'nowrap',
      transition: 'background var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast), opacity var(--dur-fast)',
      ...v,
      ...style
    }
  }, rest), loading && /*#__PURE__*/React.createElement(Spinner, null), !loading && leadingIcon, children && /*#__PURE__*/React.createElement("span", null, children), !loading && trailingIcon);
}
function Spinner() {
  return /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 14,
      height: 14,
      borderRadius: '50%',
      border: '2px solid currentColor',
      borderTopColor: 'transparent',
      display: 'inline-block',
      animation: 'mv-spin 0.7s linear infinite'
    }
  });
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mystery Voice — Checkbox
 * Controlled or uncontrolled checkbox with optional label.
 */
function Checkbox({
  checked,
  defaultChecked,
  onChange,
  label = null,
  disabled = false,
  id,
  style = {},
  ...rest
}) {
  const [internal, setInternal] = React.useState(Boolean(defaultChecked));
  const isControlled = checked !== undefined;
  const isOn = isControlled ? checked : internal;
  const boxId = id || (label ? `mv-cb-${String(label).replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const toggle = e => {
    if (disabled) return;
    if (!isControlled) setInternal(!isOn);
    onChange?.(!isOn, e);
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: boxId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.55 : 1,
      font: 'var(--text-body)',
      color: 'var(--foreground)',
      userSelect: 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", _extends({
    role: "checkbox",
    "aria-checked": isOn,
    id: boxId,
    tabIndex: disabled ? -1 : 0,
    onClick: toggle,
    onKeyDown: e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle(e);
      }
    },
    style: {
      width: 18,
      height: 18,
      flex: 'none',
      borderRadius: 5,
      border: `1.5px solid ${isOn ? 'var(--primary)' : 'var(--input)'}`,
      background: isOn ? 'var(--primary)' : 'var(--background)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background var(--dur-fast), border-color var(--dur-fast)',
      outline: 'none'
    },
    onFocus: e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-focus)';
    },
    onBlur: e => {
      e.currentTarget.style.boxShadow = 'none';
    }
  }, rest), isOn && /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--primary-foreground)",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  }))), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mystery Voice — Input
 * Text field with optional leading icon, label, hint, and error state.
 */
function Input({
  label = null,
  hint = null,
  error = null,
  leadingIcon = null,
  trailingIcon = null,
  size = 'md',
  disabled = false,
  id,
  style = {},
  containerStyle = {},
  ...rest
}) {
  const heights = {
    sm: 32,
    md: 38,
    lg: 44
  };
  const h = heights[size] || 38;
  const invalid = Boolean(error);
  const inputId = id || (label ? `mv-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...containerStyle
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      font: 'var(--text-label)',
      color: 'var(--foreground)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, leadingIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 12,
      display: 'flex',
      color: 'var(--muted-foreground)',
      pointerEvents: 'none'
    }
  }, leadingIcon), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    disabled: disabled,
    "aria-invalid": invalid || undefined,
    style: {
      width: '100%',
      height: h,
      boxSizing: 'border-box',
      padding: `0 ${trailingIcon ? 38 : 12}px 0 ${leadingIcon ? 36 : 12}px`,
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      color: 'var(--foreground)',
      background: disabled ? 'var(--muted)' : 'var(--background)',
      border: `1px solid ${invalid ? 'var(--destructive)' : 'var(--input)'}`,
      borderRadius: 'var(--radius-md)',
      outline: 'none',
      transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
      cursor: disabled ? 'not-allowed' : 'text',
      ...style
    },
    onFocus: e => {
      if (!invalid) {
        e.target.style.borderColor = 'var(--ring)';
        e.target.style.boxShadow = 'var(--shadow-focus)';
      }
      rest.onFocus?.(e);
    },
    onBlur: e => {
      e.target.style.borderColor = invalid ? 'var(--destructive)' : 'var(--input)';
      e.target.style.boxShadow = 'none';
      rest.onBlur?.(e);
    }
  }, rest)), trailingIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 12,
      display: 'flex',
      color: 'var(--muted-foreground)'
    }
  }, trailingIcon)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: invalid ? 'var(--destructive)' : 'var(--muted-foreground)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mystery Voice — Select
 * Native select styled to match Input, with custom chevron.
 */
function Select({
  label = null,
  hint = null,
  error = null,
  options = [],
  size = 'md',
  disabled = false,
  placeholder = null,
  id,
  style = {},
  containerStyle = {},
  ...rest
}) {
  const heights = {
    sm: 32,
    md: 38,
    lg: 44
  };
  const h = heights[size] || 38;
  const invalid = Boolean(error);
  const selectId = id || (label ? `mv-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...containerStyle
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selectId,
    style: {
      font: 'var(--text-label)',
      color: 'var(--foreground)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selectId,
    disabled: disabled,
    "aria-invalid": invalid || undefined,
    style: {
      width: '100%',
      height: h,
      boxSizing: 'border-box',
      padding: '0 34px 0 12px',
      appearance: 'none',
      WebkitAppearance: 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      color: 'var(--foreground)',
      background: disabled ? 'var(--muted)' : 'var(--background)',
      border: `1px solid ${invalid ? 'var(--destructive)' : 'var(--input)'}`,
      borderRadius: 'var(--radius-md)',
      outline: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
      ...style
    },
    onFocus: e => {
      if (!invalid) {
        e.target.style.borderColor = 'var(--ring)';
        e.target.style.boxShadow = 'var(--shadow-focus)';
      }
      rest.onFocus?.(e);
    },
    onBlur: e => {
      e.target.style.borderColor = invalid ? 'var(--destructive)' : 'var(--input)';
      e.target.style.boxShadow = 'none';
      rest.onBlur?.(e);
    }
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder), options.map(o => {
    const value = typeof o === 'string' ? o : o.value;
    const label = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: value,
      value: value
    }, label);
  })), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      right: 12,
      pointerEvents: 'none',
      color: 'var(--muted-foreground)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  })))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: invalid ? 'var(--destructive)' : 'var(--muted-foreground)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mystery Voice — Switch
 * On/off toggle. Controlled or uncontrolled.
 */
function Switch({
  checked,
  defaultChecked,
  onChange,
  label = null,
  disabled = false,
  size = 'md',
  id,
  style = {},
  ...rest
}) {
  const [internal, setInternal] = React.useState(Boolean(defaultChecked));
  const isControlled = checked !== undefined;
  const isOn = isControlled ? checked : internal;
  const dims = size === 'sm' ? {
    w: 34,
    h: 20,
    k: 14
  } : {
    w: 42,
    h: 24,
    k: 18
  };
  const swId = id || (label ? `mv-sw-${String(label).replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const toggle = e => {
    if (disabled) return;
    if (!isControlled) setInternal(!isOn);
    onChange?.(!isOn, e);
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: swId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.55 : 1,
      font: 'var(--text-body)',
      color: 'var(--foreground)',
      userSelect: 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", _extends({
    role: "switch",
    "aria-checked": isOn,
    id: swId,
    tabIndex: disabled ? -1 : 0,
    onClick: toggle,
    onKeyDown: e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle(e);
      }
    },
    style: {
      position: 'relative',
      width: dims.w,
      height: dims.h,
      flex: 'none',
      borderRadius: 'var(--radius-full)',
      background: isOn ? 'var(--primary)' : 'var(--gray-300)',
      transition: 'background var(--dur-base) var(--ease-standard)',
      outline: 'none'
    },
    onFocus: e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-focus)';
    },
    onBlur: e => {
      e.currentTarget.style.boxShadow = 'none';
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: (dims.h - dims.k) / 2,
      left: isOn ? dims.w - dims.k - (dims.h - dims.k) / 2 : (dims.h - dims.k) / 2,
      width: dims.k,
      height: dims.k,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-sm)',
      transition: 'left var(--dur-base) var(--ease-standard)'
    }
  })), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/icons/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mystery Voice — Icon
 * Thin wrapper over the Lucide icon set (the same family shadcn/ui uses).
 * Requires the Lucide UMD script to be loaded on the page (CDN):
 *   <script src="https://unpkg.com/lucide@latest"></script>
 * It reads window.lucide.icons and renders an inline <svg>, so it survives
 * React re-renders (unlike the data-lucide + createIcons() approach).
 *
 * name: PascalCase or kebab-case Lucide name, e.g. "Phone" / "phone".
 */
function Icon({
  name,
  size = 18,
  strokeWidth = 2,
  color = 'currentColor',
  style = {},
  ...rest
}) {
  const pascal = toPascal(name);
  const lucide = typeof window !== 'undefined' ? window.lucide : null;
  const node = lucide && lucide.icons ? lucide.icons[pascal] || lucide.icons[name] : null;
  const baseStyle = {
    display: 'inline-block',
    width: size,
    height: size,
    flex: 'none',
    verticalAlign: 'middle',
    ...style
  };
  if (!node) {
    // Fallback: neutral placeholder box (keeps layout stable if Lucide missing)
    return /*#__PURE__*/React.createElement("svg", _extends({
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      style: baseStyle,
      "aria-hidden": "true"
    }, rest), /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "3",
      width: "18",
      height: "18",
      rx: "4",
      fill: "none",
      stroke: color,
      strokeWidth: "1.5",
      opacity: "0.35"
    }));
  }
  const children = Array.isArray(node) ? node : node.children || [];
  return /*#__PURE__*/React.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: baseStyle,
    "aria-hidden": "true"
  }, rest), children.map((child, i) => {
    const [tag, attrs] = child;
    return React.createElement(tag, {
      key: i,
      ...attrs
    });
  }));
}
function toPascal(name) {
  if (!name) return '';
  return String(name).replace(/(^|[-_ ])(\w)/g, (_, __, c) => c.toUpperCase());
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/Icon.jsx", error: String((e && e.message) || e) }); }

// components/metrics/KpiCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mystery Voice — KpiCard
 * Headline metric with label, optional delta (trend), and icon.
 */
function KpiCard({
  label,
  value,
  unit = null,
  delta = null,
  deltaDirection = 'auto',
  icon = null,
  hint = null,
  style = {},
  ...rest
}) {
  let dir = deltaDirection;
  if (dir === 'auto' && typeof delta === 'number') dir = delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
  // AA-safe tones for small delta text (see --score-*-text)
  const deltaColor = dir === 'up' ? 'var(--score-high-text)' : dir === 'down' ? 'var(--score-low-text)' : 'var(--muted-foreground)';
  const arrow = dir === 'up' ? 'M7 17 17 7M17 7H9M17 7v8' : dir === 'down' ? 'M7 7l10 10M17 17H9M17 17V9' : 'M5 12h14';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      color: 'var(--muted-foreground)'
    }
  }, label), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 'var(--radius-md)',
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--accent)',
      color: 'var(--accent-foreground)'
    }
  }, icon)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-bold)',
      fontSize: 30,
      color: 'var(--foreground)',
      lineHeight: 1,
      letterSpacing: 'var(--ls-tight)'
    }
  }, value), unit && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      color: 'var(--muted-foreground)'
    }
  }, unit)), (delta !== null || hint) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, delta !== null && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 3,
      color: deltaColor,
      font: 'var(--text-caption)',
      fontWeight: 'var(--fw-medium)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: arrow
  })), typeof delta === 'number' ? `${delta > 0 ? '+' : ''}${delta}` : delta), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)'
    }
  }, hint)));
}
Object.assign(__ds_scope, { KpiCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/metrics/KpiCard.jsx", error: String((e && e.message) || e) }); }

// components/metrics/ScoreCircle.jsx
try { (() => {
/**
 * Mystery Voice — ScoreCircle
 * Radial score gauge (0–100). Color auto-bands: high / mid / low, or override.
 * The signature audit visual on the Call Detail screen.
 */
function ScoreCircle({
  value = 0,
  max = 100,
  size = 132,
  thickness = 10,
  label = null,
  showValue = true,
  color = null,
  style = {}
}) {
  const pct = Math.max(0, Math.min(1, value / max));
  const band = value >= 80 ? 'var(--score-high)' : value >= 50 ? 'var(--score-mid)' : 'var(--score-low)';
  const stroke = color || band;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: size,
      height: size
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    style: {
      transform: 'rotate(-90deg)'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: "var(--muted)",
    strokeWidth: thickness
  }), /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: stroke,
    strokeWidth: thickness,
    strokeLinecap: "round",
    strokeDasharray: c,
    strokeDashoffset: offset,
    style: {
      transition: 'stroke-dashoffset var(--dur-slow) var(--ease-out)'
    }
  })), showValue && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 'var(--fw-semibold)',
      fontSize: size * 0.28,
      color: 'var(--foreground)',
      lineHeight: 1
    }
  }, Math.round(value)), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)',
      marginTop: 2
    }
  }, "/ ", max))), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      color: 'var(--muted-foreground)'
    }
  }, label));
}
Object.assign(__ds_scope, { ScoreCircle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/metrics/ScoreCircle.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
/**
 * Mystery Voice — Tabs
 * items: [{ value, label, icon?, badge? }]
 * Controlled (value + onChange) or uncontrolled (defaultValue).
 */
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = 'underline',
  style = {}
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value);
  const active = value !== undefined ? value : internal;
  const select = v => {
    if (value === undefined) setInternal(v);
    onChange?.(v);
  };
  const isPill = variant === 'pill';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      gap: isPill ? 4 : 2,
      background: isPill ? 'var(--muted)' : 'transparent',
      padding: isPill ? 4 : 0,
      borderRadius: isPill ? 'var(--radius-md)' : 0,
      borderBottom: isPill ? 'none' : '1px solid var(--border)',
      ...style
    }
  }, items.map(it => {
    const on = it.value === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      onClick: () => select(it.value),
      role: "tab",
      "aria-selected": on,
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        padding: isPill ? '7px 14px' : '9px 12px',
        border: 'none',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        fontFamily: 'var(--font-sans)',
        fontSize: 14,
        fontWeight: 'var(--fw-medium)',
        color: on ? isPill ? 'var(--foreground)' : 'var(--primary)' : 'var(--muted-foreground)',
        background: isPill ? on ? 'var(--surface-card)' : 'transparent' : 'transparent',
        borderRadius: isPill ? 'var(--radius-sm)' : 0,
        boxShadow: isPill && on ? 'var(--shadow-xs)' : 'none',
        borderBottom: isPill ? 'none' : `2px solid ${on ? 'var(--primary)' : 'transparent'}`,
        marginBottom: isPill ? 0 : -1,
        transition: 'color var(--dur-fast), background var(--dur-fast)'
      }
    }, it.icon, it.label, it.badge != null && /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        fontWeight: 600,
        padding: '1px 6px',
        borderRadius: 'var(--radius-full)',
        background: on ? 'var(--accent)' : 'var(--muted)',
        color: on ? 'var(--accent-foreground)' : 'var(--muted-foreground)'
      }
    }, it.badge));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/AppShell.jsx
try { (() => {
// Mystery Voice — AppShell (sidebar + topbar)

function Sidebar({
  active,
  onNavigate
}) {
  const {
    Icon
  } = window.MysteryVoiceDesignSystem_7ed985;
  const nav = [{
    key: 'overview',
    label: 'Genel Bakış',
    icon: 'layout-dashboard'
  }, {
    key: 'targets',
    label: 'Numaralar & Hedefler',
    icon: 'users'
  }, {
    key: 'scenarios',
    label: 'Senaryolar',
    icon: 'list-checks'
  }, {
    key: 'schedule',
    label: 'Zamanlama',
    icon: 'calendar-clock'
  }];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 'var(--sidebar-width)',
      flex: 'none',
      background: 'var(--surface-sidebar)',
      display: 'flex',
      flexDirection: 'column',
      padding: '18px 14px',
      gap: 6,
      borderRight: '1px solid rgba(255,255,255,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '4px 8px 18px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 8,
      background: 'var(--primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "19",
    height: "19",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-label": "Mystery Voice"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 8v8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6.5 4v16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 7v10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12.5 12.5l3 3 6.5-8"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 17,
      color: '#fff',
      letterSpacing: '-0.01em'
    }
  }, "Mystery", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--blue-500)'
    }
  }, "Voice"))), nav.map(n => {
    const on = n.key === active;
    return /*#__PURE__*/React.createElement("button", {
      key: n.key,
      onClick: () => onNavigate && onNavigate(n.key),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        padding: '10px 12px',
        border: 'none',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        textAlign: 'left',
        width: '100%',
        fontFamily: 'var(--font-sans)',
        fontSize: 14,
        fontWeight: on ? 600 : 500,
        background: on ? 'var(--sidebar-active)' : 'transparent',
        color: on ? '#fff' : 'var(--sidebar-foreground)',
        transition: 'background var(--dur-fast), color var(--dur-fast)'
      },
      onMouseEnter: e => {
        if (!on) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
      },
      onMouseLeave: e => {
        if (!on) e.currentTarget.style.background = 'transparent';
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: n.icon,
      size: 18
    }), n.label);
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px',
      borderRadius: 'var(--radius-lg)',
      background: 'rgba(255,255,255,0.05)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--sidebar-foreground)',
      marginBottom: 4
    }
  }, "Kalan kredi"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 18,
      fontWeight: 600,
      color: '#fff'
    }
  }, "3.240 ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--sidebar-foreground)'
    }
  }, "arama")))));
}
function Topbar({
  title,
  lang,
  onLang,
  dark,
  onDark,
  right
}) {
  const {
    Icon,
    Button
  } = window.MysteryVoiceDesignSystem_7ed985;
  const [lg, setLg] = React.useState(lang || 'TR');
  const [dk, setDk] = React.useState(!!dark);
  const curLang = lang !== undefined ? lang : lg;
  const curDark = dark !== undefined ? dark : dk;
  const handleLang = l => {
    setLg(l);
    onLang && onLang(l);
  };
  const handleDark = () => {
    const v = !curDark;
    setDk(v);
    document.documentElement.classList.toggle('dark', v);
    onDark && onDark();
  };
  return /*#__PURE__*/React.createElement("header", {
    style: {
      height: 'var(--topbar-height)',
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      background: 'var(--surface-card)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--text-h2)',
      color: 'var(--foreground)',
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, right, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      background: 'var(--muted)',
      padding: 3,
      borderRadius: 'var(--radius-md)'
    }
  }, ['TR', 'EN'].map(l => /*#__PURE__*/React.createElement("button", {
    key: l,
    onClick: () => handleLang(l),
    style: {
      padding: '5px 10px',
      border: 'none',
      borderRadius: 'var(--radius-sm)',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      fontWeight: 600,
      background: curLang === l ? 'var(--surface-card)' : 'transparent',
      color: curLang === l ? 'var(--foreground)' : 'var(--muted-foreground)',
      boxShadow: curLang === l ? 'var(--shadow-xs)' : 'none'
    }
  }, l))), /*#__PURE__*/React.createElement("button", {
    onClick: handleDark,
    "aria-label": "Tema",
    style: {
      width: 36,
      height: 36,
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border)',
      background: 'var(--surface-card)',
      color: 'var(--foreground)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: curDark ? 'sun' : 'moon',
    size: 17
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: '50%',
      background: 'var(--navy-700)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 13,
      fontWeight: 600
    }
  }, "QA")));
}
window.Sidebar = Sidebar;
window.Topbar = Topbar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/CallDetailScreen.jsx
try { (() => {
// Mystery Voice — Call Detail screen (score + waveform + transcript + audit panel)

function CriteriaRow({
  c
}) {
  const color = window.scoreText(c.score);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      padding: '12px 0',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      color: 'var(--foreground)'
    }
  }, c.name), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)'
    }
  }, "a\u011F\u0131rl\u0131k %", c.weight), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 16,
      fontWeight: 600,
      color
    }
  }, c.score))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      borderRadius: 'var(--radius-full)',
      background: 'var(--muted)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${c.score}%`,
      height: '100%',
      background: window.scoreFill(c.score)
    }
  })));
}
function CallDetailScreen({
  onBack,
  state = 'ready'
}) {
  const {
    Card,
    Icon,
    Badge,
    Button,
    ScoreCircle,
    WaveformPlayer,
    Transcript,
    Tabs,
    StateView
  } = window.MysteryVoiceDesignSystem_7ed985;
  const d = window.MV_DATA;
  const [active, setActive] = React.useState(5);
  const backBar = /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: onBack,
    leadingIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-left",
      size: 16
    })
  }, "Geri"));
  if (state === 'loading') {
    return /*#__PURE__*/React.createElement("div", null, backBar, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(StateView, {
      tone: "processing",
      title: "Audit i\u015Fleniyor",
      description: "Ses kayd\u0131 transkribe ediliyor ve kriterlere g\xF6re puanlan\u0131yor\u2026"
    })));
  }
  if (state === 'empty') {
    return /*#__PURE__*/React.createElement("div", null, backBar, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(StateView, {
      tone: "empty",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "file-audio",
        size: 26
      }),
      title: "Arama bulunamad\u0131",
      description: "Bu kay\u0131t silinmi\u015F veya hen\xFCz i\u015Flenmemi\u015F olabilir."
    })));
  }
  if (state === 'error') {
    return /*#__PURE__*/React.createElement("div", null, backBar, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(StateView, {
      tone: "error",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "triangle-alert",
        size: 26
      }),
      title: "Kay\u0131t y\xFCklenemedi",
      description: "Ses dosyas\u0131na veya transkripte ula\u015F\u0131lamad\u0131.",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "outline",
        leadingIcon: /*#__PURE__*/React.createElement(Icon, {
          name: "refresh-cw",
          size: 15
        })
      }, "Yeniden dene")
    })));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: onBack,
    leadingIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-left",
      size: 16
    })
  }, "Geri"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)',
      fontFamily: 'var(--font-mono)'
    }
  }, "#CALL-20481 \xB7 06 Tem 2026, 14:22"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm",
    leadingIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "flag",
      size: 14
    })
  }, "\u0130\u015Faretle"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm",
    leadingIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "download",
      size: 14
    })
  }, "D\u0131\u015Fa aktar"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr',
      gap: 16,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(WaveformPlayer, {
    duration: 132,
    markers: [{
      at: 45,
      label: 'Kaçırılan bilgi',
      color: 'var(--warning)'
    }, {
      at: 88,
      label: 'İyi kapanış',
      color: 'var(--success)'
    }],
    onSeek: () => {}
  }), /*#__PURE__*/React.createElement(Card, {
    title: "Transkript",
    description: "Renkler puanlanan anlar\u0131 g\xF6sterir",
    action: /*#__PURE__*/React.createElement(Tabs, {
      variant: "pill",
      defaultValue: "all",
      items: [{
        value: 'all',
        label: 'Tümü'
      }, {
        value: 'flags',
        label: 'İşaretler'
      }]
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: 320,
      overflow: 'auto',
      margin: '0 -8px'
    }
  }, /*#__PURE__*/React.createElement(Transcript, {
    lines: d.transcript,
    activeIndex: active,
    onLineClick: i => setActive(i)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(ScoreCircle, {
    value: 71,
    size: 148,
    label: null
  }), /*#__PURE__*/React.createElement(Badge, {
    tone: "warning",
    dot: true
  }, "\u0130nceleme gerekiyor"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      width: '100%',
      justifyContent: 'center',
      paddingTop: 8,
      borderTop: '1px solid var(--border)',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)'
    }
  }, "Senaryo"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-label)',
      color: 'var(--foreground)'
    }
  }, "\u0130tiraz kar\u015F\u0131lama")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)'
    }
  }, "Temsilci"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-label)',
      color: 'var(--foreground)'
    }
  }, "Deniz Aksoy"))))), /*#__PURE__*/React.createElement(Card, {
    title: "Kriter puanlar\u0131",
    description: "A\u011F\u0131rl\u0131kl\u0131 katk\u0131"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -4
    }
  }, d.criteria.map(c => /*#__PURE__*/React.createElement(CriteriaRow, {
    key: c.name,
    c: c
  })))), /*#__PURE__*/React.createElement(Card, {
    title: "Denet\xE7i notu"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      padding: '12px',
      background: 'var(--hl-flag)',
      borderRadius: 'var(--radius-md)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "flag",
    size: 16,
    color: "var(--warning)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--foreground)',
      lineHeight: 1.5
    }
  }, "00:45 \u2014 Rakip fiyat itiraz\u0131na yan\u0131t verilemedi. \u0130tiraz kar\u015F\u0131lama e\u011Fitimi \xF6nerilir."))))));
}
window.CallDetailScreen = CallDetailScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/CallDetailScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/OverviewScreen.jsx
try { (() => {
// Mystery Voice — Overview screen

function ScoreTrend({
  data
}) {
  const w = 560,
    h = 180,
    pad = 8;
  const min = 40,
    max = 100;
  const pts = data.map((v, i) => {
    const x = pad + i / (data.length - 1) * (w - pad * 2);
    const y = pad + (1 - (v - min) / (max - min)) * (h - pad * 2);
    return [x, y];
  });
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)} ${h - pad} L${pts[0][0].toFixed(1)} ${h - pad} Z`;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${w} ${h}`,
    width: "100%",
    height: "180",
    preserveAspectRatio: "none",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "mvGrad",
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: "var(--primary)",
    stopOpacity: "0.22"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: "var(--primary)",
    stopOpacity: "0"
  }))), [0.25, 0.5, 0.75].map(g => /*#__PURE__*/React.createElement("line", {
    key: g,
    x1: "0",
    x2: w,
    y1: pad + g * (h - pad * 2),
    y2: pad + g * (h - pad * 2),
    stroke: "var(--border)",
    strokeWidth: "1",
    strokeDasharray: "3 4"
  })), /*#__PURE__*/React.createElement("path", {
    d: area,
    fill: "url(#mvGrad)"
  }), /*#__PURE__*/React.createElement("path", {
    d: line,
    fill: "none",
    stroke: "var(--primary)",
    strokeWidth: "2.5",
    strokeLinejoin: "round",
    strokeLinecap: "round"
  }), pts.filter((_, i) => i === pts.length - 1).map((p, i) => /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: p[0],
    cy: p[1],
    r: "4.5",
    fill: "var(--primary)",
    stroke: "var(--surface-card)",
    strokeWidth: "2.5"
  })));
}
function OverviewScreen({
  onOpenCall,
  state = 'ready'
}) {
  const {
    KpiCard,
    Card,
    Icon,
    Badge,
    Tabs,
    Button,
    StateView,
    Skeleton,
    SkeletonCard
  } = window.MysteryVoiceDesignSystem_7ed985;
  const d = window.MV_DATA;
  if (state === 'loading') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 20
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 16
      }
    }, Array.from({
      length: 4
    }).map((_, i) => /*#__PURE__*/React.createElement(SkeletonCard, {
      key: i,
      lines: 2
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1.6fr 1fr',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--surface-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)',
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Skeleton, {
      variant: "line",
      width: "30%"
    }), /*#__PURE__*/React.createElement(Skeleton, {
      variant: "block",
      height: 180
    })), /*#__PURE__*/React.createElement(SkeletonCard, {
      lines: 5
    })));
  }
  if (state === 'empty') {
    return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(StateView, {
      tone: "empty",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "phone-off",
        size: 26
      }),
      title: "Hen\xFCz arama yok",
      description: "Bir senaryo \xE7al\u0131\u015Ft\u0131rd\u0131\u011F\u0131n\u0131zda skorlar ve trendler burada g\xF6r\xFCnecek.",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        leadingIcon: /*#__PURE__*/React.createElement(Icon, {
          name: "calendar-clock",
          size: 15
        })
      }, "Arama zamanla")
    }));
  }
  if (state === 'error') {
    return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(StateView, {
      tone: "error",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "triangle-alert",
        size: 26
      }),
      title: "Veriler y\xFCklenemedi",
      description: "G\xF6sterge paneli verilerine ula\u015F\u0131lamad\u0131. L\xFCtfen tekrar deneyin.",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "outline",
        leadingIcon: /*#__PURE__*/React.createElement(Icon, {
          name: "refresh-cw",
          size: 15
        })
      }, "Yeniden dene")
    }));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    variant: "pill",
    defaultValue: "30d",
    items: [{
      value: '7d',
      label: '7 gün'
    }, {
      value: '30d',
      label: '30 gün'
    }, {
      value: '90d',
      label: '90 gün'
    }]
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm",
    leadingIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "download",
      size: 15
    })
  }, "Rapor indir")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16
    }
  }, d.kpis.map(k => /*#__PURE__*/React.createElement(KpiCard, {
    key: k.key,
    label: k.label,
    value: k.value,
    unit: k.unit,
    delta: k.delta,
    deltaDirection: k.dir || 'auto',
    hint: k.hint,
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: k.icon,
      size: 16
    })
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Skor trendi",
    description: "Son 14 \xF6l\xE7\xFCm \xB7 genel ortalama",
    action: /*#__PURE__*/React.createElement(Badge, {
      tone: "success",
      dot: true
    }, "+4 puan")
  }, /*#__PURE__*/React.createElement(ScoreTrend, {
    data: d.trend
  })), /*#__PURE__*/React.createElement(Card, {
    title: "Senaryo k\u0131r\u0131l\u0131m\u0131",
    description: "Kritere g\xF6re ortalama skor"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      marginTop: 4
    }
  }, d.scenarioBars.map(s => {
    return /*#__PURE__*/React.createElement("div", {
      key: s.name,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 5
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        font: 'var(--text-caption)',
        color: 'var(--foreground)'
      }
    }, /*#__PURE__*/React.createElement("span", null, s.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        color: 'var(--muted-foreground)'
      }
    }, s.score)), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 7,
        borderRadius: 'var(--radius-full)',
        background: 'var(--muted)',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${s.score}%`,
        height: '100%',
        background: window.scoreFill(s.score),
        borderRadius: 'var(--radius-full)'
      }
    })));
  })))), /*#__PURE__*/React.createElement(Card, {
    title: "Son aramalar",
    description: "En son puanlanan gizli m\xFC\u015Fteri aramalar\u0131",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      trailingIcon: /*#__PURE__*/React.createElement(Icon, {
        name: "chevron-right",
        size: 15
      })
    }, "T\xFCm\xFC")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, d.targets.slice(0, 4).map((t, i) => {
    const tone = t.status === 'pass' ? 'success' : t.status === 'review' ? 'warning' : 'danger';
    const label = t.status === 'pass' ? 'Geçti' : t.status === 'review' ? 'İnceleme' : 'Başarısız';
    const color = window.scoreText(t.score);
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      onClick: onOpenCall,
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 160px 90px 80px 24px',
        alignItems: 'center',
        gap: 12,
        padding: '12px 8px',
        borderTop: i ? '1px solid var(--border)' : 'none',
        cursor: 'pointer',
        borderRadius: 6
      },
      onMouseEnter: e => e.currentTarget.style.background = 'var(--muted)',
      onMouseLeave: e => e.currentTarget.style.background = 'transparent'
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 32,
        height: 32,
        borderRadius: '50%',
        background: 'var(--accent)',
        color: 'var(--accent-foreground)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 12,
        fontWeight: 600,
        flex: 'none'
      }
    }, t.name.split(' ').map(n => n[0]).join('')), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--text-label)',
        color: 'var(--foreground)'
      }
    }, t.name), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--text-caption)',
        color: 'var(--muted-foreground)'
      }
    }, t.team))), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 13,
        color: 'var(--muted-foreground)'
      }
    }, t.phone), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 16,
        fontWeight: 600,
        color
      }
    }, t.score), /*#__PURE__*/React.createElement(Badge, {
      tone: tone,
      dot: true
    }, label), /*#__PURE__*/React.createElement(Icon, {
      name: "chevron-right",
      size: 16,
      color: "var(--muted-foreground)"
    }));
  }))));
}
window.OverviewScreen = OverviewScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/OverviewScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/ScenariosScreen.jsx
try { (() => {
// Mystery Voice — Scenarios screen

function ScenariosScreen({
  state = 'ready'
}) {
  const {
    Card,
    Icon,
    Badge,
    Button,
    Switch,
    StateView,
    SkeletonCard
  } = window.MysteryVoiceDesignSystem_7ed985;
  const d = window.MV_DATA;
  if (state === 'loading') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 16
      }
    }, Array.from({
      length: 4
    }).map((_, i) => /*#__PURE__*/React.createElement(SkeletonCard, {
      key: i,
      lines: 3
    })));
  }
  if (state === 'empty') {
    return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(StateView, {
      tone: "empty",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "list-checks",
        size: 26
      }),
      title: "Senaryo yok",
      description: "Gizli m\xFC\u015Fteri aramalar\u0131n\u0131 puanlamak i\xE7in ilk senaryonuzu olu\u015Fturun.",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        leadingIcon: /*#__PURE__*/React.createElement(Icon, {
          name: "plus",
          size: 15
        })
      }, "Senaryo olu\u015Ftur")
    }));
  }
  if (state === 'error') {
    return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(StateView, {
      tone: "error",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "triangle-alert",
        size: 26
      }),
      title: "Senaryolar y\xFCklenemedi",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "outline",
        leadingIcon: /*#__PURE__*/React.createElement(Icon, {
          name: "refresh-cw",
          size: 15
        })
      }, "Yeniden dene")
    }));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--muted-foreground)'
    }
  }, d.scenarios.length, " senaryo \xB7 gizli m\xFC\u015Fteri aramas\u0131 i\xE7in puanlama \u015Fablonlar\u0131"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    leadingIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 15
    })
  }, "Senaryo olu\u015Ftur")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 16
    }
  }, d.scenarios.map(s => {
    const color = s.avg >= 80 ? 'var(--score-high)' : s.avg >= 50 ? 'var(--score-mid)' : 'var(--score-low)';
    return /*#__PURE__*/React.createElement("div", {
      key: s.id,
      style: {
        background: 'var(--surface-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)',
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 40,
        height: 40,
        borderRadius: 'var(--radius-md)',
        background: 'var(--accent)',
        color: 'var(--accent-foreground)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 'none'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "list-checks",
      size: 20
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--text-h3)',
        color: 'var(--foreground)'
      }
    }, s.name), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--text-caption)',
        color: 'var(--muted-foreground)',
        fontFamily: 'var(--font-mono)'
      }
    }, s.id, " \xB7 ", s.criteria, " kriter"))), /*#__PURE__*/React.createElement(Badge, {
      tone: s.active ? 'success' : 'neutral',
      dot: true
    }, s.active ? 'Aktif' : 'Pasif')), /*#__PURE__*/React.createElement("p", {
      style: {
        font: 'var(--text-body)',
        color: 'var(--muted-foreground)',
        margin: 0,
        lineHeight: 1.5
      }
    }, s.desc), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 20
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--text-caption)',
        color: 'var(--muted-foreground)'
      }
    }, "Hedef"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 18,
        fontWeight: 600,
        color: 'var(--foreground)'
      }
    }, s.targets)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--text-caption)',
        color: 'var(--muted-foreground)'
      }
    }, "Ort. skor"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 18,
        fontWeight: 600,
        color
      }
    }, s.avg))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 14,
        borderTop: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement(Switch, {
      label: "Aktif",
      defaultChecked: s.active,
      size: "sm"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      size: "sm"
    }, "D\xFCzenle"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "sm",
      leadingIcon: /*#__PURE__*/React.createElement(Icon, {
        name: "play",
        size: 13
      })
    }, "\xC7al\u0131\u015Ft\u0131r"))));
  })));
}
window.ScenariosScreen = ScenariosScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/ScenariosScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/ScheduleScreen.jsx
try { (() => {
// Mystery Voice — Schedule screen

function ScheduleScreen({
  state = 'ready'
}) {
  const {
    Card,
    Icon,
    Badge,
    Button,
    StateView,
    Skeleton
  } = window.MysteryVoiceDesignSystem_7ed985;
  const d = window.MV_DATA;
  if (state === 'loading') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: 12
      }
    }, Array.from({
      length: 5
    }).map((_, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Skeleton, {
      variant: "line",
      width: "60%"
    }), /*#__PURE__*/React.createElement(Skeleton, {
      variant: "block",
      height: 70
    }), /*#__PURE__*/React.createElement(Skeleton, {
      variant: "block",
      height: 70
    }))));
  }
  if (state === 'empty') {
    return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(StateView, {
      tone: "empty",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "calendar-clock",
        size: 26
      }),
      title: "Zamanlanm\u0131\u015F arama yok",
      description: "Bu hafta i\xE7in planlanm\u0131\u015F gizli m\xFC\u015Fteri aramas\u0131 bulunmuyor.",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        leadingIcon: /*#__PURE__*/React.createElement(Icon, {
          name: "plus",
          size: 15
        })
      }, "Arama zamanla")
    }));
  }
  if (state === 'error') {
    return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(StateView, {
      tone: "error",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "triangle-alert",
        size: 26
      }),
      title: "Takvim y\xFCklenemedi",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "outline",
        leadingIcon: /*#__PURE__*/React.createElement(Icon, {
          name: "refresh-cw",
          size: 15
        })
      }, "Yeniden dene")
    }));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "icon",
    "aria-label": "\xD6nceki"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-left",
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-h3)',
      color: 'var(--foreground)'
    }
  }, "07 \u2013 11 Temmuz 2026"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "icon",
    "aria-label": "Sonraki"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 16
  }))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    leadingIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 15
    })
  }, "Arama zamanla")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: 12
    }
  }, d.schedule.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.date,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 1,
      paddingBottom: 8,
      borderBottom: '2px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      fontWeight: 600
    }
  }, col.day), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      color: 'var(--foreground)'
    }
  }, col.date)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      minHeight: 120
    }
  }, col.items.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1.5px dashed var(--border)',
      borderRadius: 'var(--radius-md)',
      padding: '16px 10px',
      textAlign: 'center',
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)'
    }
  }, "Bo\u015F"), col.items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border)',
      borderLeft: '3px solid var(--primary)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-xs)',
      padding: '10px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--primary)'
    }
  }, it.t), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      color: 'var(--foreground)',
      lineHeight: 1.3
    }
  }, it.s), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      font: 'var(--text-caption)',
      color: 'var(--muted-foreground)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "users",
    size: 12
  }), " ", it.n, " hedef"))))))));
}
window.ScheduleScreen = ScheduleScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/ScheduleScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/TargetsScreen.jsx
try { (() => {
// Mystery Voice — Numbers & Targets table screen

function TrendIcon({
  dir
}) {
  const {
    Icon
  } = window.MysteryVoiceDesignSystem_7ed985;
  const map = {
    up: ['trending-up', 'var(--success)'],
    down: ['trending-down', 'var(--destructive)'],
    flat: ['minus', 'var(--muted-foreground)']
  };
  const [n, c] = map[dir] || map.flat;
  return /*#__PURE__*/React.createElement(Icon, {
    name: n,
    size: 16,
    color: c
  });
}
function TargetsScreen({
  state = 'ready'
}) {
  const {
    Card,
    Icon,
    Badge,
    Button,
    Input,
    Checkbox,
    StateView,
    Skeleton
  } = window.MysteryVoiceDesignSystem_7ed985;
  const d = window.MV_DATA;
  const [sel, setSel] = React.useState({});
  const toggle = id => setSel(s => ({
    ...s,
    [id]: !s[id]
  }));
  const selCount = Object.values(sel).filter(Boolean).length;
  if (state === 'loading') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--surface-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)',
        padding: 18,
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }
    }, Array.from({
      length: 6
    }).map((_, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Skeleton, {
      variant: "circle",
      width: 30
    }), /*#__PURE__*/React.createElement(Skeleton, {
      variant: "line",
      width: "22%"
    }), /*#__PURE__*/React.createElement(Skeleton, {
      variant: "line",
      width: "18%"
    }), /*#__PURE__*/React.createElement(Skeleton, {
      variant: "line",
      width: "24%"
    }), /*#__PURE__*/React.createElement(Skeleton, {
      variant: "line",
      width: "10%"
    }))));
  }
  if (state === 'empty') {
    return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(StateView, {
      tone: "empty",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "users",
        size: 26
      }),
      title: "Hedef eklenmemi\u015F",
      description: "Test etmek istedi\u011Finiz sat\u0131\u015F temsilcilerinin numaralar\u0131n\u0131 ekleyin.",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        leadingIcon: /*#__PURE__*/React.createElement(Icon, {
          name: "plus",
          size: 15
        })
      }, "Hedef ekle")
    }));
  }
  if (state === 'error') {
    return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(StateView, {
      tone: "error",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "triangle-alert",
        size: 26
      }),
      title: "Liste y\xFCklenemedi",
      description: "Hedef listesine ula\u015F\u0131lamad\u0131.",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "outline",
        leadingIcon: /*#__PURE__*/React.createElement(Icon, {
          name: "refresh-cw",
          size: 15
        })
      }, "Yeniden dene")
    }));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 300
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "\u0130sim veya numara ara",
    leadingIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 16
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "md",
    leadingIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "filter",
      size: 15
    })
  }, "Filtre"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "md",
    leadingIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 15
    })
  }, "Hedef ekle"))), /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, selCount > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 18px',
      background: 'var(--accent)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      color: 'var(--accent-foreground)'
    }
  }, selCount, " hedef se\xE7ildi"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm",
    leadingIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "calendar-clock",
      size: 14
    })
  }, "Arama zamanla"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm"
  }, "Kald\u0131r"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '40px 1.4fr 1fr 1.1fr 80px 90px 110px 60px',
      alignItems: 'center',
      gap: 12,
      padding: '12px 18px',
      borderBottom: '1px solid var(--border)',
      font: 'var(--text-caption)',
      fontWeight: 600,
      color: 'var(--muted-foreground)',
      textTransform: 'uppercase',
      letterSpacing: '0.04em'
    }
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null, "Hedef"), /*#__PURE__*/React.createElement("span", null, "Ekip"), /*#__PURE__*/React.createElement("span", null, "Numara"), /*#__PURE__*/React.createElement("span", null, "Arama"), /*#__PURE__*/React.createElement("span", null, "Skor"), /*#__PURE__*/React.createElement("span", null, "Durum"), /*#__PURE__*/React.createElement("span", null, "Trend")), d.targets.map(t => {
    const tone = t.status === 'pass' ? 'success' : t.status === 'review' ? 'warning' : 'danger';
    const label = t.status === 'pass' ? 'Geçti' : t.status === 'review' ? 'İnceleme' : 'Başarısız';
    const color = window.scoreText(t.score);
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      style: {
        display: 'grid',
        gridTemplateColumns: '40px 1.4fr 1fr 1.1fr 80px 90px 110px 60px',
        alignItems: 'center',
        gap: 12,
        padding: '12px 18px',
        borderBottom: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement(Checkbox, {
      checked: !!sel[t.id],
      onChange: () => toggle(t.id)
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 30,
        height: 30,
        borderRadius: '50%',
        background: 'var(--accent)',
        color: 'var(--accent-foreground)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 11,
        fontWeight: 600,
        flex: 'none'
      }
    }, t.name.split(' ').map(n => n[0]).join('')), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--text-label)',
        color: 'var(--foreground)'
      }
    }, t.name), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--text-caption)',
        color: 'var(--muted-foreground)',
        fontFamily: 'var(--font-mono)'
      }
    }, t.id))), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--text-body)',
        color: 'var(--muted-foreground)'
      }
    }, t.team), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 13,
        color: 'var(--foreground)'
      }
    }, t.phone), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 14,
        color: 'var(--muted-foreground)'
      }
    }, t.calls), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 16,
        fontWeight: 600,
        color
      }
    }, t.score), /*#__PURE__*/React.createElement(Badge, {
      tone: tone,
      dot: true
    }, label), /*#__PURE__*/React.createElement(TrendIcon, {
      dir: t.trend
    }));
  })));
}
window.TargetsScreen = TargetsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/TargetsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/data.js
try { (() => {
// Mystery Voice — mock data for the dashboard UI kit

// Score → colors. Fills/rings use vivid bands; small text uses AA-safe dark tones.
window.scoreFill = s => s >= 80 ? 'var(--score-high)' : s >= 50 ? 'var(--score-mid)' : 'var(--score-low)';
window.scoreText = s => s >= 80 ? 'var(--score-high-text)' : s >= 50 ? 'var(--score-mid-text)' : 'var(--score-low-text)';
window.MV_DATA = {
  kpis: [{
    key: 'score',
    label: 'Ortalama skor',
    value: '82',
    unit: '/100',
    delta: 4,
    hint: 'vs. geçen ay',
    icon: 'gauge'
  }, {
    key: 'calls',
    label: 'Tamamlanan arama',
    value: '1.284',
    delta: 128,
    hint: 'bu ay',
    icon: 'phone-call'
  }, {
    key: 'fail',
    label: 'Başarısız arama',
    value: '17',
    delta: -3,
    dir: 'down',
    hint: 'bu ay',
    icon: 'phone-off'
  }, {
    key: 'dur',
    label: 'Ort. arama süresi',
    value: '3:42',
    unit: 'dk',
    hint: 'medyan',
    icon: 'clock'
  }],
  trend: [64, 66, 63, 70, 72, 69, 74, 77, 75, 79, 81, 80, 82, 84],
  scenarioBars: [{
    name: 'Karşılama',
    score: 88
  }, {
    name: 'İhtiyaç analizi',
    score: 74
  }, {
    name: 'İtiraz karşılama',
    score: 61
  }, {
    name: 'Kapanış',
    score: 69
  }, {
    name: 'Uyum / mevzuat',
    score: 91
  }],
  targets: [{
    id: 'T-2041',
    name: 'Deniz Aksoy',
    team: 'Kurumsal Satış',
    phone: '+90 532 118 44 20',
    calls: 24,
    score: 88,
    status: 'pass',
    trend: 'up'
  }, {
    id: 'T-2042',
    name: 'Mert Çelik',
    team: 'Kurumsal Satış',
    phone: '+90 533 902 71 05',
    calls: 21,
    score: 63,
    status: 'review',
    trend: 'up'
  }, {
    id: 'T-2043',
    name: 'Elif Yıldız',
    team: 'KOBİ',
    phone: '+90 505 447 19 88',
    calls: 30,
    score: 47,
    status: 'fail',
    trend: 'down'
  }, {
    id: 'T-2044',
    name: 'Baran Koç',
    team: 'KOBİ',
    phone: '+90 542 331 60 12',
    calls: 18,
    score: 76,
    status: 'pass',
    trend: 'flat'
  }, {
    id: 'T-2045',
    name: 'Selin Arı',
    team: 'Perakende',
    phone: '+90 536 220 08 47',
    calls: 27,
    score: 91,
    status: 'pass',
    trend: 'up'
  }, {
    id: 'T-2046',
    name: 'Kaan Demir',
    team: 'Perakende',
    phone: '+90 530 715 33 29',
    calls: 15,
    score: 58,
    status: 'review',
    trend: 'down'
  }],
  scenarios: [{
    id: 'S-01',
    name: 'Karşılama testi',
    desc: 'Temsilcinin açılış ve kimlik doğrulama akışını ölçer.',
    targets: 12,
    avg: 88,
    active: true,
    criteria: 6
  }, {
    id: 'S-02',
    name: 'İtiraz karşılama',
    desc: 'Fiyat ve rakip itirazlarına verilen yanıtları puanlar.',
    targets: 9,
    avg: 61,
    active: true,
    criteria: 8
  }, {
    id: 'S-03',
    name: 'Uyum & mevzuat',
    desc: 'KVKK ve zorunlu bilgilendirme kontrol listesi.',
    targets: 20,
    avg: 91,
    active: true,
    criteria: 5
  }, {
    id: 'S-04',
    name: 'Kapanış & takip',
    desc: 'Satış kapanışı ve takip randevusu alma.',
    targets: 7,
    avg: 69,
    active: false,
    criteria: 7
  }],
  transcript: [{
    role: 'shopper',
    at: 0,
    text: 'Merhaba, kurumsal paket için fiyat bilgisi almak istiyorum.'
  }, {
    role: 'agent',
    at: 5,
    speaker: 'Deniz A.',
    text: 'Merhaba, ben Deniz. Memnuniyetle yardımcı olurum, kaç kullanıcı düşünüyorsunuz?',
    sentiment: 'positive'
  }, {
    role: 'shopper',
    at: 13,
    text: 'Yaklaşık 50 kişilik bir ekip.'
  }, {
    role: 'agent',
    at: 18,
    speaker: 'Deniz A.',
    text: 'Harika, 50 kullanıcı için ölçeklenen bir planımız var. Önce ihtiyaçlarınızı netleştirelim mi?',
    sentiment: 'positive'
  }, {
    role: 'shopper',
    at: 31,
    text: 'Rakibiniz daha ucuz teklif verdi, neden sizi seçelim?'
  }, {
    role: 'agent',
    at: 45,
    speaker: 'Deniz A.',
    text: 'O konuda net bir bilgim yok, sonra dönerim.',
    sentiment: 'flag'
  }, {
    role: 'shopper',
    at: 58,
    text: 'Peki sözleşme süresi ne kadar?'
  }, {
    role: 'agent',
    at: 88,
    speaker: 'Deniz A.',
    text: 'Standart 12 ay ama esnetebiliriz, isterseniz demo planlayalım.',
    sentiment: 'positive'
  }],
  criteria: [{
    name: 'Kimlik & açılış',
    weight: 15,
    score: 95
  }, {
    name: 'İhtiyaç analizi',
    weight: 20,
    score: 78
  }, {
    name: 'İtiraz karşılama',
    weight: 25,
    score: 42
  }, {
    name: 'Ürün bilgisi',
    weight: 20,
    score: 88
  }, {
    name: 'Kapanış & takip',
    weight: 20,
    score: 81
  }],
  schedule: [{
    day: 'Pzt',
    date: '07 Tem',
    items: [{
      t: '09:00',
      s: 'Karşılama testi',
      n: 12
    }, {
      t: '14:30',
      s: 'Uyum & mevzuat',
      n: 20
    }]
  }, {
    day: 'Sal',
    date: '08 Tem',
    items: [{
      t: '10:00',
      s: 'İtiraz karşılama',
      n: 9
    }]
  }, {
    day: 'Çar',
    date: '09 Tem',
    items: []
  }, {
    day: 'Per',
    date: '10 Tem',
    items: [{
      t: '09:30',
      s: 'Karşılama testi',
      n: 12
    }, {
      t: '11:00',
      s: 'Kapanış & takip',
      n: 7
    }, {
      t: '16:00',
      s: 'Uyum & mevzuat',
      n: 20
    }]
  }, {
    day: 'Cum',
    date: '11 Tem',
    items: [{
      t: '13:00',
      s: 'İtiraz karşılama',
      n: 9
    }]
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Transcript = __ds_scope.Transcript;

__ds_ns.WaveformPlayer = __ds_scope.WaveformPlayer;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.SkeletonCard = __ds_scope.SkeletonCard;

__ds_ns.StateView = __ds_scope.StateView;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.KpiCard = __ds_scope.KpiCard;

__ds_ns.ScoreCircle = __ds_scope.ScoreCircle;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
