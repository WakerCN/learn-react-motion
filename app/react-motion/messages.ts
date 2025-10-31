/**
 * @fileoverview 聊天消息类型与示例数据。
 */
/**
 * 聊天消息的数据结构。
 */
export type ChatMessage = {
  /** 唯一标识 */
  id: number;
  /** 气泡位置（left 浅灰，right 浅绿） */
  side: "left" | "right";
  /** 作者名 */
  author: string;
  /** 消息文本 */
  text: string;
};

/**
 * 问答式对话。
 * 右侧为“我的提问”，左侧为 Next.js 的回答。
 */
export const messages: ChatMessage[] = [
  { id: 1, side: "right", author: "You", text: "什么是 App Router？为什么比 Pages Router 更推荐？" },
  { id: 2, side: "left", author: "Next", text: "App Router 基于 React Server Components，支持嵌套布局、数据获取与 Streaming，提升性能与可维护性；Pages Router 仍可用，但新特性主要投入在 App Router。" },
  { id: 3, side: "right", author: "You", text: "RSC（服务器组件）到底带来什么？" },
  { id: 4, side: "left", author: "Next", text: "RSC 在服务端渲染且不打入浏览器 bundle，可显著减少前端体积；交互组件才需要在客户端并标注 'use client'。" },
  { id: 5, side: "right", author: "You", text: "那我什么时候要写 'use client'？" },
  { id: 6, side: "left", author: "Next", text: "当组件需要事件处理、状态、Effect 或使用仅在浏览器可用的 API 时，加上 'use client'，其子组件会变为客户端组件边界内。" },
  { id: 7, side: "right", author: "You", text: "数据获取怎么写更符合 App Router 的最佳实践？" },
  { id: 8, side: "left", author: "Next", text: "在服务端组件中直接使用原生 fetch，默认缓存，支持并发；禁用缓存可用 cache: 'no-store'。结合 revalidate 实现 ISR。" },
  { id: 9, side: "right", author: "You", text: "ISR 怎么配置？还能手动失效吗？" },
  { id: 10, side: "left", author: "Next", text: "在 fetch 传入 next: { revalidate: 秒 } 或在路由中导出 revalidate；手动失效可用 revalidatePath/revalidateTag。" },
  { id: 11, side: "right", author: "You", text: "动态路由参数 [id] / [...slug] 有什么区别？" },
  { id: 12, side: "left", author: "Next", text: "[id] 匹配单个段，[...slug] 捕获所有剩余段；可选参数 [[...slug]] 在无参数时也能匹配。" },
  { id: 13, side: "right", author: "You", text: "我该如何写 API？用 Route Handlers 吗？" },
  { id: 14, side: "left", author: "Next", text: "是的，在 app/xxx/route.ts 中导出 GET/POST 等处理函数；可选择 Node/Edge 运行时，适合同目录就近放置业务逻辑。" },
  { id: 15, side: "right", author: "You", text: "中间件能做什么？执行时机是什么？" },
  { id: 16, side: "left", author: "Next", text: "middleware.ts 在请求进入路由前运行，可做鉴权、国际化重定向、A/B 实验等；返回重写或重定向响应。" },
  { id: 17, side: "right", author: "You", text: "next/image 相比 <img> 的优势是什么？" },
  { id: 18, side: "left", author: "Next", text: "自动生成合适大小、懒加载、优化格式与解码，减少带宽且提升 LCP；配合 fill/priority 等属性优化首屏。" },
  { id: 19, side: "right", author: "You", text: "如何避免 FOUT/FOIT？next/font 怎么用？" },
  { id: 20, side: "left", author: "Next", text: "使用 next/font 加载 Google 或本地字体，字体作为静态资源内联，避免闪烁并可细粒度控制字重与子集。" },
  { id: 21, side: "right", author: "You", text: "动态导入怎么做按需加载？能控制 SSR 吗？" },
  { id: 22, side: "left", author: "Next", text: "使用 next/dynamic，可关闭 SSR 或仅在客户端加载；对重组件或仅客户端依赖组件很有用。" },
  { id: 23, side: "right", author: "You", text: "Edge Runtime 适合哪些场景？" },
  { id: 24, side: "left", author: "Next", text: "边缘计算启动快、冷启动小，适合鉴权、A/B、轻量 API、地理就近渲染；不适合长时间 CPU 密集任务。" },
  { id: 25, side: "right", author: "You", text: "错误页与加载态如何配置？" },
  { id: 26, side: "left", author: "Next", text: "在路由段下添加 error.tsx 和 loading.tsx；结合 Suspense/Streaming 让分块加载与错误隔离更友好。" },
  { id: 27, side: "right", author: "You", text: "Link 预取是怎么工作的？能关闭吗？" },
  { id: 28, side: "left", author: "Next", text: "Link 在链接进入视口时会预取，显著提升跳转速度；可通过 prefetch={{false}} 或禁用全局预取。" },
  { id: 29, side: "right", author: "You", text: "部署有什么建议？自托管可以吗？" },
  { id: 30, side: "left", author: "Next", text: "推荐 Vercel 一键部署并享受边缘能力；也可用 next build && next start 自托管（Node 运行时），注意环境变量与缓存。" },
];


