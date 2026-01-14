import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from '../model/posts';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  constructor(
    private _httpClient : HttpClient
  ) { }

  BASE_URL : string = environment.BASE_URL
  POST_URL : string = `${this.BASE_URL}/posts`

  fetchPosts(): Observable<Ipost[]>{
    return this._httpClient.get<Ipost[]>(this.POST_URL)
  }
}
