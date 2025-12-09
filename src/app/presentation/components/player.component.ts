import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Song } from '../../core/domain/entities/song';
import { PlaybackService } from '../../core/services/playback.service';
import { SpotifyService } from '../../infrastructure/adapters/spotify-api.adapter';

@Component({
  standalone: false,
  selector: 'app-player',
  template: `
    <div style="width:100%;display:flex;flex-direction:column;align-items:center">
      <div class="album-art" [style.backgroundImage]="'url(' + (song?.albumImage || defaultImg) + ')'" (click)="goToAlbum()" style="cursor:pointer;"></div>
      <div class="song-title" (click)="goToAlbum()" style="cursor:pointer;">{{ song?.title || '---' }}</div>
      <div class="song-artist" (click)="goToArtist()" style="cursor:pointer;">{{ song?.artist || 'Desconocido' }}</div>
      <div style="width:100%;max-width:640px;">
        <div class="progress"></div>
        <div style="display:flex;justify-content:center;margin-top:12px;" class="controls">
          <div class="btn" (click)="prev()">«</div>
          <div class="btn" (click)="toggle()" [style.width.px]="isPlaying?72:64" [style.height.px]="isPlaying?72:64" [style.borderRadius.px]="isPlaying?36:32" style="background:linear-gradient(180deg,#2a2a4f,#39376a);color:#fff;font-size:20px;">
            {{ isPlaying ? '▌▌' : '►' }}
          </div>
          <div class="btn" (click)="next()">»</div>
        </div>
      </div>
    </div>
  `
})
export class PlayerComponent{
  @Input() song?: Song;
  defaultImg = 'https://via.placeholder.com/500x500.png?text=Album';
  isPlaying = false;
  albumId: string | null = null;
  artistId: string | null = null;

  constructor(
    private playback: PlaybackService,
    private router: Router,
    private spotify: SpotifyService
  ){
    this.playback.playing$().subscribe(p => this.isPlaying = p);
    this.playback.current$().subscribe(song => {
      if(song && song.title && song.artist){
        this.fetchAlbumId(song.title, song.artist);
        this.fetchArtistId(song.title, song.artist);
      }
    });
  }

  fetchAlbumId(title: string, artist: string){
    this.spotify.getTrackByNameArtist(title, artist).subscribe({
      next: data => {
        if(data?.tracks?.items?.length){
          this.albumId = data.tracks.items[0].album?.id || null;
        }
      },
      error: err => console.error('Error al obtener album ID', err)
    });
  }

  fetchArtistId(title: string, artist: string){
    this.spotify.getTrackByNameArtist(title, artist).subscribe({
      next: data => {
        if(data?.tracks?.items?.length){
          this.artistId = data.tracks.items[0].artists?.[0]?.id || null;
        }
      },
      error: err => console.error('Error al obtener artist ID', err)
    });
  }

  goToAlbum(){
    if(this.albumId){
      this.router.navigate(['/album'], { queryParams: { id: this.albumId } });
    }
  }

  goToArtist(){
    if(this.artistId){
      this.router.navigate(['/artist'], { queryParams: { id: this.artistId } });
    }
  }

  toggle(){
    this.playback.togglePlay();
  }

  next(){
    this.playback.next();
  }

  prev(){
    this.playback.prev();
  }
}
