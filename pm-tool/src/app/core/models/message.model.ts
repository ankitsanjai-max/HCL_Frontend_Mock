import { User } from './user.model';

export interface Message {
    id: string;
    senderId: string;
    sender?: User;
    receiverId?: string;
    projectId?: string;
    threadId?: string;
    content: string;
    isRead: boolean;
    createdAt: string;
    messageType: 'direct' | 'group';
}

export interface Thread {
    id: string;
    projectId: string;
    title: string;
    createdById: string;
    createdBy?: User;
    messageCount: number;
    lastMessage?: Message;
    createdAt: string;
    updatedAt: string;
}

export interface SendMessageRequest {
    receiverId?: string;
    projectId?: string;
    threadId?: string;
    content: string;
    messageType: 'direct' | 'group';
}

export interface Conversation {
    userId: string;
    user: User;
    lastMessage?: Message;
    unreadCount: number;
}
