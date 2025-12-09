import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-album',
  template: `
    <div style="width:100%;display:flex;flex-direction:column;align-items:center;padding:20px;">
      <div class="album-header">
        <div class="album-art-large" [style.backgroundImage]="'url(' + (albumData?.images?.[0]?.url || defaultImg) + ')'"></div>
        <div style="margin-top:16px;">
          <div class="album-title">{{ albumData?.name || '---' }}</div>
          <div class="album-artist">{{ formatArtists(albumData?.artists) }}</div>
          <div class="album-info">{{ albumData?.release_date?.substring(0,4) }} · {{ tracks?.length || 0 }} canciones</div>
        </div>
      </div>

      <div class="tracks-list">
        <div *ngFor="let track of tracks; let i = index" class="track-item" (click)="playTrack(track)">
          <div class="track-number">{{ i + 1 }}</div>
          <div class="track-info">
            <div class="track-name">{{ track.name }}</div>
            <div class="track-artist">{{ formatArtists(track.artists) }}</div>
          </div>
          <div class="track-duration">{{ formatDuration(track.duration_ms) }}</div>
        </div>
      </div>

      <button class="btn-back" (click)="goBack()">← Volver</button>
    </div>
  `,
  styles:[`
    .album-header{
      text-align:center;
      margin-bottom:32px;
    }
    .album-art-large{
      width:280px;
      height:280px;
      border-radius:16px;
      box-shadow: 0 8px 18px rgba(0,0,0,0.4);
      background-size:cover;
      background-position:center;
      margin:0 auto;
    }
    .album-title{
      font-weight:700;
      font-size:28px;
      margin-bottom:8px;
      color:#222;
    }
    .album-artist{
      font-size:16px;
      color:#555;
      margin-bottom:6px;
    }
    .album-info{
      font-size:13px;
      color:#7f8a9f;
    }
    .tracks-list{
      width:100%;
      max-width:700px;
      margin-bottom:24px;
    }
    .track-item{
      display:flex;
      align-items:center;
      padding:12px;
      border-radius:8px;
      margin-bottom:8px;
      cursor:pointer;
      background:rgba(255,255,255,0.3);
      transition: background 0.2s;
    }
    .track-item:hover{
      background:rgba(255,255,255,0.5);
    }
    .track-number{
      width:40px;
      text-align:center;
      font-weight:600;
      color:#666;
    }
    .track-info{
      flex:1;
      padding:0 12px;
    }
    .track-name{
      font-weight:600;
      margin-bottom:4px;
      color:#222;
    }
    .track-artist{
      font-size:12px;
      color:#666;
    }
    .track-duration{
      font-size:13px;
      color:#7f8a9f;
    }
    .btn-back{
      padding:12px 24px;
      border-radius:24px;
      background:#fff;
      border:none;
      font-weight:600;
      cursor:pointer;
      box-shadow:0 4px 8px rgba(0,0,0,0.2);
    }
    .btn-back:hover{
      box-shadow:0 6px 12px rgba(0,0,0,0.3);
    }
  `]
})
export class AlbumComponent{
  @Input() albumData: any;
  @Input() tracks: any[] = [];
  @Output() playSong = new EventEmitter<any>();
  
  defaultImg = 'https://via.placeholder.com/500x500.png?text=Album';

  constructor(private router: Router){}

  formatArtists(artists: any[] | undefined){
    if(!artists || !artists.length) return 'Desconocido';
    return artists.map(a => a.name).join(', ');
  }

  formatDuration(ms: number){
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  playTrack(track: any){
    this.playSong.emit(track);
  }

  goBack(){
    this.router.navigate(['/player']);
  }
}
