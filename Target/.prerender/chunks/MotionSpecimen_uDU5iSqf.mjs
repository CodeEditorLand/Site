import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment$2, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Ct as SlipLoading, Et as Padded, Ft as UseDoorReturn, It as UseSlipRoot, Kt as createAstro, Nt as DoorContext, Pt as UseDoorRef, Q as $$LedgerValue, St as SlipFoot, Tt as SlipRegister, Wt as cn, bt as SlipEmpty, ct as $$Mark, wt as SlipNote, xt as SlipError } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$Fold } from "./Fold_CcY0tSsH.mjs";
import * as React from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import * as PopoverPrimitive from "@radix-ui/react-popover";
// Source/Component/Motion/MotionExpand.astro
createAstro("https://editor.land");
var $$MotionExpand = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MotionExpand;
	const { marker: Marker, records: Records, empty: Empty, class: Class } = Astro.props;
	const StateWords = /* @__PURE__ */ new Set([
		"ready",
		"active",
		"loading",
		"preparing",
		"verified",
		"unavailable",
		"interrupted",
		"archived"
	]);
	const AsFact = (Fact) => {
		const Word = Fact.value.trim().toLowerCase();
		return {
			key: Fact.key,
			value: Fact.value,
			note: Fact.note,
			...StateWords.has(Word) ? { state: Word } : {}
		};
	};
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["MotionExpand", Class], "class:list")} data-motion="expand">
	<p class="MotionExpand__Marker">${Marker}</p>

	${Records.length > 0 ? Records.map((Record) => Record.missing ? renderTemplate`<div class="MotionExpand__Gone">
					<span class="MotionExpand__GoneMark" aria-hidden="true">
						◎
					</span>
					<span>
						<span class="MotionExpand__GoneName">
							${Record.name}
						</span>
						<span class="MotionExpand__GoneNote">
							<span class="MarkRelation" aria-hidden="true"></span>WAS:${" "}
							${Record.missing}
						</span>
					</span>
				</div>` : renderTemplate`<details class="MotionExpand__Record" data-state="record">
					<summary class="MotionExpand__Row">
						<span class="MotionExpand__Index" aria-hidden="true">
							${Record.index}
						</span>
						<span class="MotionExpand__Name">${Record.name}</span>
						${Record.fact ? renderTemplate`<span class="MotionExpand__Fact">
								${Record.fact}
							</span>` : null}
						
						${renderComponent($$result, "Mark", $$Mark, {
		"kind": "fold",
		"class": "MotionExpand__Glyph"
	})}
					</summary>

					<div class="MotionExpand__Body">
						
						${Record.rows.length === 0 ? renderTemplate`<p class="MotionExpand__NoFact">
								<span aria-hidden="true">◎</span> NO FACT
							</p>` : renderTemplate`<dl class="MotionExpand__Register">
								${Record.rows.map((Fact) => renderTemplate`<div class="MotionExpand__Fact-row">
										<dt class="MotionExpand__Key">
											${Fact.key}
										</dt>
										<dd class="MotionExpand__Value">
											${renderComponent($$result, "LedgerValue", $$LedgerValue, { "row": AsFact(Fact) })}
											${Fact.note ? renderTemplate`<span class="MotionExpand__Note">
													<span class="MarkRelation" aria-hidden="true"></span>
													${Fact.note}
												</span>` : null}
										</dd>
									</div>`)}
							</dl>`}
						<p class="MotionExpand__Source">
							SOURCE: ${Record.source}
						</p>
					</div>
				</details>`) : renderTemplate`<div class="MotionExpand__Empty">
			<p class="MotionExpand__EmptyMark">
				<b aria-hidden="true">◎</b> NO RECORD
			</p>
			<p class="MotionExpand__EmptyLine">
				<span class="MarkRelation" aria-hidden="true"></span>${Empty}
			</p>
		</div>`}
</div>`;
}, "/Source/Component/Motion/MotionExpand.astro", void 0);
// Source/Component/Motion/MotionFold.astro
createAstro("https://editor.land");
var $$MotionFold = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MotionFold;
	const { name: Name, label: Label, count: CountProp, leaves: Leaves = [], empty: Empty, state: State = "rest", keys: Keys = [], waiting: Waiting, long: Long = false, more: More, class: Class } = Astro.props;
	const Count = CountProp ?? Padded(Leaves.length);
	const Loading = State === "loading";
	const MarkOf = (Leaf) => Leaf.gone ? "◎" : Leaf.index ?? "";
	const ClassOf = (Leaf) => Leaf.gone ? "MotionFold__Leaf MotionFold__Leaf--gone" : "MotionFold__Leaf";
	return renderTemplate`${renderComponent($$result, "Fold", $$Fold, {
		"Name": Name,
		"Segment": Label,
		"Count": Loading ? "UNAVAILABLE" : Count,
		"Resolve": true,
		"Wide": true,
		"Empty": Empty,
		"class": ["MotionFold", Class].filter(Boolean).join(" "),
		"Attrs": {
			"data-motion": "fold",
			"data-state": State
		}
	}, { "Body": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, { "slot": "Body" }, { "default": ($$result) => renderTemplate`${Loading ? renderTemplate`${maybeRenderHead($$result)}<ol class="MotionFold__Leaves" aria-busy="true">
				${Keys.map((Key) => renderTemplate`<li class="MotionFold__Leaf">
						<span class="MotionFold__LeafIndex" aria-hidden="true">
							:
						</span>
						<span class="MotionFold__Label">${Key}</span>
						<span class="MotionFold__Meta" aria-hidden="true">
							<span class="MotionSkeleton__Bar" style="--bar: 38%"></span>
						</span>
					</li>`)}
				${Waiting ? renderTemplate`<li class="MotionFold__Leaf">
						<span class="MotionFold__LeafIndex" aria-hidden="true"><span class="MarkRelation"></span></span>
						<span class="MotionFold__Label MotionFold__Note">
							WAITING ON: ${Waiting}
						</span>
					</li>` : null}
				
				${Keys.length === 0 && !Waiting ? renderTemplate`<li class="MotionFold__Leaf">
						<span class="MotionFold__LeafIndex" aria-hidden="true">
							◎
						</span>
						<span class="MotionFold__Label MotionFold__Note">
							${Empty}
						</span>
					</li>` : null}
			</ol>` : Leaves.length > 0 ? renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`
				<ol${addAttribute(["MotionFold__Leaves", Long && "MotionFold__Leaves--long"], "class:list")}>
					${Leaves.map((Leaf) => renderTemplate`<li${addAttribute(ClassOf(Leaf), "class")}>
							<span class="MotionFold__LeafIndex" aria-hidden="true">
								${MarkOf(Leaf)}
							</span>
							<span class="MotionFold__Label">
								${Leaf.href && !Leaf.gone ? renderTemplate`<a class="MotionFold__Link"${addAttribute(Leaf.href, "href")}>
										${Leaf.label}
									</a>` : Leaf.label}
								${Leaf.note ? renderTemplate`<span class="MotionFold__Note">
										<span class="MarkRelation" aria-hidden="true"></span>
										${Leaf.note}
									</span>` : null}
							</span>
							${Leaf.meta ? renderTemplate`<span class="MotionFold__Meta">${Leaf.meta}</span>` : null}
						</li>`)}
				</ol>
				${More ? renderTemplate`<p class="MotionFold__EmptyLine">${More}</p>` : null}
			` })}` : renderTemplate`<div class="MotionFold__Empty">
				<p class="MotionFold__EmptyMark">
					<b aria-hidden="true">◎</b> NO LEAF
				</p>
				<p class="MotionFold__EmptyLine">
					<span class="MarkRelation" aria-hidden="true"></span>${Empty}
				</p>
			</div>`}` })}` })}`;
}, "/Source/Component/Motion/MotionFold.astro", void 0);
// Source/Component/UI/Popover.tsx
var SizeClass = {
	sm: "Slip--sm",
	md: "Slip--md",
	lg: "Slip--lg"
};
function Popover({ open, defaultOpen, onOpenChange, ...props }) {
	const Root = UseSlipRoot({
		open,
		defaultOpen,
		onOpenChange
	});
	return /* @__PURE__ */ jsx(DoorContext.Provider, {
		value: Root.Door,
		children: /* @__PURE__ */ jsx(PopoverPrimitive.Root, {
			open: Root.Open,
			onOpenChange: Root.OnOpenChange,
			...props
		})
	});
}
function PopoverTrigger({ ...props }) {
	const Door = React.useContext(DoorContext);
	const Ref = UseDoorRef(Door);
	return /* @__PURE__ */ jsx(PopoverPrimitive.Trigger, {
		ref: Ref,
		"data-slot": "popover-trigger",
		...props
	});
}
function PopoverContent({ className, align = "center", sideOffset = 4, collisionPadding = 16, sticky = "always", avoidCollisions = true, hideWhenDetached = true, size, head, state = "ready", note, empty, error, foot, children, ...props }) {
	const Return = UseDoorReturn();
	const Head = head === void 0 ? void 0 : state === "loading" ? {
		...head,
		State: "LOADING"
	} : state === "error" ? {
		...head,
		State: "INTERRUPTED"
	} : head;
	return /* @__PURE__ */ jsx(PopoverPrimitive.Portal, { children: /* @__PURE__ */ jsxs(PopoverPrimitive.Content, {
		"data-slot": "popover-content",
		"data-size": size,
		"data-body-state": state,
		align,
		sideOffset,
		collisionPadding,
		sticky,
		avoidCollisions,
		hideWhenDetached,
		"aria-label": Head?.Name,
		onOpenAutoFocus: Return.OnOpenAutoFocus,
		onCloseAutoFocus: Return.OnCloseAutoFocus,
		className: cn("Slip", "Slip--panel", size === void 0 ? void 0 : SizeClass[size], className),
		...props,
		children: [
			Head === void 0 ? null : /* @__PURE__ */ jsx(SlipRegister, { head: Head }),
			note === void 0 ? null : /* @__PURE__ */ jsx(SlipNote, { children: note }),
			state === "loading" ? /* @__PURE__ */ jsx(SlipLoading, {}) : null,
			state === "empty" ? /* @__PURE__ */ jsx(SlipEmpty, {
				Mark: empty?.Mark ?? "NO RECORD",
				Line: empty?.Line ?? "NOTHING IS FILED HERE YET"
			}) : null,
			state === "error" ? /* @__PURE__ */ jsx(SlipError, {
				Mark: error?.Mark ?? "INTERRUPTED",
				Line: error?.Line ?? "THE ACTION DID NOT COMPLETE",
				...error?.Cause === void 0 ? {} : { Cause: error.Cause },
				...error?.Next === void 0 ? {} : { Next: error.Next },
				OnRetry: error?.OnRetry,
				...error?.Retry === void 0 ? {} : { Retry: error.Retry }
			}) : null,
			children,
			foot === void 0 ? null : /* @__PURE__ */ jsx(SlipFoot, { Items: foot })
		]
	}) });
}
// Source/Component/Motion/MotionOrigin.tsx
/**
* MotionOrigin - the origin specimen: a real slip, opened from a real control.
*
* ─── WHY THIS IS A CONTROL AND NOT A PICTURE ──────────────────────────────
* The origin class is about the relation between a trigger and the surface it
* opens, and a drawing of that relation would be a drawing of something the
* reader can simply do. So the specimen is the thing itself: a button, a Radix
* popover, the site's own slip (`PopoverContent` already carries `.Slip`), and
* the arrival from the side Radix printed.
*
* ─── WHAT THE READER CAN SEE THAT A SCREENSHOT CANNOT ─────────────────────
* Open it, close it, and open it again from a different scroll position: the
* slip always leaves the button by the same 8px, because the distance is the
* side's and not the pointer's. That is the whole claim, and it is checkable in
* two clicks.
*
* ─── NO STATE OF ITS OWN ──────────────────────────────────────────────────
* Radix owns open/closed, focus return and dismissal; this file owns four rows
* and one sentence. A specimen that needed its own state machine would be
* demonstrating the wrong thing.
*/
var Sides = [
	{
		Mark: "↓",
		Label: "SIDE: BOTTOM",
		Meta: "FROM ABOVE"
	},
	{
		Mark: "↑",
		Label: "SIDE: TOP",
		Meta: "FROM BELOW"
	},
	{
		Mark: "→",
		Label: "SIDE: LEFT",
		Meta: "FROM THE RIGHT"
	},
	{
		Mark: "←",
		Label: "SIDE: RIGHT",
		Meta: "FROM THE LEFT"
	}
];
var MotionOrigin = () => /* @__PURE__ */ jsxs(Popover, { children: [/* @__PURE__ */ jsx(PopoverTrigger, {
	asChild: true,
	children: /* @__PURE__ */ jsxs("button", {
		type: "button",
		className: "MotionOrigin__Trigger",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "MotionOrigin__Label",
				children: "OPEN:"
			}),
			/* @__PURE__ */ jsx("span", {
				className: "MotionOrigin__Value",
				children: "A SLIP"
			}),
			/* @__PURE__ */ jsx("span", {
				className: "MotionOrigin__Mark MarkArrow",
				"aria-hidden": "true"
			})
		]
	})
}), /* @__PURE__ */ jsxs(PopoverContent, {
	head: {
		Name: "ORIGIN",
		Count: Sides.length
	},
	side: "bottom",
	align: "start",
	sideOffset: 8,
	children: [/* @__PURE__ */ jsx("ul", {
		className: "MotionOrigin__Rows",
		children: Sides.map((Side) => /* @__PURE__ */ jsxs("li", {
			className: "MotionOrigin__Row",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "MotionOrigin__RowMark",
					"aria-hidden": "true",
					children: Side.Mark
				}),
				/* @__PURE__ */ jsx("span", {
					className: "MotionOrigin__RowLabel",
					children: Side.Label
				}),
				/* @__PURE__ */ jsx("span", {
					className: "MotionOrigin__RowMeta",
					children: Side.Meta
				})
			]
		}, Side.Label))
	}), /* @__PURE__ */ jsxs("p", {
		className: "MotionOrigin__Note",
		children: [/* @__PURE__ */ jsx("span", {
			className: "MarkRelation",
			"aria-hidden": "true"
		}), "This slip left the button above by 8px, on the side the control printed. The distance is the side's, never the pointer's, so it is the same at every scroll position."]
	})]
})] });
// Source/Component/Motion/MotionOrigin.astro
var $$MotionOrigin = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "MotionOrigin", MotionOrigin, {
		"client:visible": true,
		"client:component-hydration": "visible",
		"client:component-path": "/Source/Component/Motion/MotionOrigin.tsx",
		"client:component-export": "MotionOrigin"
	})}`;
}, "/Source/Component/Motion/MotionOrigin.astro", void 0);
// Source/Component/Motion/MotionSequence.astro
createAstro("https://editor.land");
var $$MotionSequence = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MotionSequence;
	const { sequence: SequenceData } = Astro.props;
	const { name: Name, nodes: Nodes, edges: Edges, source: Source, reduced: Reduced, empty: Empty } = SequenceData;
	const Count = String(Nodes.length).padStart(2, "0");
	const IntervalOf = (Value) => Value === void 0 || Value.trim().length === 0 ? "UNAVAILABLE" : Value;
	const UnknownInterval = (Value) => IntervalOf(Value) === "UNAVAILABLE";
	const Drawable = Nodes.length > 1 && Edges.length === Nodes.length - 1;
	const Steps = [];
	Nodes.forEach((Node, Position) => {
		Steps.push({
			kind: "node",
			...Node
		});
		const Edge = Edges[Position];
		if (Edge) Steps.push({
			kind: "edge",
			...Edge
		});
	});
	return renderTemplate`${maybeRenderHead($$result)}<div class="MotionSequence" data-motion="sequence">
	<p class="MotionSequence__Marker">
		# SEQUENCE / ${Name}
		<span aria-hidden="true">${" "}</span>
		${Count} STATES
	</p>

	${Drawable ? renderTemplate`<ol class="MotionSequence__Run">
			${Steps.map((Step) => Step.kind === "node" ? renderTemplate`<li class="MotionSequence__Step MotionSequence__Step--node">
						<span class="MotionSequence__Index" aria-hidden="true">
							${Step.index}
						</span>
						<span class="MotionSequence__State">${Step.state}</span>
						${Step.note ? renderTemplate`<span class="MotionSequence__Note">
								${Step.note}
							</span>` : null}
					</li>` : renderTemplate`<li class="MotionSequence__Step MotionSequence__Step--edge">
						<span class="MotionSequence__Motion">
							${Step.motion}
						</span>
						<span class="MotionSequence__Line">
							${renderComponent($$result, "Mark", $$Mark, {
		"kind": "arrow",
		"class": "MotionSequence__Mark"
	})}
						</span>
						<span${addAttribute(["MotionSequence__Interval", UnknownInterval(Step.interval) && "MotionSequence__Interval--unknown"], "class:list")}>
							${IntervalOf(Step.interval)}
						</span>
					</li>`)}
		</ol>` : renderTemplate`<div class="MotionSequence__Empty">
			<p class="MotionSequence__EmptyMark">
				<b aria-hidden="true">◎</b> NO TRANSITION
			</p>
			<p class="MotionSequence__EmptyLine">
				<span class="MarkRelation" aria-hidden="true"></span>${Empty}
			</p>
		</div>`}

	${Reduced ? renderTemplate`<p class="MotionSequence__Reduced">
			<span class="MotionSequence__ReducedKey">
				AT REDUCED MOTION:
			</span>${" "}
			<span class="MotionSequence__ReducedValue">${Reduced}</span>
		</p>` : null}

	<p class="MotionSequence__Source">SOURCE: ${Source}</p>
</div>`;
}, "/Source/Component/Motion/MotionSequence.astro", void 0);
// Source/Component/Motion/MotionSpecimen.astro
createAstro("https://editor.land");
var $$MotionSpecimen = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MotionSpecimen;
	const { motion: Motion, variant: Variant = "base", note: Note, class: Class } = Astro.props;
	const Span = Motion ? Math.max(2, Math.round(Motion.interval / 320 * 100)) : 0;
	return renderTemplate`${maybeRenderHead($$result)}<article${addAttribute([
		"MotionSpecimen",
		Variant !== "base" && `MotionSpecimen--${Variant}`,
		!Motion && "MotionSpecimen--plate",
		Class
	], "class:list")} data-motion="specimen">
	${Motion ? renderTemplate`<div class="MotionSpecimen__Register">
			<p class="MotionSpecimen__Mark">
				# ${Motion.name} / ${Motion.index}
			</p>
			<h3 class="MotionSpecimen__Name">${Motion.name}</h3>
			<p class="MotionSpecimen__Explains">
				<span class="MotionSpecimen__ExplainsMark" aria-hidden="true"><span class="MarkRelation"></span></span>
				${Motion.explains}
			</p>

			<div class="MotionSpecimen__Measure">
				<span class="MotionSpecimen__Track" aria-hidden="true">
					<span class="MotionSpecimen__Bar"${addAttribute(`--span: ${Span}%`, "style")}></span>
				</span>
				<span${addAttribute(["MotionSpecimen__Interval", Motion.intervalText.trim() === "UNAVAILABLE" && "MotionSpecimen__Interval--unknown"], "class:list")}>
					${Motion.intervalText}
				</span>
			</div>

			<dl class="MotionSpecimen__Ledger">
				<div class="MotionSpecimen__Row">
					<dt class="MotionSpecimen__Key">CURVE:</dt>
					<dd class="MotionSpecimen__Value">
						${Motion.curve} <code>${Motion.curveValue}</code>
					</dd>
				</div>
				<div class="MotionSpecimen__Row">
					<dt class="MotionSpecimen__Key">MOVES:</dt>
					<dd class="MotionSpecimen__Value">${Motion.moves}</dd>
				</div>
				<div class="MotionSpecimen__Row">
					<dt class="MotionSpecimen__Key">KEEPS:</dt>
					<dd class="MotionSpecimen__Value">${Motion.keeps}</dd>
				</div>
			</dl>
		</div>` : null}

	${Motion ? renderTemplate`<div class="MotionSpecimen__Gutter" aria-hidden="true"></div>` : null}

	<div class="MotionSpecimen__Stage">
		${renderSlot($$result, $$slots["default"])}
		${Note ? renderTemplate`<p class="MotionSpecimen__StageNote">${Note}</p>` : null}
	</div>
</article>`;
}, "/Source/Component/Motion/MotionSpecimen.astro", void 0);
export { PopoverContent as a, $$MotionExpand as c, Popover as i, $$MotionSequence as n, PopoverTrigger as o, $$MotionOrigin as r, $$MotionFold as s, $$MotionSpecimen as t };
