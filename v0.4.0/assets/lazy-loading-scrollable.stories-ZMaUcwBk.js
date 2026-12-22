import{j as s}from"./jsx-runtime-u17CrQMm.js";import{c as g}from"./emotion-css.esm-D51XB6Mv.js";import{S as y,l as u}from"./utils-CfgW47El.js";import"./iframe-CIsOs9xf.js";import"./preload-helper-PPVm8Dsz.js";const{expect:t,waitFor:l,fireEvent:d,fn:r}=__STORYBOOK_MODULE_TEST__,v={title:"Examples/LazyLoading",component:y.Lazy,args:{showThumbOnHover:!1},argTypes:{showThumbOnHover:{options:[!1,!0],control:{type:"radio"}}},parameters:{controls:{exclude:["children","className","style"]}}},h={horizontalItem:g`
    height: 100px;
    line-height: 100px;
    width: 200px;
    text-align: center;
    border: 1px solid #cccccc;
    flex-shrink: 0;
  `,verticalItem:g`
    height: 100px;
    line-height: 100px;
    width: 100%;
    text-align: center;
    border: 1px solid #cccccc;
    box-sizing: border-box;
    flex-shrink: 0;
  `},c={args:{styles:{scrollable:{width:1e3,margin:"0 auto"}},loadItems:r(),renderItem:r(),renderPlaceholder:r(),onLeftEdgeReached:r(),onRightEdgeReached:r()},render:function(e){return s.jsx(y.Lazy,{...e,align:"horizontal",loadItems:async({offset:n})=>{const a=await u(n+1,n+10);return{items:a,hasNext:a.length<1e3}},renderItem:n=>s.jsx("div",{className:h.horizontalItem,children:n}),renderPlaceholder:()=>s.jsx("div",{className:h.horizontalItem,children:"loading..."})})},async play({step:o}){await o("has horizontal scrollbars",async({canvas:e})=>{await l(()=>{t(e.queryByRole("scrollbar",{name:"vertical scrollbar"})).not.toBeInTheDocument(),t(e.queryByRole("scrollbar",{name:"horizontal scrollbar"})).toBeInTheDocument()})}),await o("scroll content horizontally using mouse wheel",async({canvas:e,args:n})=>{const a=e.getByTestId("scrollable");await t(a).toBeInTheDocument();const m=a.scrollWidth-a.offsetWidth;await d.scroll(a,{target:{scrollLeft:m}}),await l(async()=>{await t(n.onRightEdgeReached).toHaveBeenCalled(),await t(e.queryByText("loading...")).toBeInTheDocument()}),await l(async()=>{await t(e.queryByText("loading...")).not.toBeInTheDocument()}),await d.scroll(a,{target:{scrollLeft:0}}),await l(async()=>{await t(n.onLeftEdgeReached).toHaveBeenCalled()})})}},i={args:{...c.args,styles:{scrollable:{width:300,height:300}},onTopEdgeReached:r(),onBottomEdgeReached:r()},render:function(e){return s.jsx(y.Lazy,{...e,align:"vertical",loadItems:async({offset:n})=>{const a=await u(n+1,n+10);return{items:a,hasNext:a.length<1e3}},renderItem:n=>s.jsx("div",{className:h.verticalItem,children:n}),renderPlaceholder:()=>s.jsx("div",{className:h.verticalItem,children:"loading..."})})},async play({step:o}){await o("has vertical scrollbar",async({canvas:e})=>{await l(()=>{t(e.queryByRole("scrollbar",{name:"vertical scrollbar"})).toBeInTheDocument(),t(e.queryByRole("scrollbar",{name:"horizontal scrollbar"})).not.toBeInTheDocument()})}),await o("scrolls content vertically using mouse wheel",async({canvas:e,args:n})=>{const a=e.getByTestId("scrollable"),m=e.getByRole("scrollbar",{name:"vertical scrollbar"});await t(a).toBeInTheDocument(),await t(m).toBeInTheDocument();const w=a.scrollHeight-a.offsetHeight;await d.scroll(a,{target:{scrollTop:w}}),await l(async()=>{await t(n.onBottomEdgeReached).toHaveBeenCalled(),await t(e.queryByText("loading...")).toBeInTheDocument()}),await l(async()=>{await t(e.queryByText("loading...")).not.toBeInTheDocument()}),await d.scroll(a,{target:{scrollTop:0}}),await l(async()=>{await t(n.onTopEdgeReached).toHaveBeenCalled()})})}},T=["LazyHorizontalScrollable","LazyVerticalScrollable"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    styles: {
      scrollable: {
        width: 1000,
        margin: '0 auto'
      }
    },
    loadItems: fn(),
    renderItem: fn(),
    renderPlaceholder: fn(),
    onLeftEdgeReached: fn(),
    onRightEdgeReached: fn()
  },
  render: function Render(args) {
    return <Scrollable.Lazy {...args} align="horizontal" loadItems={async ({
      offset
    }) => {
      const items = await loadRange(offset + 1, offset + 10);
      return {
        items,
        hasNext: items.length < 1_000
      };
    }} renderItem={(item: number) => {
      return <div className={lazyScrollableCls.horizontalItem}>
              {item}
            </div>;
    }} renderPlaceholder={() => {
      return <div className={lazyScrollableCls.horizontalItem}>
              loading...
            </div>;
    }} />;
  },
  async play({
    step
  }) {
    await step('has horizontal scrollbars', async ({
      canvas
    }) => {
      await waitFor(() => {
        expect(canvas.queryByRole('scrollbar', {
          name: 'vertical scrollbar'
        })).not.toBeInTheDocument();
        expect(canvas.queryByRole('scrollbar', {
          name: 'horizontal scrollbar'
        })).toBeInTheDocument();
      });
    });
    await step('scroll content horizontally using mouse wheel', async ({
      canvas,
      args
    }) => {
      const scrollable = canvas.getByTestId('scrollable');
      await expect(scrollable).toBeInTheDocument();
      const scrollLeft = scrollable.scrollWidth - scrollable.offsetWidth;
      await fireEvent.scroll(scrollable, {
        target: {
          scrollLeft
        }
      });
      await waitFor(async () => {
        await expect(args.onRightEdgeReached).toHaveBeenCalled();
        await expect(canvas.queryByText('loading...')).toBeInTheDocument();
      });

      // waiting for the next items to load
      await waitFor(async () => {
        await expect(canvas.queryByText('loading...')).not.toBeInTheDocument();
      });
      await fireEvent.scroll(scrollable, {
        target: {
          scrollLeft: 0
        }
      });
      await waitFor(async () => {
        await expect(args.onLeftEdgeReached).toHaveBeenCalled();
      });
    });
  }
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    ...LazyHorizontalScrollable.args,
    styles: {
      scrollable: {
        width: 300,
        height: 300
      }
    },
    onTopEdgeReached: fn(),
    onBottomEdgeReached: fn()
  },
  render: function Render(args) {
    return <Scrollable.Lazy {...args} align="vertical" loadItems={async ({
      offset
    }) => {
      const items = await loadRange(offset + 1, offset + 10);
      return {
        items,
        hasNext: items.length < 1_000
      };
    }} renderItem={(item: number) => {
      return <div className={lazyScrollableCls.verticalItem}>
              {item}
            </div>;
    }} renderPlaceholder={() => {
      return <div className={lazyScrollableCls.verticalItem}>
              loading...
            </div>;
    }} />;
  },
  async play({
    step
  }) {
    await step('has vertical scrollbar', async ({
      canvas
    }) => {
      await waitFor(() => {
        expect(canvas.queryByRole('scrollbar', {
          name: 'vertical scrollbar'
        })).toBeInTheDocument();
        expect(canvas.queryByRole('scrollbar', {
          name: 'horizontal scrollbar'
        })).not.toBeInTheDocument();
      });
    });
    await step('scrolls content vertically using mouse wheel', async ({
      canvas,
      args
    }) => {
      const scrollable = canvas.getByTestId('scrollable');
      const scrollbarByY = canvas.getByRole('scrollbar', {
        name: 'vertical scrollbar'
      })!;
      await expect(scrollable).toBeInTheDocument();
      await expect(scrollbarByY).toBeInTheDocument();
      const scrollTop = scrollable.scrollHeight - scrollable.offsetHeight;
      await fireEvent.scroll(scrollable, {
        target: {
          scrollTop
        }
      });
      await waitFor(async () => {
        await expect(args.onBottomEdgeReached).toHaveBeenCalled();
        await expect(canvas.queryByText('loading...')).toBeInTheDocument();
      });

      // waiting for the next items to load
      await waitFor(async () => {
        await expect(canvas.queryByText('loading...')).not.toBeInTheDocument();
      });
      await fireEvent.scroll(scrollable, {
        target: {
          scrollTop: 0
        }
      });
      await waitFor(async () => {
        await expect(args.onTopEdgeReached).toHaveBeenCalled();
      });
    });
  }
}`,...i.parameters?.docs?.source}}};export{c as LazyHorizontalScrollable,i as LazyVerticalScrollable,T as __namedExportsOrder,v as default};
