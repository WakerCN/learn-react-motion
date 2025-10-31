"use client";

/**
 * 本页面实现一个简单的“聊天窗口”示例。
 * - 左侧气泡：浅灰（系统/讲解者）
 * - 右侧气泡：浅绿（学习者/提问者）
 * - 使用 MUI 与 Framer Motion，保持结构简洁与可读性
 */

import * as React from "react";
import { Avatar, Box, Paper, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { messages } from "./messages";

/** 聊天消息数据已抽离至 ./messages */

/**
 * 左右气泡的基础样式。
 * left: 浅灰；right: 浅绿（Material Green 50 ~ 100）。
 */
const bubbleStyles = {
  left: {
    bg: "#f5f5f5",
    color: "#111",
    alignItems: "flex-start" as const,
  },
  right: {
    bg: "#e8f5e9",
    color: "#111",
    alignItems: "flex-end" as const,
  },
};

export default function Page() {
  /**
   * 滚动容器引用：作为 Framer Motion 的 viewport root，使入场动画在容器内滚动时触发
   */
  const scrollRef = React.useRef<HTMLDivElement | null>(null);

  return (
    // 使用全宽全高容器，占满 layout 中的 main（其已占满视口高度减去 Header）
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", p: 2 }}>
      {/* 标题区 */}
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Next.js 知识点对话示例
      </Typography>

      {/* 聊天窗口：占满剩余空间，允许滚动 */}
      <Paper elevation={0} sx={{ p: 2, flex: 1, overflowY: "auto",  borderRadius: 2 }} ref={scrollRef}>
        {/* 居中容器：宽度为 60%，左右各留白 20% */}
        <Box sx={{ width: "60%", mx: "auto" }}>
          <Stack spacing={3}>
          {messages.map((msg) => {
            const conf = bubbleStyles[msg.side];
            const initial = msg.author.charAt(0).toUpperCase();

            /** 入场动画配置：元素进入滚动容器视口时淡入上浮 */
            const initialAnim = { opacity: 0, y: 12, x: msg.side === "left" ? -8 : 8, scale: 0.98 };
            const visibleAnim = { opacity: 1, y: 0, x: 0, scale: 1 };

            return (
              <motion.div
                key={msg.id}
                initial={initialAnim}
                whileInView={visibleAnim}
                viewport={{ amount: 0.6, root: scrollRef }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                style={{ display: "flex", justifyContent: msg.side === "left" ? "flex-start" : "flex-end" }}
              >
                <Stack direction={msg.side === "left" ? "row" : "row-reverse"} spacing={1} alignItems="flex-end" maxWidth="85%">
                  {/* 头像：使用作者名首字母，保持简洁 */}
                  <Avatar sx={{ bgcolor: msg.side === "left" ? "grey.300" : "success.light", color: "#111", width: 40, height: 40, fontSize: 16 }}>
                    {initial}
                  </Avatar>

                  {/* 气泡：左右背景色不同，圆角与内边距保证可读性 */}
                  <Paper
                    elevation={0}
                    sx={{
                      px: 1.5,
                      py: 1,
                      bgcolor: conf.bg,
                      color: conf.color,
                      borderRadius: 2,
                      borderTopLeftRadius: msg.side === "left" ? 4 : 2,
                      borderTopRightRadius: msg.side === "right" ? 4 : 2,
                    }}
                  >
                    {/* 放大聊天文字尺寸 */}
                    <Typography variant="body1" sx={{ whiteSpace: "pre-wrap", fontSize: "1.1rem" }}>{msg.text}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {msg.author}
                    </Typography>
                  </Paper>
                </Stack>
              </motion.div>
            );
          })}
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}