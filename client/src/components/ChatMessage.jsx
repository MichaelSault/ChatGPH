export function ChatMessage({ message }) {
    return (
        <div className="flex w-full justify-end">
            <div className="bg-muted rounded-3xl px-4 py-2.5 max-w-[80%] whitespace-pre-wrap wrap-break-word">
                {message}
            </div>
        </div>
    );
}