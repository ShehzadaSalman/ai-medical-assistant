import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { Send, ArrowLeft, Bot, User, Stethoscope } from "lucide-react";

function CaseChat() {
  const { id } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const [caseDetails, setCaseDetails] = useState(null);

  useEffect(() => {
    fetchCaseDetails();
  }, [id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const fetchCaseDetails = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch(`/api/cases/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setCaseDetails(data.case);
      setMessages(data.messages);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const token = localStorage.getItem("token");
    const tempMessage = {
      sender: "doctor",
      content: newMessage,
      id: Date.now(),
    };
    setMessages((prev) => [...prev, tempMessage]);
    setNewMessage("");
    setLoading(true);

    try {
      const res = await fetch(`/api/cases/${id}/message`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content: tempMessage.content }),
      });

      if (res.ok) {
        // Refresh to get AI response
        fetchCaseDetails();
      }
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!caseDetails)
    return <div className="container py-8 text-center">Loading...</div>;

  return (
    <div className="container py-6 h-[calc(100vh-80px)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
        <div className="flex items-center gap-4">
          <Link
            to={`/patients/${caseDetails.patient_id}`}
            className="btn btn-ghost !p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft size={24} />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-text flex items-center gap-2">
              {caseDetails.title}
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  caseDetails.status === "Open"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {caseDetails.status}
              </span>
            </h1>
            <p className="text-sm text-muted flex items-center gap-1">
              <Stethoscope size={14} /> Diagnosis Session
            </p>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-2 mb-4 space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id || msg.created_at}
            className={`flex gap-4 max-w-[85%] ${
              msg.sender === "doctor"
                ? "self-end ml-auto flex-row-reverse"
                : "self-start mr-auto"
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm flex-shrink-0 ${
                msg.sender === "doctor"
                  ? "bg-primary text-white"
                  : "bg-white border border-gray-200 text-primary"
              }`}
            >
              {msg.sender === "doctor" ? <User size={18} /> : <Bot size={18} />}
            </div>

            <div
              className={`p-4 rounded-2xl mb-2 shadow-sm ${
                msg.sender === "doctor"
                  ? "bg-primary text-white rounded-tr-sm"
                  : msg.is_treatment_plan
                  ? "bg-green-50 border border-green-100 text-gray-800 rounded-tl-sm"
                  : "bg-white border border-gray-100 text-gray-800 rounded-tl-sm"
              }`}
            >
              {msg?.is_treatment_plan ? (
                <div className="text-xs font-bold text-green-700 mb-2 uppercase tracking-wider">
                  ✓ Treatment Plan Recommended
                </div>
              ) : (
                ""
              )}
              <p className="whitespace-pre-wrap text-[15px] leading-relaxed">
                {msg.content}
              </p>
              <div
                className={`text-[10px] mt-2 font-medium opacity-70 ${
                  msg.sender === "doctor" ? "text-white" : "text-gray-400"
                }`}
              >
                {msg.created_at
                  ? new Date(msg.created_at).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Just now"}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-4 self-start max-w-[85%]">
            <div className="w-10 h-10 rounded-full bg-white border border-gray-200 text-primary flex items-center justify-center flex-shrink-0 shadow-sm">
              <Bot size={18} />
            </div>
            <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1.5">
              <div
                className="w-2 h-2 bg-primary/40 rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-primary/40 rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-primary/40 rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              ></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white p-2 rounded-full border border-gray-200 shadow-lg flex items-center gap-2 sticky bottom-4">
        <input
          className="flex-1 bg-transparent border-none focus:ring-0 px-6 py-3 text-base outline-none"
          placeholder="Type symptoms, observations, or questions..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          disabled={loading}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage(e)}
        />
        <button
          onClick={handleSendMessage}
          className="btn btn-primary w-12 h-12 !p-0 rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-transform shadow-md"
          disabled={loading || !newMessage.trim()}
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}

export default CaseChat;
