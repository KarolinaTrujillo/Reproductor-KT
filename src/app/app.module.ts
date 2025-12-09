import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { PlayerPage } from './presentation/pages/player.page';
import { SearchPage } from './presentation/pages/search.page';
import { AlbumPage } from './presentation/pages/album.page';
import { ArtistPage } from './presentation/pages/artist.page';
import { PlayerComponent } from './presentation/components/player.component';
import { PlaylistComponent } from './presentation/components/playlist.component';
import { SearchComponent } from './presentation/components/search.component';
import { LayoutComponent } from './presentation/components/layout.component';
import { AlbumComponent } from './presentation/components/album.component';
import { ArtistComponent } from './presentation/components/artist.component';

const routes: Routes = [
  { path: '', redirectTo: 'player', pathMatch: 'full' },
  { path: 'player', component: PlayerPage },
  { path: 'buscar', component: SearchPage },
  { path: 'album', component: AlbumPage },
  { path: 'artist', component: ArtistPage }
];

@NgModule({
  declarations: [
    AppComponent,
    PlayerPage,
    SearchPage,
    AlbumPage,
    ArtistPage,
    PlayerComponent,
    PlaylistComponent,
    SearchComponent,
    LayoutComponent,
    AlbumComponent,
    ArtistComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
