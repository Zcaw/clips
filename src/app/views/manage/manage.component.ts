import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { ClipService } from '../../services/clip.service';
import { IClip } from '../../models/clip.model';

@Component({
  selector: 'app-manage',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './manage.component.html',
  styleUrl: './manage.component.css'
})
export class ManageComponent implements OnInit {
  router = inject(Router);
  route = inject(ActivatedRoute);
  clipService = inject(ClipService);

  videoOrder = signal('1');
  clips = signal<IClip[]>([]);

  async ngOnInit(){
    this.route.queryParams.subscribe((params: Params) => {
      this.videoOrder.set(params['sort'] === '2' ? '2' : '1');
    });

    const results = await this.clipService.getUserClips();

    results.forEach((document) => {
      const data = document.data();
      this.clips.set([
        ...this.clips(),
        {
          docID: document.id,
          uid: data['uid'],
          displayName: data['displayName'],
          title: data['title'],
          timestamp: data['timestamp'],
          fileName: data['fileName'],
          clipURL: data['clipURL'],
        }
      ]);
    })

  }

  sort(event: Event) {
    const { value } = event.target as HTMLSelectElement;

    this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          sort: value
        }
      });
  }

}
