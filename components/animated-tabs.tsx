"use client"

import { type ReactNode, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

interface AnimatedTabsProps {
  tabs: {
    value: string
    label: string
    content: ReactNode
  }[]
  defaultValue?: string
  className?: string
}

export function AnimatedTabs({ tabs, defaultValue = tabs[0]?.value, className = "" }: AnimatedTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultValue)

  const tabVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.3,
        ease: "easeIn",
      },
    },
  }

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className={className}>
      <TabsList className="grid grid-cols-3 mb-6">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
            {activeTab === tab.value && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-600"
                layoutId="activeTab"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </TabsTrigger>
        ))}
      </TabsList>

      <AnimatePresence mode="wait">
        {tabs.map(
          (tab) =>
            activeTab === tab.value && (
              <TabsContent key={tab.value} value={tab.value} forceMount>
                <motion.div variants={tabVariants} initial="hidden" animate="visible" exit="exit">
                  {tab.content}
                </motion.div>
              </TabsContent>
            ),
        )}
      </AnimatePresence>
    </Tabs>
  )
}
