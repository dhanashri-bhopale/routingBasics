import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../model/posts';

@Component({
  selector: 'app-posts-card',
  templateUrl: './posts-card.component.html',
  styleUrls: ['./posts-card.component.scss']
})
export class PostsCardComponent implements OnInit {
@Input() post !: Ipost
  constructor() { }

  ngOnInit(): void {
  }

}
