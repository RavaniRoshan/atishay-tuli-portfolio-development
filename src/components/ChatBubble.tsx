import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  side: "visitor" | "owner";
  children: ReactNode;
  index?: number;
};

export function ChatBubble({ side, children, index = 0 }: Props) {
  const isVisitor = side === "visitor";
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`flex ${isVisitor ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] sm:max-w-[70%] px-4 py-2.5 text-sm leading-relaxed shadow-lg shadow-black/20 ${
          isVisitor
            ? "bg-blue-600 text-white rounded-2xl rounded-tr-sm"
            : "bg-zinc-800 text-zinc-100 rounded-2xl rounded-tl-sm"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}
