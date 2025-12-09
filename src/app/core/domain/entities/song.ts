export class Song {
  title = '';
  artist = '';
  album = '';
  albumImage = '';
  spotifyTrackId?: string;

  // Método de dominio: devuelve texto resumen
  resumen(): string {
    return `${this.title} — ${this.artist} (${this.album})`;
  }
}
