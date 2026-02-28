import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as signalR from '@microsoft/signalr';
import { environment } from '../../../environments/environment';
import { Message, SendMessageRequest, Conversation, Thread } from '../models/message.model';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class MessageService {
    private apiUrl = `${environment.apiUrl}/messages`;
    private hubConnection: signalR.HubConnection | null = null;
    messages = signal<Message[]>([]);
    unreadCount = signal<number>(0);

    constructor(private http: HttpClient, private authService: AuthService) { }

    startConnection(): void {
        this.hubConnection = new signalR.HubConnectionBuilder()
            .withUrl(`${environment.hubUrl}/messageHub`, {
                accessTokenFactory: () => this.authService.getToken() ?? ''
            })
            .withAutomaticReconnect()
            .build();

        this.hubConnection.on('ReceiveMessage', (message: Message) => {
            this.messages.update(msgs => [...msgs, message]);
            this.unreadCount.update(c => c + 1);
        });

        this.hubConnection.start().catch(err => console.error('MessageHub error:', err));
    }

    stopConnection(): void {
        this.hubConnection?.stop();
    }

    getConversations(): Observable<Conversation[]> {
        return this.http.get<Conversation[]>(`${this.apiUrl}/conversations`);
    }

    getDirectMessages(userId: string): Observable<Message[]> {
        return this.http.get<Message[]>(`${this.apiUrl}/direct/${userId}`);
    }

    sendMessage(request: SendMessageRequest): Observable<Message> {
        return this.http.post<Message>(this.apiUrl, request);
    }

    getProjectThreads(projectId: string): Observable<Thread[]> {
        return this.http.get<Thread[]>(`${environment.apiUrl}/projects/${projectId}/threads`);
    }

    getThreadMessages(threadId: string): Observable<Message[]> {
        return this.http.get<Message[]>(`${this.apiUrl}/thread/${threadId}`);
    }

    markAsRead(messageId: string): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${messageId}/read`, {});
    }
}
