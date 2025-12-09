import { Component } from '@angular/core';
import { Playlist } from '../../core/domain/entities/playlist';
import { PlaybackService } from '../../core/services/playback.service';

@Component({
  standalone: false,
  selector: 'app-layout',
  template: `
    <div class="app-layout">
      <div class="player-area">
        <router-outlet></router-outlet>
      </div>
      <div class="sidebar">
        <app-playlist [playlist]="playlist"></app-playlist>
      </div>
    </div>
  `
})
export class LayoutComponent {
  playlist: Playlist = new Playlist().staticPlaylist();

  constructor(private playback: PlaybackService){
    const first = this.playlist.songs && this.playlist.songs.length ? this.playlist.songs[0] : null;
    if(first) this.playback.setCurrent(first);
    this.playback.setPlaylist(this.playlist.songs);
  }
}

