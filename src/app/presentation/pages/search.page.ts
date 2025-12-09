import { Component } from '@angular/core';
import { SpotifyService } from '../../infrastructure/adapters/spotify-api.adapter';
import { Playlist } from '../../core/domain/entities/playlist';
import { Song } from '../../core/domain/entities/song';

@Component({
  standalone: false,
  selector: 'app-search-page',
  template: `
    <div style="flex:1;padding:20px 36px;">
      <app-search (selectSong)="onSelect($event)"></app-search>
    </div>
  `
})
export class SearchPage{
  playlist = new Playlist().staticPlaylist();
  constructor(private spotify: SpotifyService){}
  onSelect(song: Song){
    console.log('Seleccionado desde búsqueda:', song);
  }
}
