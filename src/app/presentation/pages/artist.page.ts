import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SpotifyService } from '../../infrastructure/adapters/spotify-api.adapter';
import { PlaybackService } from '../../core/services/playback.service';
import { Song } from '../../core/domain/entities/song';

@Component({
  standalone: false,
  selector: 'app-artist-page',
  template: `
    <app-artist 
      [artistData]="artistData" 
      [topTracks]="topTracks"
      [albums]="albums"
      (playSong)="onPlaySong($event)"
      (openAlbum)="onOpenAlbum($event)">
    </app-artist>
  `,
  styles:[]
})
export class ArtistPage {
  artistData: any = null;
  topTracks: any[] = [];
  albums: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private spotify: SpotifyService,
    private playback: PlaybackService
  ){
    this.route.queryParams.subscribe(params => {
      const artistId = params['id'];
      if(artistId){
        this.loadArtist(artistId);
      }
    });
  }

  loadArtist(artistId: string){
    this.spotify.getArtistById(artistId).subscribe({
      next: data => {
        this.artistData = data;
      },
      error: err => console.error('Error al cargar artista', err)
    });

    this.spotify.getArtistTopTracks(artistId).subscribe({
      next: data => {
        this.topTracks = data.tracks || [];
      },
      error: err => console.error('Error al cargar canciones populares', err)
    });

    this.spotify.getArtistAlbums(artistId).subscribe({
      next: data => {
        this.albums = data.items || [];
      },
      error: err => console.error('Error al cargar álbumes', err)
    });
  }

  onPlaySong(track: any){
    const song = new Song();
    song.title = track.name;
    song.artist = track.artists.map((a:any)=>a.name).join(', ');
    song.album = track.album?.name || '';
    song.albumImage = track.album?.images?.[0]?.url || '';
    song.spotifyTrackId = track.id;
    this.playback.setCurrent(song);
  }

  onOpenAlbum(albumId: string){
  }
}
