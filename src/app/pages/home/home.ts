import { Component } from '@angular/core';
import { Banner } from '../../components/banner/banner';
import { NewsCollage } from '../../components/news-collage/news-collage';

@Component({
  selector: 'app-home',
  imports: [Banner, NewsCollage],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  ngOnInit(): void {
    console.log(" one");

  }

}
