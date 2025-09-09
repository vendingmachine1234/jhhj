import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import BookingSidebar from '../components/booking/BookingSidebar';
import AuthModal from '../components/auth/AuthModal';
import ChatWidget from '../components/chat/ChatWidget';
import type { UserRole, SearchCriteria, RoomInfo, ChatMessage, ClientView } from '../types';

interface ClientLayoutProps {
    children: React.ReactNode;
    onNavigate: (view: ClientView) => void;
    userRole: UserRole | null;
    userName: string | null;
    onLogin: (email: string) => void;
    onSignup: (name: string, email: string) => void;
    onLogout: () => void;
    onSwitchToAdmin: () => void;
    isBookingSidebarOpen: boolean;
    onToggleBookingSidebar: () => void;
    onHeaderBookNowClick: () => void;
    onSearch: (criteria: SearchCriteria) => void;
    isAuthModalOpen: boolean;
    onOpenAuthModal: () => void;
    onCloseAuthModal: () => void;
    onSelectRoom: (room: RoomInfo) => void;
    hasConfirmedBookings: boolean;
    userChat: ChatMessage[];
    onSendMessage: (text: string) => void;
    logoSrc: string;
    onLogoChange: (newLogo: string) => void;
}

const ClientLayout: React.FC<ClientLayoutProps> = ({
    children,
    onNavigate,
    userRole,
    userName,
    onLogin,
    onSignup,
    onLogout,
    onSwitchToAdmin,
    isBookingSidebarOpen,
    onToggleBookingSidebar,
    onHeaderBookNowClick,
    onSearch,
    isAuthModalOpen,
    onOpenAuthModal,
    onCloseAuthModal,
    onSelectRoom,
    hasConfirmedBookings,
    userChat,
    onSendMessage,
    logoSrc,
    onLogoChange
}) => {
    return (
        <div className="flex flex-col min-h-screen font-sans bg-gray-50">
            <Header
                onNavigate={onNavigate}
                userRole={userRole}
                userName={userName}
                onLogout={onLogout}
                onSwitchToAdmin={onSwitchToAdmin}
                onBookNowClick={onHeaderBookNowClick}
                onOpenAuthModal={onOpenAuthModal}
                onSelectRoom={onSelectRoom}
                hasConfirmedBookings={hasConfirmedBookings}
                logoSrc={logoSrc}
                onLogoChange={onLogoChange}
            />
            <main className="flex-grow">
                {children}
            </main>
            <Footer logoSrc={logoSrc} />
            <BookingSidebar 
                isOpen={isBookingSidebarOpen}
                onClose={onToggleBookingSidebar}
                onSearch={onSearch}
            />
            {isAuthModalOpen && <AuthModal onClose={onCloseAuthModal} onLogin={onLogin} onSignup={onSignup} />}
            <ChatWidget
                userRole={userRole}
                messages={userChat}
                onSendMessage={onSendMessage}
                onOpenAuthModal={onOpenAuthModal}
            />
        </div>
    );
};

export default ClientLayout;