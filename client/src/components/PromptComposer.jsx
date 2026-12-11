import { useState } from "react";
import { InputGroup, InputGroupTextarea, InputGroupAddon, InputGroupButton } from "@/components/ui/input-group";

import { Plus, ArrowUp } from "lucide-react";

export function PromptComposer({ onSubmit }) {
    const [prompt, setPrompt] = useState("");

    function handleSubmit() {
        if (!prompt.trim()){
            return;
        }

        onSubmit(prompt);
        setPrompt("");
    }

    function handleKeyDown(event) {
        if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
            event.preventDefault();
            handleSubmit();
        }
    }

    return (
        <InputGroup className="w-full max-w-3xl rounded-3xl bg-muted p-2 shadow-sm">
            <InputGroupTextarea
                placeholder = "Ask Anything"
                value = {prompt}
                onChange = {(event) => setPrompt(event.target.value)}
                onKeyDown = {handleKeyDown}
                className = "min-h-12 max-h-48 resize-none px-3 py-2 text-base"
            />

            <InputGroupAddon align = "block-end">
                <InputGroupButton 
                    size = "icon-sm"
                    variant = "ghost"
                    className = "rounded-full"
                    aria-label = "Add attachment"
                >
                    <Plus />
                </InputGroupButton>

                <InputGroupButton
                    size="icon-sm"
                    variant="default"
                    className="ml-auto rounded-full"
                    disabled={!prompt.trim()}
                    onClick={handleSubmit}
                    aria-label="Send prompt"
                >
                    <ArrowUp />
                </InputGroupButton>
            </InputGroupAddon>
        </InputGroup>
    )
}