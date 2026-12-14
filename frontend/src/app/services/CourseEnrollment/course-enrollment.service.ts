import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CourseEnrollmentResponse } from '../../models/CourseEnrollmentResponse/CourseEnrollmentResponse';

@Injectable({
  providedIn: 'root'
})
export class CourseEnrollmentService {

  baseUrl = environment.app.baseUrl;

  constructor(private http: HttpClient) {}

  getAllCourseEnrollments(): Observable<CourseEnrollmentResponse[]> {
    return this.http.get<CourseEnrollmentResponse[]>(
      `${this.baseUrl}/api/course-enrollments`
    );
  }
}
