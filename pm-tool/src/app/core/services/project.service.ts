import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Project, CreateProjectRequest, UpdateProjectRequest } from '../models/project.model';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
    private apiUrl = `${environment.apiUrl}/projects`;

    constructor(private http: HttpClient) { }

    getProjects(): Observable<Project[]> {
        return this.http.get<Project[]>(this.apiUrl);
    }

    getProject(id: string): Observable<Project> {
        return this.http.get<Project>(`${this.apiUrl}/${id}`);
    }

    createProject(request: CreateProjectRequest): Observable<Project> {
        return this.http.post<Project>(this.apiUrl, request);
    }

    updateProject(id: string, request: UpdateProjectRequest): Observable<Project> {
        return this.http.put<Project>(`${this.apiUrl}/${id}`, request);
    }

    deleteProject(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    getProjectMembers(id: string): Observable<User[]> {
        return this.http.get<User[]>(`${this.apiUrl}/${id}/members`);
    }

    addMember(projectId: string, userId: string): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/${projectId}/members`, { userId });
    }

    removeMember(projectId: string, userId: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${projectId}/members/${userId}`);
    }
}
