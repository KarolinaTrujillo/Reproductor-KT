import { Component, Output, EventEmitter } from '@angular/core';
import { SpotifyService } from '../../infrastructure/adapters/spotify-api.adapter';
import { Song } from '../../core/domain/entities/song';
import { PlaybackService } from '../../core/services/playback.service';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-search',
  template: `
    <div>
      <div class="search-bar">
        <input [(ngModel)]="q" placeholder="Buscar canciones, álbumes o artistas..." style="flex:1;padding:10px;border-radius:8px;border:1px solid rgba(0,0,0,0.08)"/>
        <button (click)="buscar()" class="btn">Buscar</button>
      </div>

      
      <div *ngIf="tracks?.length" style="margin-top:24px;">
        <h2 style="margin-bottom:16px;font-size:20px;font-weight:600;">Canciones</h2>
        <div *ngFor="let track of tracks" class="card-result" (click)="selectTrack(track)" [class.selected]="isSelectedTrack(track)">
          <img [src]="track.album?.images?.[0]?.url || placeholder"/>
          <div>
            <div style="font-weight:600">{{ track.name }}</div>
            <div style="font-size:12px;color:#6b6f7a;">{{ formatArtists(track.artists) }}</div>
          </div>
        </div>
      </div>

     
      <div *ngIf="albums?.length" style="margin-top:24px;">
        <h2 style="margin-bottom:16px;font-size:20px;font-weight:600;">Álbumes</h2>
        <div *ngFor="let album of albums" class="card-result" (click)="goToAlbum(album.id)">
          <img [src]="album.images?.[0]?.url || placeholder"/>
          <div>
            <div style="font-weight:600">{{ album.name }}</div>
            <div style="font-size:12px;color:#6b6f7a;">{{ formatArtists(album.artists) }}</div>
          </div>
        </div>
      </div>

 
      <div *ngIf="artists?.length" style="margin-top:24px;">
        <h2 style="margin-bottom:16px;font-size:20px;font-weight:600;">Artistas</h2>
        <div *ngFor="let artist of artists" class="card-result" (click)="goToArtist(artist.id)">
          <img [src]="artist.images?.[0]?.url || placeholder" style="border-radius:50%;"/>
          <div>
            <div style="font-weight:600">{{ artist.name }}</div>
            <div style="font-size:12px;color:#6b6f7a;">Artista</div>
          </div>
        </div>
      </div>

      <div *ngIf="searched && !tracks?.length && !albums?.length && !artists?.length" style="margin-top:24px;color:#6b6f7a;text-align:center;">
        No se encontraron resultados
      </div>
    </div>
  `
})
export class SearchComponent{
  q = '';
  tracks: any[] = [];
  albums: any[] = [];
  artists: any[] = [];
  searched = false;
  placeholder = 'https://via.placeholder.com/64';
  @Output() selectSong = new EventEmitter<Song>();
  selectedSong?: Song | null = null;

  constructor(private spotify: SpotifyService, private playback: PlaybackService, private router: Router){}

  ngOnInit(): void{
    this.playback.current$().subscribe(s => this.selectedSong = s);
  }

  formatArtists(artists: any[] | undefined) {
    if (!artists || !artists.length) return '';
    return artists.map(a => a.name).join(', ');
  }

  buscar(){
    if(!this.q) return;
    this.searched = true;
    this.spotify.search(this.q, 'track,album,artist').subscribe({
      next: (res:any) => {
        this.tracks = res.tracks?.items || [];
        this.albums = res.albums?.items || [];
        this.artists = res.artists?.items || [];
      },
      error: err => { 
        console.error(err); 
        this.tracks = [];
        this.albums = [];
        this.artists = [];
      }
    });
  }

  selectTrack(track:any){
    const song = new Song();
    song.title = track.name;
    song.artist = track.artists.map((a:any)=>a.name).join(', ');
    song.album = track.album?.name;
    song.albumImage = track.album?.images?.[0]?.url;
    this.selectSong.emit(song);
    this.playback.setCurrent(song);
  }

  isSelectedTrack(track:any){
    if(!this.selectedSong) return false;
    const artists = (track.artists || []).map((a:any)=>a.name).join(', ');
    return track.name === this.selectedSong.title && artists === this.selectedSong.artist;
  }

  goToAlbum(albumId: string){
    this.router.navigate(['/album', albumId]);
  }

  goToArtist(artistId: string){
    this.router.navigate(['/artist', artistId]);
  }
}
