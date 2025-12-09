import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SpotifyService } from '../../infrastructure/adapters/spotify-api.adapter';
import { PlaybackService } from '../../core/services/playback.service';
import { Song } from '../../core/domain/entities/song';

@Component({
  standalone: false,
  selector: 'app-album-page',
  template: `
    <app-album 
      [albumData]="albumData" 
      [tracks]="tracks"
      (playSong)="onPlaySong($event)">
    </app-album>
  `,
  styles:[]
})
export class AlbumPage {
  albumData: any = null;
  tracks: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private spotify: SpotifyService,
    private playback: PlaybackService
  ){
    this.route.queryParams.subscribe(params => {
      const albumId = params['id'];
      if(albumId){
        this.loadAlbum(albumId);
      }
    });
  }

  loadAlbum(albumId: string){
    this.spotify.getAlbumById(albumId).subscribe({
      next: data => {
        this.albumData = data;
        this.tracks = data.tracks?.items || [];
      },
      error: err => console.error('Error al cargar álbum', err)
    });
  }

  onPlaySong(track: any){
    const song = new Song();
    song.title = track.name;
    song.artist = track.artists.map((a:any)=>a.name).join(', ');
    song.album = this.albumData?.name || '';
    song.albumImage = this.albumData?.images?.[0]?.url || '';
    song.spotifyTrackId = track.id;
    this.playback.setCurrent(song);
  }
}
