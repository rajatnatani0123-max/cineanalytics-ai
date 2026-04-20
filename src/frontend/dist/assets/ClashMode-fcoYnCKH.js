import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as createSlot, b as cn, u as useControllableState, R as Root2$1, d as useId, e as useComposedRefs, P as Primitive$1, f as composeEventHandlers, A as Anchor, g as Presence, h as Portal$1, i as createPopperScope, k as hideOthers, l as ReactRemoveScroll, m as createContextScope, n as createSlot$1, o as useFocusGuards, F as FocusScope, D as DismissableLayer, C as Content, p as Arrow, S as SAMPLE_ACTORS, B as Button, q as ChevronDown, t as toCrores, s as formatINR, v as formatUSD, w as motion, x as Badge, V as VerdictBadge, y as useListMovies, z as Film, E as Search, I as Input, G as AnimatePresence, H as useCompareMovies, J as useActorComparison, K as SAMPLE_MOVIES, L as Swords, M as Clapperboard, N as useClashSelection, T as Trophy, O as Star } from "./index-CJY1Q1E4.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
];
const Flame = createLucideIcon("flame", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m18 14 4 4-4 4", key: "10pe0f" }],
  ["path", { d: "m18 2 4 4-4 4", key: "pucp1d" }],
  ["path", { d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22", key: "1ailkh" }],
  ["path", { d: "M2 6h1.972a4 4 0 0 1 3.6 2.2", key: "km57vx" }],
  ["path", { d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45", key: "os18l9" }]
];
const Shuffle = createLucideIcon("shuffle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot2 = createSlot(`Primitive.${node}`);
  const Node = reactExports.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot2 : node;
    if (typeof window !== "undefined") {
      window[Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node };
}, {});
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
var POPOVER_NAME = "Popover";
var [createPopoverContext] = createContextScope(POPOVER_NAME, [
  createPopperScope
]);
var usePopperScope = createPopperScope();
var [PopoverProvider, usePopoverContext] = createPopoverContext(POPOVER_NAME);
var Popover$1 = (props) => {
  const {
    __scopePopover,
    children,
    open: openProp,
    defaultOpen,
    onOpenChange,
    modal = false
  } = props;
  const popperScope = usePopperScope(__scopePopover);
  const triggerRef = reactExports.useRef(null);
  const [hasCustomAnchor, setHasCustomAnchor] = reactExports.useState(false);
  const [open, setOpen] = useControllableState({
    prop: openProp,
    defaultProp: defaultOpen ?? false,
    onChange: onOpenChange,
    caller: POPOVER_NAME
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2$1, { ...popperScope, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    PopoverProvider,
    {
      scope: __scopePopover,
      contentId: useId(),
      triggerRef,
      open,
      onOpenChange: setOpen,
      onOpenToggle: reactExports.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
      hasCustomAnchor,
      onCustomAnchorAdd: reactExports.useCallback(() => setHasCustomAnchor(true), []),
      onCustomAnchorRemove: reactExports.useCallback(() => setHasCustomAnchor(false), []),
      modal,
      children
    }
  ) });
};
Popover$1.displayName = POPOVER_NAME;
var ANCHOR_NAME = "PopoverAnchor";
var PopoverAnchor = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopePopover, ...anchorProps } = props;
    const context = usePopoverContext(ANCHOR_NAME, __scopePopover);
    const popperScope = usePopperScope(__scopePopover);
    const { onCustomAnchorAdd, onCustomAnchorRemove } = context;
    reactExports.useEffect(() => {
      onCustomAnchorAdd();
      return () => onCustomAnchorRemove();
    }, [onCustomAnchorAdd, onCustomAnchorRemove]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Anchor, { ...popperScope, ...anchorProps, ref: forwardedRef });
  }
);
PopoverAnchor.displayName = ANCHOR_NAME;
var TRIGGER_NAME = "PopoverTrigger";
var PopoverTrigger$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopePopover, ...triggerProps } = props;
    const context = usePopoverContext(TRIGGER_NAME, __scopePopover);
    const popperScope = usePopperScope(__scopePopover);
    const composedTriggerRef = useComposedRefs(forwardedRef, context.triggerRef);
    const trigger = /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive$1.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": context.open,
        "aria-controls": context.contentId,
        "data-state": getState(context.open),
        ...triggerProps,
        ref: composedTriggerRef,
        onClick: composeEventHandlers(props.onClick, context.onOpenToggle)
      }
    );
    return context.hasCustomAnchor ? trigger : /* @__PURE__ */ jsxRuntimeExports.jsx(Anchor, { asChild: true, ...popperScope, children: trigger });
  }
);
PopoverTrigger$1.displayName = TRIGGER_NAME;
var PORTAL_NAME = "PopoverPortal";
var [PortalProvider, usePortalContext] = createPopoverContext(PORTAL_NAME, {
  forceMount: void 0
});
var PopoverPortal = (props) => {
  const { __scopePopover, forceMount, children, container } = props;
  const context = usePopoverContext(PORTAL_NAME, __scopePopover);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PortalProvider, { scope: __scopePopover, forceMount, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.open, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Portal$1, { asChild: true, container, children }) }) });
};
PopoverPortal.displayName = PORTAL_NAME;
var CONTENT_NAME = "PopoverContent";
var PopoverContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const portalContext = usePortalContext(CONTENT_NAME, props.__scopePopover);
    const { forceMount = portalContext.forceMount, ...contentProps } = props;
    const context = usePopoverContext(CONTENT_NAME, props.__scopePopover);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.open, children: context.modal ? /* @__PURE__ */ jsxRuntimeExports.jsx(PopoverContentModal, { ...contentProps, ref: forwardedRef }) : /* @__PURE__ */ jsxRuntimeExports.jsx(PopoverContentNonModal, { ...contentProps, ref: forwardedRef }) });
  }
);
PopoverContent$1.displayName = CONTENT_NAME;
var Slot = createSlot$1("PopoverContent.RemoveScroll");
var PopoverContentModal = reactExports.forwardRef(
  (props, forwardedRef) => {
    const context = usePopoverContext(CONTENT_NAME, props.__scopePopover);
    const contentRef = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, contentRef);
    const isRightClickOutsideRef = reactExports.useRef(false);
    reactExports.useEffect(() => {
      const content = contentRef.current;
      if (content) return hideOthers(content);
    }, []);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ReactRemoveScroll, { as: Slot, allowPinchZoom: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      PopoverContentImpl,
      {
        ...props,
        ref: composedRefs,
        trapFocus: context.open,
        disableOutsidePointerEvents: true,
        onCloseAutoFocus: composeEventHandlers(props.onCloseAutoFocus, (event) => {
          var _a;
          event.preventDefault();
          if (!isRightClickOutsideRef.current) (_a = context.triggerRef.current) == null ? void 0 : _a.focus();
        }),
        onPointerDownOutside: composeEventHandlers(
          props.onPointerDownOutside,
          (event) => {
            const originalEvent = event.detail.originalEvent;
            const ctrlLeftClick = originalEvent.button === 0 && originalEvent.ctrlKey === true;
            const isRightClick = originalEvent.button === 2 || ctrlLeftClick;
            isRightClickOutsideRef.current = isRightClick;
          },
          { checkForDefaultPrevented: false }
        ),
        onFocusOutside: composeEventHandlers(
          props.onFocusOutside,
          (event) => event.preventDefault(),
          { checkForDefaultPrevented: false }
        )
      }
    ) });
  }
);
var PopoverContentNonModal = reactExports.forwardRef(
  (props, forwardedRef) => {
    const context = usePopoverContext(CONTENT_NAME, props.__scopePopover);
    const hasInteractedOutsideRef = reactExports.useRef(false);
    const hasPointerDownOutsideRef = reactExports.useRef(false);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      PopoverContentImpl,
      {
        ...props,
        ref: forwardedRef,
        trapFocus: false,
        disableOutsidePointerEvents: false,
        onCloseAutoFocus: (event) => {
          var _a, _b;
          (_a = props.onCloseAutoFocus) == null ? void 0 : _a.call(props, event);
          if (!event.defaultPrevented) {
            if (!hasInteractedOutsideRef.current) (_b = context.triggerRef.current) == null ? void 0 : _b.focus();
            event.preventDefault();
          }
          hasInteractedOutsideRef.current = false;
          hasPointerDownOutsideRef.current = false;
        },
        onInteractOutside: (event) => {
          var _a, _b;
          (_a = props.onInteractOutside) == null ? void 0 : _a.call(props, event);
          if (!event.defaultPrevented) {
            hasInteractedOutsideRef.current = true;
            if (event.detail.originalEvent.type === "pointerdown") {
              hasPointerDownOutsideRef.current = true;
            }
          }
          const target = event.target;
          const targetIsTrigger = (_b = context.triggerRef.current) == null ? void 0 : _b.contains(target);
          if (targetIsTrigger) event.preventDefault();
          if (event.detail.originalEvent.type === "focusin" && hasPointerDownOutsideRef.current) {
            event.preventDefault();
          }
        }
      }
    );
  }
);
var PopoverContentImpl = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopePopover,
      trapFocus,
      onOpenAutoFocus,
      onCloseAutoFocus,
      disableOutsidePointerEvents,
      onEscapeKeyDown,
      onPointerDownOutside,
      onFocusOutside,
      onInteractOutside,
      ...contentProps
    } = props;
    const context = usePopoverContext(CONTENT_NAME, __scopePopover);
    const popperScope = usePopperScope(__scopePopover);
    useFocusGuards();
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      FocusScope,
      {
        asChild: true,
        loop: true,
        trapped: trapFocus,
        onMountAutoFocus: onOpenAutoFocus,
        onUnmountAutoFocus: onCloseAutoFocus,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          DismissableLayer,
          {
            asChild: true,
            disableOutsidePointerEvents,
            onInteractOutside,
            onEscapeKeyDown,
            onPointerDownOutside,
            onFocusOutside,
            onDismiss: () => context.onOpenChange(false),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Content,
              {
                "data-state": getState(context.open),
                role: "dialog",
                id: context.contentId,
                ...popperScope,
                ...contentProps,
                ref: forwardedRef,
                style: {
                  ...contentProps.style,
                  // re-namespace exposed content custom properties
                  ...{
                    "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
                    "--radix-popover-content-available-width": "var(--radix-popper-available-width)",
                    "--radix-popover-content-available-height": "var(--radix-popper-available-height)",
                    "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
                    "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
                  }
                }
              }
            )
          }
        )
      }
    );
  }
);
var CLOSE_NAME = "PopoverClose";
var PopoverClose = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopePopover, ...closeProps } = props;
    const context = usePopoverContext(CLOSE_NAME, __scopePopover);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive$1.button,
      {
        type: "button",
        ...closeProps,
        ref: forwardedRef,
        onClick: composeEventHandlers(props.onClick, () => context.onOpenChange(false))
      }
    );
  }
);
PopoverClose.displayName = CLOSE_NAME;
var ARROW_NAME = "PopoverArrow";
var PopoverArrow = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopePopover, ...arrowProps } = props;
    const popperScope = usePopperScope(__scopePopover);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Arrow, { ...popperScope, ...arrowProps, ref: forwardedRef });
  }
);
PopoverArrow.displayName = ARROW_NAME;
function getState(open) {
  return open ? "open" : "closed";
}
var Root2 = Popover$1;
var Trigger = PopoverTrigger$1;
var Portal = PopoverPortal;
var Content2 = PopoverContent$1;
function Popover({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "popover", ...props });
}
function PopoverTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Trigger, { "data-slot": "popover-trigger", ...props });
}
function PopoverContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Content2,
    {
      "data-slot": "popover-content",
      align,
      sideOffset,
      className: cn(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden",
        className
      ),
      ...props
    }
  ) });
}
function ActorSelector({
  value,
  onSelect,
  placeholder = "Select an actor…",
  excludeName,
  "data-ocid": dataOcid
}) {
  const [open, setOpen] = reactExports.useState(false);
  const actors = SAMPLE_ACTORS.filter((a) => a.name !== excludeName);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Popover, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "outline",
        className: "w-full justify-between text-left h-auto py-2.5 px-3 border-border/60 hover:border-primary/40 transition-smooth",
        "data-ocid": dataOcid,
        "aria-expanded": open,
        children: [
          value ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5 text-primary shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm", children: value })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: placeholder }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground shrink-0 ml-2" })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PopoverContent,
      {
        className: "w-60 p-1 bg-card border-border shadow-cinematic",
        align: "start",
        "data-ocid": dataOcid ? `${dataOcid}.popover` : void 0,
        children: actors.map((actor) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              onSelect(actor.name);
              setOpen(false);
            },
            className: `w-full flex items-start gap-3 px-3 py-2.5 rounded-md text-left hover:bg-muted/40 transition-smooth group ${actor.name === value ? "bg-primary/10" : ""}`,
            "data-ocid": dataOcid ? `${dataOcid}.item` : void 0,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0 group-hover:text-primary transition-colors" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: actor.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
                  actor.filmographyCount,
                  " films · ₹",
                  (actor.careerRevenue / 100).toFixed(0),
                  "B career"
                ] })
              ] })
            ]
          },
          actor.name
        ))
      }
    )
  ] });
}
function MetricRow({
  label,
  val1,
  val2,
  raw1,
  raw2,
  winner,
  delay = "0ms"
}) {
  const maxVal = Math.max(raw1, raw2, 1);
  const pct1 = raw1 / maxVal * 100;
  const pct2 = raw2 / maxVal * 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "py-2.5 border-b border-border/30 last:border-0 animate-clash-delta-appear",
      style: { animationDelay: delay },
      "data-ocid": "clash.metric_row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-[0.15em] text-muted-foreground text-center mb-1.5 font-medium", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_auto_1fr] gap-2 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `font-mono font-semibold text-sm ${winner === 1 ? "text-[oklch(var(--chart-1))]" : "text-muted-foreground/60"}`,
                children: [
                  winner === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-1 text-[10px]", children: "▲" }),
                  val1
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1 rounded-full bg-muted/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: `h-full rounded-full ${winner === 1 ? "bg-[oklch(var(--chart-1))]" : "bg-muted-foreground/30"}`,
                initial: { width: 0 },
                animate: { width: `${pct1}%` },
                transition: { delay: 0.3, duration: 0.6, ease: "easeOut" }
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-border flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-start gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `font-mono font-semibold text-sm ${winner === 2 ? "text-[oklch(var(--chart-1))]" : "text-muted-foreground/60"}`,
                children: [
                  val2,
                  winner === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-[10px]", children: "▲" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1 rounded-full bg-muted/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: `h-full rounded-full ${winner === 2 ? "bg-[oklch(var(--chart-1))]" : "bg-muted-foreground/30"}`,
                initial: { width: 0 },
                animate: { width: `${pct2}%` },
                transition: { delay: 0.3, duration: 0.6, ease: "easeOut" }
              }
            ) })
          ] })
        ] })
      ]
    }
  );
}
function ComparisonCard({
  film1,
  film2,
  result,
  actorComparison,
  animationDelay = "0ms"
}) {
  const net1 = toCrores(film1.india_net);
  const net2 = toCrores(film2.india_net);
  const ww1 = Number(film1.worldwide_gross ?? 0n);
  const ww2 = Number(film2.worldwide_gross ?? 0n);
  const budget1 = toCrores(film1.budget_inr);
  const budget2 = toCrores(film2.budget_inr);
  const imdb1 = film1.imdb_rating ?? 0;
  const imdb2 = film2.imdb_rating ?? 0;
  const metrics = [
    {
      label: "India Net",
      val1: formatINR(film1.india_net),
      val2: formatINR(film2.india_net),
      raw1: net1,
      raw2: net2,
      winner: net1 >= net2 ? 1 : 2
    },
    {
      label: "Worldwide",
      val1: formatUSD(film1.worldwide_gross),
      val2: formatUSD(film2.worldwide_gross),
      raw1: ww1,
      raw2: ww2,
      winner: ww1 >= ww2 ? 1 : 2
    },
    {
      label: "Budget",
      val1: formatINR(film1.budget_inr),
      val2: formatINR(film2.budget_inr),
      raw1: budget1,
      raw2: budget2,
      // Lower budget = winner (more efficient)
      winner: budget1 <= budget2 ? 1 : 2
    },
    {
      label: "ROI",
      val1: `${result.roi1.toFixed(0)}%`,
      val2: `${result.roi2.toFixed(0)}%`,
      raw1: result.roi1,
      raw2: result.roi2,
      winner: result.roi1 >= result.roi2 ? 1 : 2
    },
    {
      label: "IMDb",
      val1: imdb1 > 0 ? `${imdb1.toFixed(1)}★` : "—",
      val2: imdb2 > 0 ? `${imdb2.toFixed(1)}★` : "—",
      raw1: imdb1,
      raw2: imdb2,
      winner: imdb1 >= imdb2 ? 1 : 2
    },
    {
      label: "Audience",
      val1: film1.audience_score != null ? `${film1.audience_score}%` : "—",
      val2: film2.audience_score != null ? `${film2.audience_score}%` : "—",
      raw1: film1.audience_score ?? 0,
      raw2: film2.audience_score ?? 0,
      winner: (film1.audience_score ?? 0) >= (film2.audience_score ?? 0) ? 1 : 2
    }
  ];
  const wins1 = metrics.filter((m) => m.winner === 1).length;
  const wins2 = metrics.filter((m) => m.winner === 2).length;
  const overallWinner = wins1 >= wins2 ? 1 : 2;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "surface-elevated rounded-xl overflow-hidden",
      style: { animationDelay },
      "data-ocid": "clash.card",
      initial: { opacity: 0, scale: 0.97 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.5, ease: [0.34, 1.1, 0.64, 1] },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 divide-x divide-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `p-4 transition-all duration-300 ${overallWinner === 1 ? "bg-[oklch(var(--chart-1)/0.08)] border-b-2 border-[oklch(var(--chart-1)/0.4)]" : "bg-muted/10 border-b-2 border-border/30"}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
                actorComparison && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "self-start text-[10px] text-muted-foreground border-border/50",
                    children: actorComparison.actor1
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "font-display font-bold text-sm sm:text-base text-foreground leading-tight line-clamp-2",
                    title: film1.title,
                    children: film1.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(VerdictBadge, { verdict: film1.verdict, size: "sm" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: film1.release_year }),
                  overallWinner === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-amber-400 text-xs font-semibold animate-clash-fade-in", children: "🏆 Winner" })
                ] })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `p-4 transition-all duration-300 ${overallWinner === 2 ? "bg-[oklch(var(--chart-1)/0.08)] border-b-2 border-[oklch(var(--chart-1)/0.4)]" : "bg-muted/10 border-b-2 border-border/30"}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 items-end text-right", children: [
                actorComparison && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "self-end text-[10px] text-muted-foreground border-border/50",
                    children: actorComparison.actor2
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "font-display font-bold text-sm sm:text-base text-foreground leading-tight line-clamp-2",
                    title: film2.title,
                    children: film2.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap justify-end", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: film2.release_year }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(VerdictBadge, { verdict: film2.verdict, size: "sm" }),
                  overallWinner === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-amber-400 text-xs font-semibold animate-clash-fade-in", children: "Winner 🏆" })
                ] })
              ] })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center bg-muted/20 py-1.5 border-b border-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-display font-bold text-primary/80 tracking-widest uppercase", children: "VS" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-1", children: metrics.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          MetricRow,
          {
            label: m.label,
            val1: m.val1,
            val2: m.val2,
            raw1: m.raw1,
            raw2: m.raw2,
            winner: m.winner,
            delay: `${i * 80}ms`
          },
          m.label
        )) }),
        actorComparison && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 pt-2 bg-muted/10 border-t border-border/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wider text-muted-foreground mb-2 font-medium", children: "Actor Career" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: [
            {
              label: "Revenue",
              val1: `₹${(actorComparison.careerRevenue1 / 100).toFixed(0)}B`,
              val2: `₹${(actorComparison.careerRevenue2 / 100).toFixed(0)}B`,
              winner: actorComparison.winnerPerMetric.careerRevenue
            },
            {
              label: "Films",
              val1: String(actorComparison.filmographyCount1),
              val2: String(actorComparison.filmographyCount2),
              winner: actorComparison.winnerPerMetric.filmographyCount
            },
            {
              label: "Avg Rating",
              val1: actorComparison.avgRating1.toFixed(1),
              val2: actorComparison.avgRating2.toFixed(1),
              winner: actorComparison.winnerPerMetric.avgRating
            }
          ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mb-1", children: stat.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1.5 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `font-mono font-semibold ${stat.winner === 1 ? "text-[oklch(var(--chart-1))]" : "text-muted-foreground/60"}`,
                  children: stat.val1
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border/60", children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `font-mono font-semibold ${stat.winner === 2 ? "text-[oklch(var(--chart-1))]" : "text-muted-foreground/60"}`,
                  children: stat.val2
                }
              )
            ] })
          ] }, stat.label)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 divide-x divide-border border-t border-border/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `text-center py-2.5 text-sm font-display font-bold transition-all duration-300 ${overallWinner === 1 ? "text-[oklch(var(--chart-1))] bg-[oklch(var(--chart-1)/0.08)]" : "text-muted-foreground"}`,
              children: [
                wins1,
                " wins ",
                overallWinner === 1 && "🏆"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `text-center py-2.5 text-sm font-display font-bold transition-all duration-300 ${overallWinner === 2 ? "text-[oklch(var(--chart-1))] bg-[oklch(var(--chart-1)/0.08)]" : "text-muted-foreground"}`,
              children: [
                overallWinner === 2 && "🏆",
                " ",
                wins2,
                " wins"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function FilmSelector({
  value,
  onSelect,
  placeholder = "Select a film…",
  excludeId,
  "data-ocid": dataOcid
}) {
  const { data: movies = [] } = useListMovies();
  const [open, setOpen] = reactExports.useState(false);
  const [search, setSearch] = reactExports.useState("");
  const filtered = reactExports.useMemo(() => {
    const q = search.toLowerCase().trim();
    return movies.filter(
      (m) => {
        var _a;
        return m.movie_id !== excludeId && (q === "" || m.title.toLowerCase().includes(q) || ((_a = m.director) == null ? void 0 : _a.toLowerCase().includes(q)));
      }
    );
  }, [movies, search, excludeId]);
  const selected = value ? movies.find((m) => m.movie_id === value) : void 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Popover, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "outline",
        className: "w-full justify-between text-left h-auto py-2.5 px-3 border-border/60 hover:border-primary/40 transition-smooth",
        "data-ocid": dataOcid,
        "aria-expanded": open,
        children: [
          selected ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "w-3.5 h-3.5 text-primary shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm truncate", children: selected.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: selected.release_year })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: placeholder }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground shrink-0 ml-2" })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      PopoverContent,
      {
        className: "w-72 p-0 bg-card border-border shadow-cinematic",
        align: "start",
        "data-ocid": dataOcid ? `${dataOcid}.popover` : void 0,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 border-b border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: search,
                onChange: (e) => setSearch(e.target.value),
                placeholder: "Search films…",
                className: "pl-8 h-8 text-sm bg-background border-border/50 focus:border-primary/40",
                "data-ocid": dataOcid ? `${dataOcid}.search_input` : void 0
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-64 overflow-y-auto", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-sm text-muted-foreground py-6", children: "No films found" }) : filtered.map((movie) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                onSelect(movie.movie_id);
                setOpen(false);
                setSearch("");
              },
              className: `w-full flex items-start gap-3 px-3 py-2.5 text-left hover:bg-muted/40 transition-smooth group ${movie.movie_id === value ? "bg-primary/10" : ""}`,
              "data-ocid": dataOcid ? `${dataOcid}.item` : void 0,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0 group-hover:text-primary transition-colors" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: movie.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: movie.release_year }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(VerdictBadge, { verdict: movie.verdict, size: "sm" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-india-nett font-mono ml-auto", children: formatINR(movie.india_net) })
                  ] })
                ] })
              ]
            },
            String(movie.movie_id)
          )) })
        ]
      }
    )
  ] });
}
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "surface-elevated rounded-xl overflow-hidden animate-pulse",
      "data-ocid": "clash.skeleton_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 divide-x divide-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16 bg-muted/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4 bg-muted/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 bg-muted/40 rounded-full" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2 flex flex-col items-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16 bg-muted/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4 bg-muted/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 bg-muted/40 rounded-full" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/20 py-1.5 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-8 bg-muted/40" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-2 space-y-1", children: ["india", "worldwide", "budget", "roi", "imdb", "opening"].map((key) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16 ml-auto bg-muted/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20 bg-muted/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16 bg-muted/30" })
            ]
          },
          key
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 divide-x divide-border border-t border-border/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-2.5 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16 bg-muted/30" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-2.5 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16 bg-muted/30" }) })
        ] })
      ]
    }
  );
}
const ALL_CLASH_PAIRS = [
  {
    id: "clash-1",
    film1Id: 1n,
    film2Id: 2n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Shah Rukh Khan"
  },
  {
    id: "clash-2",
    film1Id: 2n,
    film2Id: 4n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranbir Kapoor"
  },
  {
    id: "clash-3",
    film1Id: 3n,
    film2Id: 1n,
    actor1Name: "Sunny Deol",
    actor2Name: "Shah Rukh Khan"
  },
  {
    id: "clash-4",
    film1Id: 4n,
    film2Id: 1n,
    actor1Name: "Ranbir Kapoor",
    actor2Name: "Shah Rukh Khan"
  },
  {
    id: "clash-5",
    film1Id: 2n,
    film2Id: 3n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Sunny Deol"
  },
  {
    id: "clash-6",
    film1Id: 4n,
    film2Id: 3n,
    actor1Name: "Ranbir Kapoor",
    actor2Name: "Sunny Deol"
  },
  {
    id: "clash-7",
    film1Id: 1n,
    film2Id: 4n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranbir Kapoor"
  },
  {
    id: "clash-8",
    film1Id: 5n,
    film2Id: 6n,
    actor1Name: "Ranveer Singh",
    actor2Name: "Prabhas"
  },
  {
    id: "clash-9",
    film1Id: 2n,
    film2Id: 6n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Prabhas"
  },
  {
    id: "clash-10",
    film1Id: 3n,
    film2Id: 4n,
    actor1Name: "Sunny Deol",
    actor2Name: "Ranbir Kapoor"
  },
  {
    id: "clash-11",
    film1Id: 1n,
    film2Id: 3n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Sunny Deol"
  },
  {
    id: "clash-12",
    film1Id: 4n,
    film2Id: 6n,
    actor1Name: "Ranbir Kapoor",
    actor2Name: "Prabhas"
  },
  {
    id: "clash-13",
    film1Id: 2n,
    film2Id: 5n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranveer Singh"
  },
  {
    id: "clash-14",
    film1Id: 1n,
    film2Id: 6n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Prabhas"
  },
  {
    id: "clash-15",
    film1Id: 3n,
    film2Id: 5n,
    actor1Name: "Sunny Deol",
    actor2Name: "Ranveer Singh"
  },
  {
    id: "clash-16",
    film1Id: 4n,
    film2Id: 5n,
    actor1Name: "Ranbir Kapoor",
    actor2Name: "Ranveer Singh"
  },
  {
    id: "clash-17",
    film1Id: 1n,
    film2Id: 5n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranveer Singh"
  },
  {
    id: "clash-18",
    film1Id: 3n,
    film2Id: 6n,
    actor1Name: "Sunny Deol",
    actor2Name: "Prabhas"
  },
  {
    id: "clash-19",
    film1Id: 2n,
    film2Id: 1n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Shah Rukh Khan"
  },
  {
    id: "clash-20",
    film1Id: 5n,
    film2Id: 4n,
    actor1Name: "Ranveer Singh",
    actor2Name: "Ranbir Kapoor"
  },
  {
    id: "clash-21",
    film1Id: 6n,
    film2Id: 3n,
    actor1Name: "Prabhas",
    actor2Name: "Sunny Deol"
  },
  {
    id: "clash-22",
    film1Id: 1n,
    film2Id: 4n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranbir Kapoor"
  },
  {
    id: "clash-23",
    film1Id: 2n,
    film2Id: 4n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranbir Kapoor"
  },
  {
    id: "clash-24",
    film1Id: 5n,
    film2Id: 1n,
    actor1Name: "Ranveer Singh",
    actor2Name: "Shah Rukh Khan"
  },
  {
    id: "clash-25",
    film1Id: 6n,
    film2Id: 1n,
    actor1Name: "Prabhas",
    actor2Name: "Shah Rukh Khan"
  },
  {
    id: "clash-26",
    film1Id: 3n,
    film2Id: 2n,
    actor1Name: "Sunny Deol",
    actor2Name: "Shah Rukh Khan"
  },
  {
    id: "clash-27",
    film1Id: 6n,
    film2Id: 4n,
    actor1Name: "Prabhas",
    actor2Name: "Ranbir Kapoor"
  },
  {
    id: "clash-28",
    film1Id: 5n,
    film2Id: 3n,
    actor1Name: "Ranveer Singh",
    actor2Name: "Sunny Deol"
  }
];
const INITIAL_COUNT = 4;
const BATCH_SIZE = 3;
const LOAD_DELAY = 600;
function ClashItem({ pair, globalIndex }) {
  const { data: result } = useCompareMovies(pair.film1Id, pair.film2Id);
  const actorComparison = useActorComparison(pair.actor1Name, pair.actor2Name);
  const film1 = reactExports.useMemo(
    () => SAMPLE_MOVIES.find((m) => m.movie_id === pair.film1Id),
    [pair.film1Id]
  );
  const film2 = reactExports.useMemo(
    () => SAMPLE_MOVIES.find((m) => m.movie_id === pair.film2Id),
    [pair.film2Id]
  );
  if (!film1 || !film2 || !result) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {});
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 32 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.55,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: globalIndex % BATCH_SIZE * 0.12
      },
      "data-ocid": `clash.item.${globalIndex + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        ComparisonCard,
        {
          film1,
          film2,
          result,
          actorComparison
        }
      )
    }
  );
}
function LoadingPulse() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "flex flex-col items-center gap-4 py-10",
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.9 },
      transition: { duration: 0.3 },
      "data-ocid": "clash.feed.loading_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-14 h-14", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute inset-0 rounded-full border-2 border-[oklch(var(--primary)/0.15)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0 rounded-full border-2 border-transparent border-t-[oklch(var(--primary))] border-r-[oklch(var(--primary)/0.4)]",
              animate: { rotate: 360 },
              transition: {
                duration: 0.9,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-5 h-5 text-[oklch(var(--primary)/0.6)]" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.span,
          {
            className: "w-1.5 h-1.5 rounded-full bg-[oklch(var(--primary)/0.5)]",
            animate: { opacity: [0.3, 1, 0.3] },
            transition: {
              duration: 1,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.2
            }
          },
          i
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground tracking-wider uppercase font-medium", children: "Loading next battles…" })
      ]
    }
  );
}
function AllClashesSeenMessage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "flex flex-col items-center gap-5 py-14 px-4 text-center",
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
      "data-ocid": "clash.feed.empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-[oklch(var(--primary)/0.1)] border border-[oklch(var(--primary)/0.2)] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clapperboard, { className: "w-7 h-7 text-[oklch(var(--primary)/0.7)]" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[oklch(var(--chart-1)/0.15)] border border-[oklch(var(--chart-1)/0.3)] flex items-center justify-center",
              animate: { scale: [1, 1.15, 1] },
              transition: { duration: 2, repeat: Number.POSITIVE_INFINITY },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3 h-3 text-[oklch(var(--chart-1))]" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground", children: "You've seen all the clashes!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground max-w-xs", children: [
            "You've witnessed every pre-made battle.",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/80 font-medium", children: "Start your own above" }),
            " ",
            "to create a custom head-to-head."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 w-full max-w-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-gradient-to-r from-transparent to-border/60" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-[0.2em] text-muted-foreground/50 font-medium", children: "The end" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-gradient-to-l from-transparent to-border/60" })
        ] })
      ]
    }
  );
}
function InfiniteClashFeed() {
  const [visibleCount, setVisibleCount] = reactExports.useState(INITIAL_COUNT);
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const sentinelRef = reactExports.useRef(null);
  const visiblePairs = reactExports.useMemo(
    () => ALL_CLASH_PAIRS.slice(0, visibleCount),
    [visibleCount]
  );
  const hasMore = visibleCount < ALL_CLASH_PAIRS.length;
  const loadMore = reactExports.useCallback(() => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    setTimeout(() => {
      setVisibleCount(
        (prev) => Math.min(prev + BATCH_SIZE, ALL_CLASH_PAIRS.length)
      );
      setIsLoading(false);
    }, LOAD_DELAY);
  }, [isLoading, hasMore]);
  reactExports.useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "clash.feed", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: visiblePairs.map((pair, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(ClashItem, { pair, globalIndex: index }, pair.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingPulse, {}, "loading-pulse") }),
    hasMore && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: sentinelRef, className: "h-4", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: !hasMore && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(AllClashesSeenMessage, {}, "all-seen") })
  ] });
}
function ActorCareerPanel({
  actor1Name,
  actor2Name
}) {
  const comparison = useActorComparison(actor1Name, actor2Name);
  if (!comparison) return null;
  const metrics = [
    {
      label: "Career Revenue",
      val1: `₹${(comparison.careerRevenue1 / 100).toFixed(0)}B`,
      val2: `₹${(comparison.careerRevenue2 / 100).toFixed(0)}B`,
      raw1: comparison.careerRevenue1,
      raw2: comparison.careerRevenue2,
      winner: comparison.winnerPerMetric.careerRevenue
    },
    {
      label: "Films",
      val1: `${comparison.filmographyCount1}`,
      val2: `${comparison.filmographyCount2}`,
      raw1: comparison.filmographyCount1,
      raw2: comparison.filmographyCount2,
      winner: comparison.winnerPerMetric.filmographyCount
    },
    {
      label: "Avg. Rating",
      val1: `${comparison.avgRating1.toFixed(1)}★`,
      val2: `${comparison.avgRating2.toFixed(1)}★`,
      raw1: comparison.avgRating1,
      raw2: comparison.avgRating2,
      winner: comparison.winnerPerMetric.avgRating
    }
  ];
  const wins1 = metrics.filter((m) => m.winner === 1).length;
  const wins2 = metrics.filter((m) => m.winner === 2).length;
  const overallWinner = wins1 >= wins2 ? 1 : 2;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "rounded-2xl border border-border overflow-hidden animate-clash-scale-entrance",
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.6, ease: [0.34, 1.1, 0.64, 1] },
      "data-ocid": "clash.actor_career.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 divide-x divide-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `p-5 transition-cinematic ${overallWinner === 1 ? "bg-[oklch(var(--chart-1)/0.08)] border-b-2 border-[oklch(var(--chart-1)/0.4)]" : "bg-muted/10 border-b-2 border-border/30"}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-muted/50 border border-border/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-muted-foreground/60" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground leading-tight", children: comparison.actor1 }),
                overallWinner === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 animate-clash-fade-in", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3.5 h-3.5 text-[oklch(var(--chart-1))]" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[oklch(var(--chart-1))] font-semibold", children: "Career Winner" })
                ] })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `p-5 transition-cinematic ${overallWinner === 2 ? "bg-[oklch(var(--chart-1)/0.08)] border-b-2 border-[oklch(var(--chart-1)/0.4)]" : "bg-muted/10 border-b-2 border-border/30"}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 items-end text-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-muted/50 border border-border/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-muted-foreground/60" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground leading-tight", children: comparison.actor2 }),
                overallWinner === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 justify-end animate-clash-fade-in", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[oklch(var(--chart-1))] font-semibold", children: "Career Winner" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3.5 h-3.5 text-[oklch(var(--chart-1))]" })
                ] })
              ] })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center bg-muted/20 py-1.5 border-b border-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-display font-bold text-[oklch(var(--primary)/0.8)] tracking-[0.3em] uppercase", children: "Careers" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-3 space-y-1", children: metrics.map((m, i) => {
          const max = Math.max(m.raw1, m.raw2, 1);
          const bar1 = m.raw1 / max * 100;
          const bar2 = m.raw2 / max * 100;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "py-3 border-b border-border/30 last:border-0 animate-clash-delta-appear",
              style: { animationDelay: `${i * 120}ms` },
              "data-ocid": `clash.actor_metric.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-[0.15em] text-muted-foreground text-center mb-2 font-medium", children: m.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_auto_1fr] gap-3 items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: `font-mono font-semibold text-sm ${m.winner === 1 ? "text-[oklch(var(--chart-1))]" : "text-muted-foreground/60"}`,
                        children: [
                          m.winner === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-1 text-[10px]", children: "▲" }),
                          m.val1
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1 rounded-full bg-muted/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        className: `h-full rounded-full ${m.winner === 1 ? "bg-[oklch(var(--chart-1))]" : "bg-muted-foreground/30"}`,
                        initial: { width: 0 },
                        animate: { width: `${bar1}%` },
                        transition: {
                          delay: i * 0.12 + 0.4,
                          duration: 0.7,
                          ease: "easeOut"
                        }
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-border" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-start gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: `font-mono font-semibold text-sm ${m.winner === 2 ? "text-[oklch(var(--chart-1))]" : "text-muted-foreground/60"}`,
                        children: [
                          m.val2,
                          m.winner === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-[10px]", children: "▲" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1 rounded-full bg-muted/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        className: `h-full rounded-full ${m.winner === 2 ? "bg-[oklch(var(--chart-1))]" : "bg-muted-foreground/30"}`,
                        initial: { width: 0 },
                        animate: { width: `${bar2}%` },
                        transition: {
                          delay: i * 0.12 + 0.4,
                          duration: 0.7,
                          ease: "easeOut"
                        }
                      }
                    ) })
                  ] })
                ] })
              ]
            },
            m.label
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 divide-x divide-border border-t border-border/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            FilmographyColumn,
            {
              actor: comparison.actor1,
              films: comparison.topFilms1,
              side: "left"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            FilmographyColumn,
            {
              actor: comparison.actor2,
              films: comparison.topFilms2,
              side: "right"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 divide-x divide-border border-t border-border/30 bg-muted/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `text-center py-3 font-display font-bold text-sm transition-cinematic ${overallWinner === 1 ? "text-[oklch(var(--chart-1))]" : "text-muted-foreground"}`,
              children: [
                wins1,
                " wins ",
                overallWinner === 1 && "🏆"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `text-center py-3 font-display font-bold text-sm transition-cinematic ${overallWinner === 2 ? "text-[oklch(var(--chart-1))]" : "text-muted-foreground"}`,
              children: [
                overallWinner === 2 && "🏆 ",
                " ",
                wins2,
                " wins"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function FilmographyColumn({
  films,
  side
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `p-4 ${side === "right" ? "text-right" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-3 font-medium", children: "Top Films" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: films.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `flex items-center gap-2 ${side === "right" ? "flex-row-reverse" : ""}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 text-amber-400 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `min-w-0 ${side === "right" ? "text-right" : ""}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground truncate", children: f.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
              "₹",
              f.boxOffice,
              "Cr · ",
              f.year
            ] })
          ] })
        ]
      },
      `${f.title}-${f.year}`
    )) })
  ] });
}
function CustomClashPanel() {
  const {
    film1Id,
    film2Id,
    actor1Name,
    actor2Name,
    setFilm1Id,
    setFilm2Id,
    setActor1Name,
    setActor2Name
  } = useClashSelection();
  const [submitted, setSubmitted] = reactExports.useState(false);
  const { data: result, isLoading } = useCompareMovies(
    submitted ? film1Id : void 0,
    submitted ? film2Id : void 0
  );
  const actorComparison = useActorComparison(actor1Name, actor2Name);
  const film1 = film1Id ? SAMPLE_MOVIES.find((m) => m.movie_id === film1Id) : void 0;
  const film2 = film2Id ? SAMPLE_MOVIES.find((m) => m.movie_id === film2Id) : void 0;
  function handleRandom() {
    const shuffled = [...SAMPLE_MOVIES].sort(() => Math.random() - 0.5);
    setFilm1Id(shuffled[0].movie_id);
    setFilm2Id(shuffled[1].movie_id);
    setSubmitted(false);
  }
  function handleClash() {
    if (film1Id && film2Id) setSubmitted(true);
  }
  const canClash = !!film1Id && !!film2Id && film1Id !== film2Id;
  const hasActors = !!actor1Name && !!actor2Name;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "clash.custom_panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-5 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Build Your Clash" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Films + Actor Careers" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: handleRandom,
            className: "text-xs text-muted-foreground hover:text-[oklch(var(--primary))] gap-1.5",
            "data-ocid": "clash.random_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shuffle, { className: "w-3.5 h-3.5" }),
              "Random"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-3.5 h-3.5 text-[oklch(var(--primary)/0.7)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-medium", children: "Films" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground/70", children: "Film 1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FilmSelector,
              {
                value: film1Id,
                onSelect: (id) => {
                  setFilm1Id(id);
                  setSubmitted(false);
                },
                placeholder: "Pick first film…",
                excludeId: film2Id,
                "data-ocid": "clash.film1_selector"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground/70", children: "Film 2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FilmSelector,
              {
                value: film2Id,
                onSelect: (id) => {
                  setFilm2Id(id);
                  setSubmitted(false);
                },
                placeholder: "Pick second film…",
                excludeId: film1Id,
                "data-ocid": "clash.film2_selector"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "border-border/40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-y-0 left-1/2 -translate-x-1/2 -translate-y-1/2 top-1/2 px-2 bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase tracking-wider text-muted-foreground/60 font-medium", children: "+ careers" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-3.5 h-3.5 text-[oklch(var(--secondary)/0.8)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-medium", children: [
            "Actor Careers",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "normal-case tracking-normal text-muted-foreground/50 text-[10px]", children: "(optional)" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground/70", children: "Actor 1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ActorSelector,
              {
                value: actor1Name,
                onSelect: setActor1Name,
                placeholder: "Compare careers…",
                excludeName: actor2Name,
                "data-ocid": "clash.actor1_selector"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground/70", children: "Actor 2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ActorSelector,
              {
                value: actor2Name,
                onSelect: setActor2Name,
                placeholder: "Compare careers…",
                excludeName: actor1Name,
                "data-ocid": "clash.actor2_selector"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { whileHover: { scale: 1.01 }, whileTap: { scale: 0.98 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: handleClash,
          disabled: !canClash,
          className: "w-full gap-2.5 font-display font-bold text-sm py-5 bg-[oklch(var(--primary))] hover:bg-[oklch(var(--primary)/0.85)] text-background rounded-xl transition-cinematic",
          "data-ocid": "clash.submit_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-4 h-4" }),
            "START CLASH"
          ]
        }
      ) })
    ] }),
    submitted && isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "clash.result.loading_state",
        className: "space-y-4 animate-clash-fade-in",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {})
      }
    ),
    submitted && result && film1 && film2 && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "space-y-5 animate-clash-fade-in",
        "data-ocid": "clash.result.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ComparisonCard,
            {
              film1,
              film2,
              result,
              actorComparison
            }
          ),
          hasActors && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", "data-ocid": "clash.actor_career.section", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-4 h-4 text-[oklch(var(--secondary)/0.8)]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: "Career Head-to-Head" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "text-[10px] border-[oklch(var(--secondary)/0.4)] text-[oklch(var(--secondary)/0.9)]",
                  children: [
                    actor1Name,
                    " vs ",
                    actor2Name
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ActorCareerPanel,
              {
                actor1Name,
                actor2Name
              }
            )
          ] })
        ]
      }
    ),
    submitted && result && film1 && film2 && !hasActors && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.p,
      {
        className: "text-xs text-muted-foreground/60 text-center py-2",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: 0.5 },
        children: "Add actors above to unlock career head-to-head comparison"
      }
    )
  ] });
}
function ClashMode() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", "data-ocid": "clash.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden bg-card border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-[oklch(var(--destructive)/0.06)] via-transparent to-[oklch(var(--primary)/0.05)] pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-20 top-0 w-64 h-full rounded-full bg-[oklch(var(--destructive)/0.06)] blur-3xl pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-20 top-0 w-64 h-full rounded-full bg-[oklch(var(--primary)/0.07)] blur-3xl pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-[0.025] pointer-events-none",
          style: {
            backgroundImage: "repeating-linear-gradient(45deg, oklch(var(--primary)) 0, oklch(var(--primary)) 1px, transparent 0, transparent 50%)",
            backgroundSize: "24px 24px"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative container max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-xl bg-[oklch(var(--primary)/0.15)] border border-[oklch(var(--primary)/0.3)] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-4 h-4 text-[oklch(var(--primary))]" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-[0.2em] text-[oklch(var(--primary)/0.7)] font-semibold", children: "Head-to-Head" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-foreground leading-none mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl sm:text-6xl md:text-7xl block", children: "CLASH" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl sm:text-5xl md:text-6xl block text-[oklch(var(--primary))]", children: "MODE" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-base sm:text-lg italic font-display mt-4 mb-2", children: [
              "Films meet.",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/80 not-italic font-semibold", children: "Legends collide." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground/60", children: "Compare box office · careers · legacies — then scroll for more battles." })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.15, duration: 0.5 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(CustomClashPanel, {})
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative flex items-center gap-4",
          "data-ocid": "clash.feed.divider",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-gradient-to-r from-transparent via-border to-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border/60", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-[oklch(var(--chart-1))] animate-pulse" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-medium", children: "Featured Battles" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-[9px] px-1.5 py-0 border-border/60 text-muted-foreground",
                  children: "∞ Infinite"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-gradient-to-l from-transparent via-border to-border" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 0.3, duration: 0.5 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(InfiniteClashFeed, {})
        }
      )
    ] })
  ] });
}
export {
  ClashMode,
  ClashMode as default
};
