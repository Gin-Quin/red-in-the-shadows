/** Identité applicative issue de Better Auth, distincte d’un personnage. */
export type UserId = string;
export type CampaignId = string;
export type CharacterId = string;
export type CampaignRole = "game-master" | "player";
export type SceneMode = "tactical" | "cinematic";

export interface CampaignMembership {
  campaignId: CampaignId;
  userId: UserId;
  role: CampaignRole;
}

/** Structure éditoriale ; aucune mécanique de caractéristiques n’est fixée. */
export interface CharacterIdentity {
  id: CharacterId;
  campaignId: CampaignId;
  ownerUserId: UserId;
  name: string;
  description: string;
}

export interface GridPosition {
  column: number;
  row: number;
}

export interface SceneReference {
  id: string;
  mode: SceneMode;
  title: string;
}
