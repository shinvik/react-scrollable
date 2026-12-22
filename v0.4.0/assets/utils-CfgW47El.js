import{j as v}from"./jsx-runtime-u17CrQMm.js";import{r as o}from"./iframe-CIsOs9xf.js";const A=1;function k(e,t){return Math.floor(e*10**t)/10**t}const be=(e,t)=>e-t>=-A&&e-t<=A,E=(e,t)=>e-t>=A,X=(e,t,n)=>k(e*t/n,2),H=(e,t,n)=>k(e*n/t,2),j=e=>typeof e=="number";function ee({children:e}){return e}function P(...e){const t=[];for(const n of e)n instanceof Array?t.push(P(...n)):typeof n=="string"?t.push(n):typeof n=="object"&&n!==null&&t.push(...Object.keys(n).reduce((a,s)=>n[s]?[...a,s]:a,[]));return t.join(" ")}function I(e,t){return typeof e=="function"?e(t):e}function _(e,t){return typeof e=="function"?e(t):e}function te({isVertical:e=!1,classNames:t,styles:n,...a},s){const i=e?"vertical scrollbar":"horizontal scrollbar",r=e?"vertical":"horizontal";return v.jsx("div",{className:P("scrollable__scrollbar",{scrollable__scrollbar_horizontal:!e,scrollable__scrollbar_vertical:e},I(t?.scrollbar,{isVertical:e})),style:_(n?.scrollbar,{isVertical:e}),children:v.jsx("div",{className:P("scrollable__scrollbar__track"),children:v.jsx("div",{...a,ref:s,className:P("scrollable__scrollbar__thumb",{scrollable__scrollbar__thumb_horizontal:!e,scrollable__scrollbar__thumb_vertical:e},I(t?.thumb,{isVertical:e})),style:_(n?.thumb,{isVertical:e}),role:"scrollbar","aria-orientation":r,"aria-label":i,"aria-valuenow":0,"aria-hidden":!0})})})}const M=o.memo(o.forwardRef(te)),ne=()=>Math.random().toString(16).slice(2)+new Date().getTime()+Math.random().toString(16).slice(2);function re(...e){return e.length===2?V(e[0],e[1])||null:e.slice(1).reduce((n,a)=>V(n,a),e[0])||null}const W=new WeakMap;function V(e,t){if(e&&t){const n=W.get(e)||new WeakMap;W.set(e,n);const a=n.get(t)||(s=>{B(e,s),B(t,s)});return n.set(t,a),a}return e||t}function B(e,t){typeof e=="function"?e(t):e.current=t}const F=e=>`${e}px`,U=(e,t)=>{Object.entries(t).forEach(([n,a])=>{e.setAttribute(n,a)})},C=(e,{value:t,scrollableElement:n,isVertical:a})=>{const s=n.getBoundingClientRect();if(a){const i=H(t,n.scrollHeight,s.height);e.style.transform=`translateY(${F(i)})`;const r=!E(n.scrollHeight,s.height);U(e,{"aria-valuenow":t.toString(),"aria-hidden":r.toString(),"data-scroll-top":i.toString()})}else{const i=H(t,n.scrollWidth,s.width);e.style.transform=`translateX(${F(i)})`;const r=!E(n.scrollWidth,s.width);U(e,{"aria-valuenow":t.toString(),"aria-hidden":r.toString(),"data-scroll-left":i.toString()})}},w=e=>{const t=o.useRef(e);return o.useLayoutEffect(()=>{t.current=e}),o.useCallback((...n)=>t.current(...n),[])},z=()=>{const e=o.useRef(null);return w(t=>{e.current&&(cancelAnimationFrame(e.current),e.current=null),e.current=requestAnimationFrame(n=>{t(n),e.current=null})})},le=({scrollbarRef:e,scrollableRef:t,ignoresScrollEvents:n})=>{const a=o.useRef(!1),s=o.useRef(0),i=o.useRef(0),r=z(),f=w(l=>{if((l.pointerType==="mouse"||l.pointerType==="touch")&&l.isPrimary){a.current=!0,l.currentTarget.setPointerCapture(l.pointerId),s.current=l.clientX;const m=l.currentTarget.getBoundingClientRect();i.current=l.clientX-m.left}}),u=w(l=>{const m=t.current,g=l.currentTarget,p=g.parentElement;if(!m||!p)return;const h=p.getBoundingClientRect(),c=g.getBoundingClientRect();if(a.current&&(l.pointerType==="mouse"||l.pointerType==="touch")&&l.isPrimary&&E(h.width,c.width)){const T=c.left-h.left;let y;if(l.clientX<h.left+Math.floor(i.current)?y=0:l.clientX>h.left+h.width-Math.ceil(c.width-i.current)?y=h.width-c.width:y=Math.min(Math.max(T+l.clientX-s.current,0),h.width-c.width),y!==T){s.current=l.clientX;const S=e.current;if(S){const b=m.getBoundingClientRect(),R=X(y,m.scrollWidth,b.width);n.current=!0,C(S,{scrollableElement:m,value:R,isVertical:!1}),r(()=>{m.scrollLeft=R})}}}}),d=w(()=>{a.current=!1,s.current=0,i.current=0});return{onPointerDown:f,onPointerMove:u,onPointerUp:d}},ae=({scrollableRef:e,scrollbarRef:t,ignoresScrollEvents:n})=>{const a=o.useRef(!1),s=o.useRef(0),i=o.useRef(0),r=z(),f=w(l=>{if((l.pointerType==="mouse"||l.pointerType==="touch")&&l.isPrimary){a.current=!0,l.currentTarget.setPointerCapture(l.pointerId),s.current=l.clientY;const m=l.currentTarget.getBoundingClientRect();i.current=l.clientY-m.top}}),u=w(l=>{const m=e.current,g=l.currentTarget,p=g.parentElement;if(!m||!p)return;const h=p.getBoundingClientRect(),c=g.getBoundingClientRect();if(a.current&&(l.pointerType==="mouse"||l.pointerType==="touch")&&l.isPrimary&&E(h.height,c.height)){const T=c.top-h.top;let y;if(l.clientY<h.top+Math.floor(i.current)?y=0:l.clientY>h.top+h.height-Math.ceil(c.height-i.current)?y=h.height-c.height:y=Math.min(Math.max(T+l.clientY-s.current,0),h.height-c.height),y!==T){s.current=l.clientY;const S=t.current;if(S){const b=m.getBoundingClientRect(),R=X(y,m.scrollHeight,b.height);n.current=!0,C(S,{scrollableElement:m,value:R,isVertical:!0}),r(()=>{m.scrollTop=R})}}}}),d=w(()=>{a.current=!1,s.current=0,i.current=0});return{onPointerDown:f,onPointerMove:u,onPointerUp:d}},oe=({scrollableRef:e,hScrollbarRef:t,vScrollbarRef:n,onResize:a})=>{const s=w(a),i=o.useMemo(()=>new ResizeObserver(()=>{const r=e.current;if(r){const f=E(r.scrollWidth,r.offsetWidth)?k(r.offsetWidth/(r.scrollWidth/r.offsetWidth),1):0,u=E(r.scrollHeight,r.offsetHeight)?k(r.offsetHeight/(r.scrollHeight/r.offsetHeight),1):0,d=n.current,l=t.current;d&&(d.style.height=F(u),C(d,{scrollableElement:r,value:r.scrollTop,isVertical:!0})),l&&(l.style.width=F(f),C(l,{scrollableElement:r,value:r.scrollLeft,isVertical:!1})),s({hThumbSize:f,vThumbSize:u})}}),[e,n,t,s]);o.useLayoutEffect(()=>{const r=e.current,f=r?.firstElementChild;return r&&i.observe(r),f&&i.observe(f),()=>{r&&i.unobserve(r),f&&i.unobserve(f)}},[i,e])},se=({hScrollbarRef:e,vScrollbarRef:t,onScroll:n,onLeftEdgeReached:a,onRightEdgeReached:s,onTopEdgeReached:i,onBottomEdgeReached:r,suppressHandlers:f,ignoresScrollEvents:u})=>{const d=o.useRef(0),l=o.useRef(0),m=o.useRef(!1),g=z();return{onScroll:w(h=>{const{currentTarget:c}=h,T=t.current,y=e.current;if(!T||!y)return;!u.current&&!m.current&&(m.current=!0,g(()=>{C(T,{scrollableElement:c,value:c.scrollTop,isVertical:!0}),C(y,{scrollableElement:c,value:c.scrollLeft,isVertical:!1}),m.current=!1})),u.current=!1;const S=c.getBoundingClientRect();f||(d.current!==c.scrollTop&&(c.scrollTop===0&&i?.(h),c.scrollTop===c.scrollHeight-S.height&&r?.(h)),l.current!==c.scrollLeft&&(c.scrollLeft===0&&a?.(h),c.scrollLeft===c.scrollWidth-S.width&&s?.(h))),d.current=c.scrollTop,l.current=c.scrollLeft,n?.(h)})}},ie=({vScrollbarRef:e,hScrollbarRef:t,ignoresScrollEvents:n})=>{const a=o.useRef(0),s=o.useRef(0),i=z(),r=w(u=>{u.pointerType==="touch"&&u.isPrimary&&(u.currentTarget.setPointerCapture(u.pointerId),a.current=u.clientX,s.current=u.clientY)}),f=w(u=>{if(u.pointerType==="touch"&&u.isPrimary){const d=u.currentTarget,l=u.currentTarget.getBoundingClientRect();let m,g;if(E(d.scrollHeight,l.height)){const p=Math.min(Math.max(d.scrollTop-(u.clientY-s.current),0),d.scrollHeight-l.height);e.current&&d.scrollTop!==p&&(s.current=u.clientY,n.current=!0,m=p,d.scrollTop=p)}if(E(d.scrollWidth,l.width)){const p=Math.min(Math.max(d.scrollLeft-(u.clientX-a.current),0),d.scrollWidth-l.width);t.current&&d.scrollLeft!==p&&(a.current=u.clientX,n.current=!0,g=p,d.scrollLeft=p)}i(()=>{let p=e.current;p&&j(m)&&C(p,{scrollableElement:d,value:m,isVertical:!0}),p=t.current,p&&j(g)&&C(p,{scrollableElement:d,value:g,isVertical:!1})})}});return{onPointerDown:r,onPointerMove:f}},ce=(e,t)=>Object.keys(e).length===Object.keys(t).length&&!Object.entries(e).find(([n,a])=>a!==t[n]),ue=({scrollableRef:e,onScrollableStateChange:t=void 0})=>{const[n,a]=o.useState(void 0);o.useLayoutEffect(()=>{const r=e.current;r&&a({isLeftEdgeReached:r.scrollLeft===0,isRightEdgeReached:r.scrollLeft===r.scrollWidth-r.offsetWidth,isTopEdgeReached:r.scrollTop===0,isBottomEdgeReached:r.scrollTop===r.scrollHeight-r.offsetHeight})},[e]);const s=w(r=>{const f={isLeftEdgeReached:r.scrollLeft===0,isRightEdgeReached:r.scrollLeft===r.scrollWidth-r.offsetWidth,isTopEdgeReached:r.scrollTop===0,isBottomEdgeReached:r.scrollTop===r.scrollHeight-r.offsetHeight};(!n||!ce(n,f))&&a(f)}),i=w(r=>t?.(r));return o.useEffect(()=>{i(n)},[n,i]),[n,s]};function de({children:e,showThumbOnHover:t=!1,className:n=void 0,classNames:a=void 0,style:s=void 0,styles:i=void 0,onLeftEdgeReached:r=void 0,onRightEdgeReached:f=void 0,onTopEdgeReached:u=void 0,onBottomEdgeReached:d=void 0,onScrollableStateChange:l=void 0,suppressHandlers:m=!1,...g},p){const[h,c]=o.useState([!1,!1]),[T,y]=h,S=o.useRef(null),b=o.useRef(null),R=o.useRef(null),L=o.useMemo(()=>g.id??ne(),[g.id]),[D,$]=ue({scrollableRef:R,onScrollableStateChange:l});oe({scrollableRef:R,hScrollbarRef:b,vScrollbarRef:S,onResize(x){c([x.hThumbSize!==0,x.vThumbSize!==0])}});const O=o.useRef(!1),K=w(x=>{m||o.startTransition(()=>{$(x.currentTarget)}),g.onScroll?.(x)}),G=se({hScrollbarRef:b,vScrollbarRef:S,onScroll:K,onLeftEdgeReached:r,onRightEdgeReached:f,onTopEdgeReached:u,onBottomEdgeReached:d,suppressHandlers:m,ignoresScrollEvents:O}),J=ie({hScrollbarRef:b,vScrollbarRef:S,ignoresScrollEvents:O}),Q=le({scrollbarRef:b,scrollableRef:R,ignoresScrollEvents:O}),Z=ae({scrollbarRef:S,scrollableRef:R,ignoresScrollEvents:O}),N={hasHorizontalScrollbar:T,hasVerticalScrollbar:y,showThumbOnHover:t,...D};return v.jsx(ee,{children:v.jsxs("div",{className:P("scrollable",{"scrollable_has-horizontal-scrollbar":T,"scrollable_has-vertical-scrollbar":y,"scrollable_show-mouse-on-hover":t},I(a?.scrollable,N)),style:_(i?.scrollable,N),children:[v.jsx("div",{className:P("scrollable__content-wrapper",I(a?.contentWrapper,N)),style:_(i?.contentWrapper,N),children:v.jsx("div",{...g,id:L,className:P("scrollable__content",I(a?.content,N),n),style:{...s,..._(i?.content,N)},ref:re(p,R),"data-testid":"scrollable",...G,...J,children:v.jsx("div",{className:"scrollable__content-inner",children:typeof e=="function"?e(N):e})})}),v.jsx(M,{ref:S,isVertical:!0,"aria-controls":L,classNames:a,...Z}),v.jsx(M,{ref:b,"aria-controls":L,classNames:a,...Q}),v.jsx("div",{"data-testid":"extreme-point"})]})})}const q=o.memo(o.forwardRef(de));q.displayName="Scrollable";q.__docgenInfo={description:"Scrollable is a custom component made to handle scrolling with a custom scrollbar.\nThe scrolling functionality relies on the browser's native implementation, while the scrollbars are hidden (`scrollbar-width: none;` `::-webkit-scrollbar { width: 0; }`).\nScrollbars are implemented as separate programmatically controlled elements.\n\nThe component supports all properties of the HTML element that are passed to the inner element with the CSS overflow rule. For example, this allows configuring scrolling rules.\n\nUsing [additional properties](#on-left-edge-reached-props-anchor), the component can intercept events when the scrollable area reaches its top, bottom, left, or right edge.\n\nThe component supports multiple styling techniques:\n1. using CSS variables to support simple scrollbar styling. See available variables and default values below:\n - thumb variables:\n     - `--thumb-border: none;`\n     - `--thumb-border-radius: 3px;`\n     - `--thumb-background: #C7CED480;`\n     - `--thumb-size: 6px;`\n - scrollbar variables:\n     - `--scrollbar-background: none;`\n     - `--scrollbar-border: none;`\n     - `--scrollbar-border-radius: 0;`\n\n2. using [classNames api](#classnames-props-anchor) to support more complex styling\n\n3. using [styles api](#styles-props-anchor) to support more complex styling\n\n4. using component's internal classes to support more complex styling\n - `scrollable` - the wrapper element class containing the scrollable area and scrollbars, implemented as a dynamic grid.\n - `scrollable__content` - scrollable element class - uses CSS overflow property\n - `scrollable__scrollbar` - scrollbar element class\n - `scrollable__scrollbar_vertical` - vertical scrollbar modifier class\n - `scrollable__scrollbar_horizontal` - horizontal scrollbar modifier class\n - `scrollable__scrollbar__thumb` - thumb element class",methods:[],displayName:"Scrollable",props:{showThumbOnHover:{required:!1,tsType:{name:"boolean"},description:"show thumbs on mouse hover, effects only for pointing devices like a mouse",defaultValue:{value:"false",computed:!1}},onLeftEdgeReached:{required:!1,tsType:{name:"signature",type:"function",raw:"(event: UIEvent) => void",signature:{arguments:[{type:{name:"UIEvent"},name:"event"}],return:{name:"void"}}},description:`<a name="on-left-edge-reached-props-anchor"></a>
called when the scrollable area reaches its left edge`,defaultValue:{value:"undefined",computed:!0}},onRightEdgeReached:{required:!1,tsType:{name:"signature",type:"function",raw:"(event: UIEvent) => void",signature:{arguments:[{type:{name:"UIEvent"},name:"event"}],return:{name:"void"}}},description:"called when the scrollable area reaches its right edge",defaultValue:{value:"undefined",computed:!0}},onTopEdgeReached:{required:!1,tsType:{name:"signature",type:"function",raw:"(event: UIEvent) => void",signature:{arguments:[{type:{name:"UIEvent"},name:"event"}],return:{name:"void"}}},description:"called when the scrollable area reaches its top edge",defaultValue:{value:"undefined",computed:!0}},onBottomEdgeReached:{required:!1,tsType:{name:"signature",type:"function",raw:"(event: UIEvent) => void",signature:{arguments:[{type:{name:"UIEvent"},name:"event"}],return:{name:"void"}}},description:"called when the scrollable area reaches its bottom edge",defaultValue:{value:"undefined",computed:!0}},onScrollableStateChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(scrollableState: ScrollableStateType | undefined) => void",signature:{arguments:[{type:{name:"union",raw:"ScrollableStateType | undefined",elements:[{name:"signature",type:"object",raw:`{
  /**
   * Is the element scrolled to the top?
   * @type {?boolean} null - no vertical overflow, true - scrolled to the top edge
   */
  isTopEdgeReached: boolean;
  /**
   * Is the element scrolled to the bottom?
   * @type {?boolean} null - no vertical overflow, true - scrolled to the bottom edge
   */
  isBottomEdgeReached: boolean;
  /**
   * Is the element scrolled to the left?
   * @type {?boolean} null - no horizontal overflow, true - scrolled to the left edge
   */
  isLeftEdgeReached: boolean;
  /**
   * Is the element scrolled to the right?
   * @type {?boolean} null - no horizontal overflow, true - scrolled to the right edge
   */
  isRightEdgeReached: boolean;
}`,signature:{properties:[{key:"isTopEdgeReached",value:{name:"boolean",required:!0},description:`Is the element scrolled to the top?
@type {?boolean} null - no vertical overflow, true - scrolled to the top edge`},{key:"isBottomEdgeReached",value:{name:"boolean",required:!0},description:`Is the element scrolled to the bottom?
@type {?boolean} null - no vertical overflow, true - scrolled to the bottom edge`},{key:"isLeftEdgeReached",value:{name:"boolean",required:!0},description:`Is the element scrolled to the left?
@type {?boolean} null - no horizontal overflow, true - scrolled to the left edge`},{key:"isRightEdgeReached",value:{name:"boolean",required:!0},description:`Is the element scrolled to the right?
@type {?boolean} null - no horizontal overflow, true - scrolled to the right edge`}]}},{name:"undefined"}]},name:"scrollableState"}],return:{name:"void"}}},description:`called when component is mounted or its inner state is changed
@param {Object} scrollableState - component inner state
@param {boolean} scrollableState.isTopEdgeReached - Is the element scrolled to the top?
@param {boolean} scrollableState.isBottomEdgeReached - Is the element scrolled to the bottom?
@param {boolean} scrollableState.isLeftEdgeReached - Is the element scrolled to the left?
@param {boolean} scrollableState.isRightEdgeReached - Is the element scrolled to the right?`,defaultValue:{value:"undefined",computed:!0}},suppressHandlers:{required:!1,tsType:{name:"boolean"},description:"suppress handlers: `onLeftEdgeReached`, `onRightEdgeReached`, `onTopEdgeReached`, `onBottomEdgeReached`, `onScrollableStateChange`\n\nThis is useful, for instance, for temporarily disabling event handlers while dynamic content loads and a splash screen is displayed.\nIn this case, the splash screen's dimensions must not affect the scrolling behavior of the element content.\nThis property does not suppress native handlers (e.g., onScroll).",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"used to add class name to the HTML element with `overflow: auto`",defaultValue:{value:"undefined",computed:!0}},style:{required:!1,tsType:{name:"CSSProperties"},description:"used to add style to the HTML element with `overflow: auto`",defaultValue:{value:"undefined",computed:!0}},classNames:{required:!1,tsType:{name:"Partial",elements:[{name:"signature",type:"object",raw:`{
  /**
   * the wrapper element class containing the scrollable area and scrollbars, implemented as a dynamic grid.
   */
  scrollable: ClassNameStringOrFnType<ScrollablePayloadType>;
  /**
   * className for the container element that wraps the element with \`overflow: auto\`;
   * the element is designed to position child elements relative to the content area, excluding the scrollbars.
   */
  contentWrapper: ClassNameStringOrFnType<ScrollablePayloadType>;
  /**
   * className for element with \`overflow: auto\`
   */
  content: ClassNameStringOrFnType<ScrollablePayloadType>;
  /**
   * scrollbar element class
   */
  scrollbar: ClassNameStringOrFnType<{
    isVertical: boolean;
  }>;
  /**
   * thumb element class
   */
  thumb: ClassNameStringOrFnType<{
    isVertical: boolean;
  }>;
}`,signature:{properties:[{key:"scrollable",value:{name:"union",raw:`| ClassNameStringOrFnReturnType
| (
Payload extends undefined
  ? () => ClassNameStringOrFnReturnType
  : (payload: Payload) => ClassNameStringOrFnReturnType
)`,elements:[{name:"union",raw:"string | string[]",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}]},{name:"unknown"}],required:!0},description:"the wrapper element class containing the scrollable area and scrollbars, implemented as a dynamic grid."},{key:"contentWrapper",value:{name:"union",raw:`| ClassNameStringOrFnReturnType
| (
Payload extends undefined
  ? () => ClassNameStringOrFnReturnType
  : (payload: Payload) => ClassNameStringOrFnReturnType
)`,elements:[{name:"union",raw:"string | string[]",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}]},{name:"unknown"}],required:!0},description:"className for the container element that wraps the element with `overflow: auto`;\nthe element is designed to position child elements relative to the content area, excluding the scrollbars."},{key:"content",value:{name:"union",raw:`| ClassNameStringOrFnReturnType
| (
Payload extends undefined
  ? () => ClassNameStringOrFnReturnType
  : (payload: Payload) => ClassNameStringOrFnReturnType
)`,elements:[{name:"union",raw:"string | string[]",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}]},{name:"unknown"}],required:!0},description:"className for element with `overflow: auto`"},{key:"scrollbar",value:{name:"union",raw:`| ClassNameStringOrFnReturnType
| (
Payload extends undefined
  ? () => ClassNameStringOrFnReturnType
  : (payload: Payload) => ClassNameStringOrFnReturnType
)`,elements:[{name:"union",raw:"string | string[]",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}]},{name:"unknown"}],required:!0},description:"scrollbar element class"},{key:"thumb",value:{name:"union",raw:`| ClassNameStringOrFnReturnType
| (
Payload extends undefined
  ? () => ClassNameStringOrFnReturnType
  : (payload: Payload) => ClassNameStringOrFnReturnType
)`,elements:[{name:"union",raw:"string | string[]",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}]},{name:"unknown"}],required:!0},description:"thumb element class"}]}}],raw:`Partial<{
  /**
   * the wrapper element class containing the scrollable area and scrollbars, implemented as a dynamic grid.
   */
  scrollable: ClassNameStringOrFnType<ScrollablePayloadType>;
  /**
   * className for the container element that wraps the element with \`overflow: auto\`;
   * the element is designed to position child elements relative to the content area, excluding the scrollbars.
   */
  contentWrapper: ClassNameStringOrFnType<ScrollablePayloadType>;
  /**
   * className for element with \`overflow: auto\`
   */
  content: ClassNameStringOrFnType<ScrollablePayloadType>;
  /**
   * scrollbar element class
   */
  scrollbar: ClassNameStringOrFnType<{
    isVertical: boolean;
  }>;
  /**
   * thumb element class
   */
  thumb: ClassNameStringOrFnType<{
    isVertical: boolean;
  }>;
}>`},description:`<a name="classnames-props-anchor"></a>
A set of classes for styling the scrollbar area. The values for the classes can be a string or a function that takes the appropriate argument and returns a string.
@param {Object} classNames - classnames set
@param {string|Array<string>} classNames.scrollable the wrapper element classname containing the scrollable area and scrollbars, implemented as a dynamic grid.
@param {string|Array<string>} classNames.contentWrapper className for the container element that wraps the element with \`overflow: auto\`
@param {string|Array<string>} classNames.content className for element with \`overflow: auto\`
@param {string|Array<string>} classNames.scrollbar scrollbar element classname
@param {string|Array<string>} classNames.thumb thumb element classname`,defaultValue:{value:"undefined",computed:!0}},styles:{required:!1,tsType:{name:"Partial",elements:[{name:"signature",type:"object",raw:`{
  /**
   * the wrapper element styles containing the scrollable area and scrollbars, implemented as a dynamic grid.
   */
  scrollable: StylesOrFnType<ScrollablePayloadType>;
  /**
   * styles for the container element that wraps the element with \`overflow: auto\`;
   * the element is designed to position child elements relative to the content area, excluding the scrollbars.
   */
  contentWrapper: StylesOrFnType<ScrollablePayloadType>;
  /**
   * styles for element with \`overflow: auto\`
   */
  content: StylesOrFnType<ScrollablePayloadType>;
  /**
   * scrollbar element styles
   */
  scrollbar: StylesOrFnType<{
    isVertical: boolean;
  }>;
  /**
   * thumb element styles
   */
  thumb: StylesOrFnType<{
    isVertical: boolean;
  }>;
}`,signature:{properties:[{key:"scrollable",value:{name:"union",raw:`| CSSProperties
| (
Payload extends undefined
  ? () => CSSProperties
  : (payload: Payload) => CSSProperties
)`,elements:[{name:"CSSProperties"},{name:"unknown"}],required:!0},description:"the wrapper element styles containing the scrollable area and scrollbars, implemented as a dynamic grid."},{key:"contentWrapper",value:{name:"union",raw:`| CSSProperties
| (
Payload extends undefined
  ? () => CSSProperties
  : (payload: Payload) => CSSProperties
)`,elements:[{name:"CSSProperties"},{name:"unknown"}],required:!0},description:"styles for the container element that wraps the element with `overflow: auto`;\nthe element is designed to position child elements relative to the content area, excluding the scrollbars."},{key:"content",value:{name:"union",raw:`| CSSProperties
| (
Payload extends undefined
  ? () => CSSProperties
  : (payload: Payload) => CSSProperties
)`,elements:[{name:"CSSProperties"},{name:"unknown"}],required:!0},description:"styles for element with `overflow: auto`"},{key:"scrollbar",value:{name:"union",raw:`| CSSProperties
| (
Payload extends undefined
  ? () => CSSProperties
  : (payload: Payload) => CSSProperties
)`,elements:[{name:"CSSProperties"},{name:"unknown"}],required:!0},description:"scrollbar element styles"},{key:"thumb",value:{name:"union",raw:`| CSSProperties
| (
Payload extends undefined
  ? () => CSSProperties
  : (payload: Payload) => CSSProperties
)`,elements:[{name:"CSSProperties"},{name:"unknown"}],required:!0},description:"thumb element styles"}]}}],raw:`Partial<{
  /**
   * the wrapper element styles containing the scrollable area and scrollbars, implemented as a dynamic grid.
   */
  scrollable: StylesOrFnType<ScrollablePayloadType>;
  /**
   * styles for the container element that wraps the element with \`overflow: auto\`;
   * the element is designed to position child elements relative to the content area, excluding the scrollbars.
   */
  contentWrapper: StylesOrFnType<ScrollablePayloadType>;
  /**
   * styles for element with \`overflow: auto\`
   */
  content: StylesOrFnType<ScrollablePayloadType>;
  /**
   * scrollbar element styles
   */
  scrollbar: StylesOrFnType<{
    isVertical: boolean;
  }>;
  /**
   * thumb element styles
   */
  thumb: StylesOrFnType<{
    isVertical: boolean;
  }>;
}>`},description:`<a name="styles-props-anchor"></a>
A set of styles for styling scrollable component. The values for the classes can be a string or a function that takes the appropriate argument and returns a string.
@param {Object} styles - styles set
@param {string|Array<string>} styles.scrollable the wrapper element styles containing the scrollable area and scrollbars, implemented as a dynamic grid.
@param {string|Array<string>} styles.contentWrapper styles for the container element that wraps the element with \`overflow: auto\`
@param {string|Array<string>} styles.content styles for element with \`overflow: auto\`
@param {string|Array<string>} styles.scrollbar scrollbar element styles
@param {string|Array<string>} styles.thumb thumb element styles`,defaultValue:{value:"undefined",computed:!0}},children:{required:!0,tsType:{name:"union",raw:"ReactNode | ((payload: ScrollablePayloadType | undefined) => ReactNode)",elements:[{name:"ReactNode"},{name:"unknown"}]},description:`The content of the scrollable area.
@param {Object} payload - scrollable payload
@param {boolean} payload.isTopEdgeReached Is the element scrolled to the top?
@param {boolean} payload.isBottomEdgeReached Is the element scrolled to the bottom?
@param {boolean} payload.isLeftEdgeReached Is the element scrolled to the left?
@param {boolean} payload.isRightEdgeReached Is the element scrolled to the right?
@param {boolean} payload.hasHorizontalScrollbar Is there a horizontal scrollbar?
@param {boolean} payload.hasVerticalScrollbar Is there a vertical scrollbar?
@param {boolean} payload.showThumbOnHover show scrollbar on hover?`}}};function Y({align:e="vertical",className:t,renderItem:n,renderPlaceholder:a,loadItems:s,updaterKeys:i=[],...r}){const f=o.useRef(null),[u,d]=o.useState(!1),[l,m]=o.useState(()=>[]),[g,p]=o.useState(!1),[h,c]=o.useState(void 0),T=w(async()=>{p(!0);try{const b=await s({offset:l.length});m([...l,...b.items]),c(b.hasNext)}finally{p(!1)}});o.useEffect(()=>{u||(d(!0),T())},[u,T,d]),o.useEffect(()=>{m([]),c(!1),d(!1)},[...i]),o.useEffect(()=>{const b=f.current;if(g&&b)switch(e){case"vertical":b.scrollTop=b.scrollHeight;return;case"horizontal":b.scrollLeft=b.scrollWidth;return}},[g,e]);const y=o.useRef(!1),S=w(async b=>{if(!y.current)switch(!0){case(e==="vertical"&&b?.isBottomEdgeReached&&h!==!1):case(e==="horizontal"&&b?.isRightEdgeReached&&h!==!1):window.requestAnimationFrame(()=>{T().then(()=>{y.current=!1})}),y.current=!0;return}});return v.jsx(q,{...r,ref:f,className:P(t,"lazy-scrollbar"),onScrollableStateChange:S,suppressHandlers:g,children:v.jsxs("div",{className:P("lazy-scrollbar-items",{"lazy-scrollbar-items_horizontal":e==="horizontal","lazy-scrollbar-items_vertical":e==="vertical"}),children:[l.map((b,R)=>v.jsx("div",{children:n(b,R,l)},R)),l.length>0&&g&&v.jsx("div",{className:"lazy-scrollbar-placeholder",children:a(l)})]})})}const me=o.memo(Y);Y.__docgenInfo={description:"",methods:[],displayName:"LazyScrollable",props:{align:{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:"",defaultValue:{value:"'vertical'",computed:!1}},loadItems:{required:!0,tsType:{name:"signature",type:"function",raw:`(options: { offset: number }) => Promise<{
  hasNext: boolean;
  items: Item[];
}>`,signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ offset: number }",signature:{properties:[{key:"offset",value:{name:"number",required:!0}}]}},name:"options"}],return:{name:"Promise",elements:[{name:"signature",type:"object",raw:`{
  hasNext: boolean;
  items: Item[];
}`,signature:{properties:[{key:"hasNext",value:{name:"boolean",required:!0}},{key:"items",value:{name:"Array",elements:[{name:"Item"}],raw:"Item[]",required:!0}}]}}],raw:`Promise<{
  hasNext: boolean;
  items: Item[];
}>`}}},description:""},renderItem:{required:!0,tsType:{name:"signature",type:"function",raw:"(item: Item, index: number, items: Item[]) => ReactElement",signature:{arguments:[{type:{name:"Item"},name:"item"},{type:{name:"number"},name:"index"},{type:{name:"Array",elements:[{name:"Item"}],raw:"Item[]"},name:"items"}],return:{name:"ReactElement"}}},description:""},renderPlaceholder:{required:!0,tsType:{name:"signature",type:"function",raw:"(items: Item[]) => ReactElement",signature:{arguments:[{type:{name:"Array",elements:[{name:"Item"}],raw:"Item[]"},name:"items"}],return:{name:"ReactElement"}}},description:""},updaterKeys:{required:!1,tsType:{name:"Array",elements:[{name:"unknown"}],raw:"unknown[]"},description:"",defaultValue:{value:"[]",computed:!1}}}};const ge=Object.assign(q,{Lazy:me});function he(e,t,n=1){const a=Math.floor((t-e)/n)+1;return Array.from({length:a},(s,i)=>e+i*n)}const ye=(e,t,n=1)=>new Promise(a=>{setTimeout(()=>{a(he(e,t,n))},1e3)}),Se=(e,t)=>{const n=e.getAttribute(t);return n?parseFloat(n):0};export{ge as S,H as a,P as c,Se as g,be as i,ye as l,X as t};
