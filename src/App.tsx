import { OrdersPage } from '@/components/orders'
import { SchedulerLogsPage } from '@/components/scheduler-logs'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useState } from 'react'

function App() {
  const [section, setSection] = useState<'orders' | 'scheduler'>('orders')

  return (
    <Tabs
      value={section}
      onValueChange={(value) => {
        if (value === 'orders' || value === 'scheduler') setSection(value)
      }}
      className="min-h-svh"
    >
      <div className="fixed inset-x-0 top-0 z-40 border-b border-border/40 bg-background/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_0_4px_oklch(0.58_0.2_280/15%)]" />
            <span className="text-sm font-semibold tracking-tight">
              OrderFlow
            </span>
          </div>
          <TabsList className="h-10 rounded-xl bg-muted/60 p-1">
            <TabsTrigger
              value="orders"
              className="rounded-lg px-4 data-active:bg-background data-active:shadow-sm"
            >
              Orders
            </TabsTrigger>
            <TabsTrigger
              value="scheduler"
              className="rounded-lg px-4 data-active:bg-background data-active:shadow-sm"
            >
              Scheduler logs
            </TabsTrigger>
          </TabsList>
        </div>
      </div>

      <div className="pt-16">
        <TabsContent value="orders" className="mt-0">
          <OrdersPage />
        </TabsContent>
        <TabsContent value="scheduler" className="mt-0">
          <SchedulerLogsPage />
        </TabsContent>
      </div>
    </Tabs>
  )
}

export default App
