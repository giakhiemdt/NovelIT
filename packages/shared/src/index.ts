export const documentTypes = [
  'ENDGAME',
  'WORLD_RULES',
  'MASTER_PLAN',
  'TIMELINE',
  'CHARACTER',
  'PLANET',
  'NATION',
  'FACTION',
  'DEITY',
  'ARC',
  'NOTE',
  'IDEA',
  'LOCATION',
  'ITEM',
] as const;

export type DocumentType = (typeof documentTypes)[number];

export const relationTypes = [
  'BELONGS_TO',
  'FRIEND_OF',
  'ENEMY_OF',
  'MEMBER_OF',
  'CREATED_BY',
  'LOCATED_IN',
  'APPEARS_IN',
] as const;

export type RelationType = (typeof relationTypes)[number];

export interface ApiHealth {
  status: string;
  timestamp: string;
}
