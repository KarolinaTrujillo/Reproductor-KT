import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-artist',
  template: `
    <div style="width:100%;display:flex;flex-direction:column;align-items:center;padding:20px;">
      <div class="artist-header">
        <div class="artist-image" [style.backgroundImage]="'url(' + (artistData?.images?.[0]?.url || defaultImg) + ')'"></div>
        <div style="margin-top:16px;">
          <div class="artist-name">{{ artistData?.name || '---' }}</div>
          <div class="artist-followers">{{ formatFollowers(artistData?.followers?.total) }} seguidores</div>
          <div class="artist-genres">{{ formatGenres(artistData?.genres) }}</div>
        </div>
      </div>

      <div style="width:100%;max-width:800px;">
        <h3 class="section-title">Canciones populares</h3>
        <div class="tracks-list">
          <div *ngFor="let track of topTracks; let i = index" class="track-item" (click)="playTrack(track)">
            <div class="track-number">{{ i + 1 }}</div>
            <img [src]="track.album?.images?.[2]?.url || defaultImg" class="track-thumb"/>
            <div class="track-info">
              <div class="track-name">{{ track.name }}</div>
              <div class="track-album">{{ track.album?.name }}</div>
            </div>
            <div class="track-duration">{{ formatDuration(track.duration_ms) }}</div>
          </div>
        </div>

        <h3 class="section-title" style="margin-top:32px;">Álbumes</h3>
        <div class="albums-grid">
          <div *ngFor="let album of albums" class="album-card" (click)="openAlbum(album.id)">
            <div class="album-cover" [style.backgroundImage]="'url(' + (album.images?.[0]?.url || defaultImg) + ')'"></div>
            <div class="album-name">{{ album.name }}</div>
            <div class="album-year">{{ album.release_date?.substring(0,4) }}</div>
          </div>
        </div>
      </div>

      <button class="btn-back" (click)="goBack()">← Volver</button>
    </div>
  `,
  styles:[`
    .artist-header{
      text-align:center;
      margin-bottom:32px;
    }
    .artist-image{
      width:240px;
      height:240px;
      border-radius:50%;
      box-shadow: 0 8px 18px rgba(0,0,0,0.4);
      background-size:cover;
      background-position:center;
      margin:0 auto;
    }
    .artist-name{
      font-weight:700;
      font-size:32px;
      margin-bottom:8px;
      color:#222;
    }
    .artist-followers{
      font-size:15px;
      color:#555;
      margin-bottom:6px;
    }
    .artist-genres{
      font-size:13px;
      color:#7f8a9f;
    }
    .section-title{
      font-weight:700;
      font-size:22px;
      margin-bottom:16px;
      color:#222;
    }
    .tracks-list{
      margin-bottom:24px;
    }
    .track-item{
      display:flex;
      align-items:center;
      padding:10px;
      border-radius:8px;
      margin-bottom:6px;
      cursor:pointer;
      background:rgba(255,255,255,0.3);
      transition: background 0.2s;
    }
    .track-item:hover{
      background:rgba(255,255,255,0.5);
    }
    .track-number{
      width:30px;
      text-align:center;
      font-weight:600;
      color:#666;
      font-size:14px;
    }
    .track-thumb{
      width:48px;
      height:48px;
      border-radius:4px;
      margin:0 12px;
      object-fit:cover;
    }
    .track-info{
      flex:1;
    }
    .track-name{
      font-weight:600;
      margin-bottom:4px;
      color:#222;
    }
    .track-album{
      font-size:12px;
      color:#666;
    }
    .track-duration{
      font-size:13px;
      color:#7f8a9f;
      margin-right:8px;
    }
    .albums-grid{
      display:grid;
      grid-template-columns:repeat(auto-fill, minmax(160px, 1fr));
      gap:16px;
      margin-bottom:24px;
    }
    .album-card{
      cursor:pointer;
      padding:12px;
      border-radius:8px;
      background:rgba(255,255,255,0.3);
      transition: background 0.2s, transform 0.2s;
    }
    .album-card:hover{
      background:rgba(255,255,255,0.5);
      transform:translateY(-4px);
    }
    .album-cover{
      width:100%;
      padding-top:100%;
      border-radius:8px;
      background-size:cover;
      background-position:center;
      margin-bottom:8px;
      box-shadow:0 4px 8px rgba(0,0,0,0.2);
    }
    .album-name{
      font-weight:600;
      font-size:14px;
      margin-bottom:4px;
      color:#222;
      overflow:hidden;
      text-overflow:ellipsis;
      white-space:nowrap;
    }
    .album-year{
      font-size:12px;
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
      margin-top:16px;
    }
    .btn-back:hover{
      box-shadow:0 6px 12px rgba(0,0,0,0.3);
    }
  `]
})
export class ArtistComponent{
  @Input() artistData: any;
  @Input() topTracks: any[] = [];
  @Input() albums: any[] = [];
  @Output() playSong = new EventEmitter<any>();
  
  defaultImg = 'https://via.placeholder.com/300x300.png?text=Artist';

  constructor(private router: Router){}

  formatFollowers(count: number | undefined){
    if(!count) return '0';
    if(count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
    if(count >= 1000) return (count / 1000).toFixed(1) + 'K';
    return count.toString();
  }

  formatGenres(genres: string[] | undefined){
    if(!genres || !genres.length) return 'Género desconocido';
    return genres.slice(0, 3).join(' • ');
  }

  formatDuration(ms: number){
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  playTrack(track: any){
    this.playSong.emit(track);
  }

  openAlbum(albumId: string){
    this.router.navigate(['/album'], { queryParams: { id: albumId } });
  }

  goBack(){
    this.router.navigate(['/player']);
  }
}
