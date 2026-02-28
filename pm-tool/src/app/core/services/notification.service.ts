import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as signalR from '@microsoft/signalr';
import { environment } from '../../../environments/environment';
import { Notification } from '../models/notification.model';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class NotificationService {
    private apiUrl = `${environment.apiUrl}/notifications`;
    private hubConnection: signalR.HubConnection | null = null;
    notifications = signal<Notification[]>([]);
    unreadCount = signal<number>(0);

    constructor(private http: HttpClient, private authService: AuthService) { }

    startConnection(): void {
        this.hubConnection = new signalR.HubConnectionBuilder()
            .withUrl(`${environment.hubUrl}/notificationHub`, {
                accessTokenFactory: () => this.authService.getToken() ?? ''
            })
            .withAutomaticReconnect()
            .build();

        this.hubConnection.on('ReceiveNotification', (notification: Notification) => {
            this.notifications.update(ns => [notification, ...ns]);
            this.unreadCount.update(c => c + 1);
        });

        this.hubConnection.start().catch(err => console.error('NotificationHub error:', err));
    }

    stopConnection(): void {
        this.hubConnection?.stop();
    }

    getNotifications(): Observable<Notification[]> {
        return this.http.get<Notification[]>(this.apiUrl);
    }

    markAsRead(id: string): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}/read`, {});
    }

    markAllAsRead(): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/read-all`, {});
    }

    deleteNotification(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
