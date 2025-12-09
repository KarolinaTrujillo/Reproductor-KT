import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { Playlist } from '../../core/domain/entities/playlist';
import { Song } from '../../core/domain/entities/song';
import { PlaybackService } from '../../core/services/playback.service';

@Component({
  standalone: false,
  selector: 'app-playlist',
  template: `
    <div class="playlist-root">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div style="font-weight:700;">Playlist</div>
        <button class="search-btn" (click)="goToSearch()" title="Ir a buscar">Buscar</button>
      </div>

      <div *ngFor="let s of playlist.songs" class="track" [class.selected]="s === selected" (click)="selectSong(s)">
        <div style="font-weight:600">{{ s.title }}</div>
        <div style="font-size:12px;color:#6b6f7a;">{{ s.artist }}</div>
      </div>
    </div>
  `
})
export class PlaylistComponent{
  @Input() playlist!: Playlist;
  @Output() select = new EventEmitter<Song>();
  selected?: Song;

  constructor(private router: Router, private playback: PlaybackService){}

  ngOnInit(): void{
    // Mantener la selección sincronizada con el servicio de reproducción
    this.playback.current$().subscribe(s => {
      if(!s) return;
      // comparar por título y artista
      const found = this.playlist.songs.find(p => p.title === s.title && p.artist === s.artist);
      if(found) this.selected = found;
    });
  }
  selectSong(s: Song){
    this.selected = s;
    this.select.emit(s);
    this.playback.setCurrent(s);
  }

  goToSearch(){
    this.router.navigate(['/buscar']);
  }
}
