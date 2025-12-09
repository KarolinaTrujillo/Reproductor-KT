export class Artist {
  id?: string;
  name = '';
  genres: string[] = [];
  description = '';

  resumen(): string {
    return `${this.name} — ${this.genres.join(', ')}`;
  }
}
