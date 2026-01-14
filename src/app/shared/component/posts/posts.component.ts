import { Component, OnInit } from '@angular/core';
import { PostsService } from '../../services/posts.service';
import { Ipost } from '../../model/posts';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.scss']
})
export class PostsComponent implements OnInit {
  postsData : Ipost[] = []
  constructor(
    private _postService : PostsService
  ) { }

  ngOnInit(): void {
    this._postService.fetchPosts()
    .subscribe({
      next : res => {
        this.postsData = res
      },
      error : err => {
        console.log(err)
      }
    })
  }

}
