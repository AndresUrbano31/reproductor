/**
 * DTO (Data Transfer Object) para canciones.
 * Actúa como contrato de datos entre la capa de aplicación y el mundo exterior.
 */
export interface SongDto {
  id: string;
  title: string;
  artist: string;
  duration: number; // Duración en segundos
  audioPath: string;
  createdAt?: string; // ISO string
  durationFormatted?: string; // ej: "03:45"
}
