import { useState } from "react";
import { AppSidebar } from '@/components/AppSidebar'
import { PromptComposer } from '@/components/PromptComposer'

import {
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'


function App() {
  const [messages, setMessages] = useState([]);

  function handleNewMessage(message) {
    setMessages(previous => [...previous, message]);
  }

  console.log(messages);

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

        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4">
          <h1 className="text-3xl font-semibold">
            What can I help with?
          </h1>

          <PromptComposer onSubmit={handleNewMessage} />

        </div>

      </main>

    </SidebarProvider>
  )
}

export default App