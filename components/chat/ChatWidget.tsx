import React, { useState, useRef, useEffect } from 'react';
import type { UserRole, ChatMessage } from '../../types';
import { XMarkIcon, PaperAirplaneIcon, ChatIcon } from '../icons';

interface ChatWidgetProps {
    userRole: UserRole | null;
    messages: ChatMessage[];
    onSendMessage: (text: string) => void;
    onOpenAuthModal: () => void;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ userRole, messages, onSendMessage, onOpenAuthModal }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputText.trim() && userRole) {
            onSendMessage(inputText);
            setInputText('');
        }
    };
    
    const toggleChat = () => setIsOpen(prev => !prev);

    return (
        <>
            <button
                onClick={toggleChat}
                className="fixed bottom-6 right-6 bg-primary text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center hover:bg-primary-dark transition-transform hover:scale-110"
                aria-label="Open chat"
            >
                {isOpen ? <XMarkIcon className="w-8 h-8"/> : <ChatIcon className="w-8 h-8" />}
            </button>
            
            <div className={`fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-lg shadow-2xl transition-all duration-300 ease-in-out z-50 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                <div className="flex flex-col h-[60vh] max-h-[600px]">
                    <header className="bg-primary text-white p-4 rounded-t-lg flex justify-between items-center">
                        <h3 className="font-bold text-lg">Help Assistant</h3>
                        <button onClick={toggleChat} aria-label="Close chat"><XMarkIcon className="w-6 h-6"/></button>
                    </header>
                    
                    <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex mb-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs px-4 py-2 rounded-xl ${msg.sender === 'user' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-800'}`}>
                                    <p className="text-sm">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    <footer className="p-4 border-t">
                        {userRole ? (
                             <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    placeholder="Type a message..."
                                    className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                                    aria-label="Chat input"
                                />
                                <button type="submit" className="bg-primary text-white p-3 rounded-full hover:bg-primary-dark transition-colors disabled:opacity-50" disabled={!inputText.trim()} aria-label="Send message">
                                    <PaperAirplaneIcon className="w-5 h-5" />
                                </button>
                            </form>
                        ) : (
                            <div className="text-center">
                                <p className="text-gray-600 text-sm mb-2">Please sign in to start chatting.</p>
                                <button onClick={onOpenAuthModal} className="bg-primary text-white font-semibold py-2 px-5 rounded-md hover:bg-primary-dark transition-colors">
                                    Sign In
                                </button>
                            </div>
                        )}
                    </footer>
                </div>
            </div>
        </>
    );
};

export default ChatWidget;
