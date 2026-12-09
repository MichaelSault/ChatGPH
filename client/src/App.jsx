import { AppSidebar } from '@/components/AppSidebar'

import {
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'

function App() {
  return (
    <SidebarProvider>

      <AppSidebar />

      <main className="flex min-w-0 flex-1 flex-col">

        <header className="flex h-14 items-center gap-2 px-4">
          <SidebarTrigger />
          <span className="text-lg font-medium">
            ChatGPH
          </span>
        </header>

        <div className="flex flex-1 items-center justify-center">
          <h1 className="text-3xl font-semibold">
            What can I help with?
          </h1>
        </div>

      </main>

    </SidebarProvider>
  )
}

export default App