export type PinColor = "#c9332b" | "#26613e" | "#f0c46c" | "#e8e4dc";

export type PinType = "pushpin" | "tape";

export interface Submission {
  id: string;
  title: string;
  author: string;
  description: string;
  liveUrl: string;
  repoUrl: string;
  imageUrl?: string;      // optional local path e.g. "/submissions/athul-krishna.png"
  imagePosition?: string; // optional CSS object-position e.g. "30% 50%"
  imageFit?: "cover" | "contain"; // optional CSS object-fit (default: "cover")
  imageBg?: string;       // optional backdrop when imageFit is "contain"
  pinColor: "#c9332b" | "#26613e" | "#f0c46c" | "#e8e4dc";
  pinType: "pushpin" | "tape";
  rotation: number;       // e.g., -6 to 6
  offsetX?: number;       // subtle horizontal jitter in px
  offsetY?: number;       // subtle vertical jitter in px
}
