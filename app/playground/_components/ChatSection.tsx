import React from "react";
import { Messages } from "../[projectId]/page";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

type props = {
  messages: Messages[];
  onSend: (input: string) => void;
  loading?: boolean;
};

function ChatSection({ messages, onSend, loading }: props) {
  const [input, setInput] = React.useState<string>("");

  const handleSend = () => {
    if (input.trim() === "") return;
    // send message to api
    onSend(input);
    setInput("");
  };

  return (
    <div className="w-96 shadow h-[92vh] p-4 flex flex-col">
      <div className="flex-1 overflow-y-auto p-4 space-y-3 flex-col">
        {messages.length === 0 ? (
          <p>No Messages Yet</p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.role == "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`p-2 rounded-lg max-w-[80%] ${
                  msg.role === "user"
                    ? "bg-gray-100 text-black"
                    : "bg-gray-300 text-black"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex justify-center items-center p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-b-zinc-800"></div>
            <span className="ml-2 text-zinc-800">
              Thinking... working on your request
            </span>
          </div>
        )}
      </div>

      <div className="p-3 border-t flex items-center gap-2">
        <textarea
          value={input}
          placeholder="Describe your website design idea"
          className="flex-1 resize-none border rounded-lg px-3 py-2 focus:outline-none focus:ring-2"
          onChange={(e) => setInput(e.target.value)}
        />
        <Button onClick={handleSend}>
          <ArrowUp />
        </Button>
      </div>
    </div>
  );
}

export default ChatSection;
