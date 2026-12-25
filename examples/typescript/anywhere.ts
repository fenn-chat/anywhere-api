/**
 * A small client for the Anywhere agent API, on Node.js alone (22.18 or later,
 * which runs TypeScript as is: `node get_me.ts`).
 *
 * ANYWHERE_TOKEN holds the personal token (anyw_pat_…, made in the Anywhere
 * app); ANYWHERE_API_URL, if set, replaces the API's address.
 */

import { createInterface } from "node:readline/promises";

export const API_URL = process.env.ANYWHERE_API_URL ?? "https://api.anywhere.place/api/v1";

/** An error answer: its HTTP status, and the API's code, message and details. */
export class AnywhereError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: Record<string, unknown>;

  constructor(status: number, code: string, message: string, details: Record<string, unknown> = {}) {
    super(`${status} ${code}: ${message}`);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export type Query = Record<string, string | number | boolean>;

export interface CallOptions {
  query?: Query;
  body?: unknown;
  headers?: Record<string, string>;
}

/** Calls the API: its JSON answer, or an AnywhereError. */
export async function call<Answer>(method: string, path: string, { query = {}, body, headers = {} }: CallOptions = {}): Promise<Answer> {
  const token = process.env.ANYWHERE_TOKEN;
  if (!token) throw new Error("Set ANYWHERE_TOKEN to your personal token (anyw_pat_…)");
  const url = new URL(API_URL + path);
  for (const [name, value] of Object.entries(query)) url.searchParams.set(name, String(value));
  const response = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}`, ...(body === undefined ? {} : { "Content-Type": "application/json" }), ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  if (!response.ok) {
    let error: { code: string; message: string; details?: Record<string, unknown> } = { code: "http_error", message: response.statusText };
    try {
      error = JSON.parse(text).error ?? error;
    } catch {
      // Not the API's JSON (a proxy's page): its status says enough.
    }
    throw new AnywhereError(response.status, error.code, error.message, error.details);
  }
  return JSON.parse(text) as Answer;
}

/**
 * A call that always asks the person. Refused first, it says what would
 * happen: show them that, and send it again once they say yes.
 */
export async function callAfterYes<Answer>(method: string, path: string, { body, headers }: CallOptions = {}): Promise<Answer> {
  let summary: string;
  try {
    return await call<Answer>(method, path, { body, headers });
  } catch (refused) {
    if (!(refused instanceof AnywhereError) || refused.code !== "confirmation_required") throw refused;
    summary = String(refused.details.summary);
  }
  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  const said = await terminal.question(`${summary}\nGo ahead? [y/N] `);
  terminal.close();
  if (said.trim().toLowerCase() !== "y") throw new Error("Nothing was changed.");
  const confirmed = { confirmed: summary };
  if (method === "DELETE") return call<Answer>(method, path, { query: confirmed, headers });
  return call<Answer>(method, path, { body: { ...(body as object | undefined), ...confirmed }, headers });
}

type Page = { next_cursor: string | null } & Record<string, unknown>;

/** Every item of a list, page after page, following next_cursor. */
export async function* pages<Item>(path: string, key: string, query: Query = {}): AsyncGenerator<Item> {
  let cursor: string | null = null;
  do {
    const page: Page = await call<Page>("GET", path, { query: cursor ? { ...query, cursor } : query });
    yield* page[key] as Item[];
    cursor = page.next_cursor;
  } while (cursor);
}

/** The path of a place (and what follows it), its id escaped. */
export function placePath(placeId: string, ...rest: string[]): string {
  return ["/places", encodeURIComponent(placeId), ...rest].join("/");
}

/** The path of a Club, by its id or its tag (and what follows it), escaped. */
export function clubPath(club: string, ...rest: string[]): string {
  return ["/clubs", ...[club, ...rest].map(encodeURIComponent)].join("/");
}

/** A place as a visit, a trip or the location names it: its name, else its label. */
export function placeName(place: { name: string | null; label: Label | null } | null): string {
  if (!place) return "somewhere";
  return place.name ?? place.label ?? "an unnamed place";
}

// The answers, as openapi.json describes them.

export type Label = "home" | "work" | "school" | "stay";

export interface Me {
  name: string | null;
  time_zone: string | null;
  agent: { grant_id: string; agent: "chatgpt" | "claude" | "grok" | "other"; name: string; connected_at: string; last_used_at: string | null };
  limits: { calls_per_day: number; calls_per_minute: number; map_changes_per_day: number };
  usage: { calls_today: number; map_changes_today: number };
}

export interface PolylineSummary {
  id: string;
  url: string;
  name: string;
  description?: string;
  color: "blue" | "teal" | "green" | "orange" | "red" | "purple";
  place_ids: string[];
  created_at: string;
  updated_at: string;
  expires_at: string;
  creator_name: string;
  length_m: number;
  point_count: number;
}
export interface Polyline extends PolylineSummary {
  points: { lat: number; lng: number }[];
}
export type PolylinePage = { polylines: PolylineSummary[]; next_cursor: string | null };
export type PolylineWriteResult = { outcome: "created" | "updated" | "unchanged"; polyline: Polyline };
export type PolylineRemoval = { outcome: "removed"; id: string };

export interface Place {
  id: string;
  /** Opens the place in Anywhere on the person's iPhone. */
  url: string;
  kind: "saved" | "visited";
  name: string | null;
  lat: number;
  lng: number;
  address: string | null;
  category: string | null;
  provider_ids: string[];
  /** The standard favorite and wantToGo first, then the person's own (list_tags names them). */
  tags: string[];
  rating: number | null;
  unconfirmed: boolean;
  label: Label | null;
  note: string | null;
  origin: { kind: "me" | "agent" | "chat" | "screenshot" | "import" | "visit"; name?: string };
  visit_count: number;
  total_time_s: number;
  first_visit: string | null;
  last_visit: string | null;
  nights: number;
  distance_m?: number;
  created_at: string | null;
  /** Null in the answer of a save or a removal. */
  updated_at: string | null;
}

export interface RemovedPlace {
  id: string;
  removed_at: string;
}

export interface PlacePage {
  places: Place[];
  removed: RemovedPlace[];
  next_cursor: string | null;
}

export type FeedbackReceipt = { outcome: "submitted"; report_id: string };

/** What `send_message` answers: the message as the conversation holds it (`content` by its `type`: a sent one is a `text`, with its words). */
export interface MessageWriteResult {
  outcome: "sent";
  message: {
    id: string;
    conversation_id: string;
    sender_id: string;
    sent_at: string;
    updated_at: string;
    content: { type: string; text?: string };
  };
}

export interface WriteResult {
  outcome: "created" | "merged" | "updated" | "unchanged" | "removed";
  place: Place;
  change_id: string | null;
}

export interface RecommendationResult {
  accepted: { index: number; id: string; name: string; lat: number; lng: number; address: string | null; category: string | null; score: number }[];
  rejected: {
    index: number;
    code: "not_found" | "category_mismatch" | "too_far" | "not_recommended" | "already_saved" | "duplicate" | "event_past" | "event_too_far" | "too_generic" | "low_relevance";
    message: string;
  }[];
}

export interface MapOpenResult {
  outcome: "sent" | "unavailable";
  camera: { lat: number; lng: number; distance_m: number; heading: number; pitch: number };
  notifications_sent: number;
  place_id?: string;
  polyline_id?: string;
}

export interface Friend {
  id: string;
  name: string | null;
  sharing: { location: "off" | "live" | "history"; calendar: "off" | "availability" | "full" };
  shares_location: boolean;
  location: Location | null;
}

export interface FriendPage {
  friends: Friend[];
  next_cursor: string | null;
}

export interface Watch {
  id: string;
  person_id: string;
  person_name: string | null;
  place_id: string | null;
  place_name: string | null;
  geofence: { lat: number; lng: number; radius_m: number } | null;
  event: "arrives" | "leaves";
  mode: "once" | "repeat";
  status: "scheduled" | "active" | "not_shared";
  starts_at: string;
  expires_at: string;
  action: string | null;
  callback_url: string | null;
  note: string;
  creator_name: string;
  created_at: string;
  last_event_at: string | null;
}

export type WatchPage = { watches: Watch[] };
/** `callback_secret` signs the POSTs to the watch's callback_url: given once, here. */
export type WatchWriteResult = { outcome: "created"; watch: Watch; callback_secret: string | null };
export type WatchRemoval = { outcome: "removed"; id: string };

export interface WatchEvent {
  event_id: string;
  watch_id: string;
  event: "arrives" | "leaves";
  person_id: string;
  place_id: string | null;
  place: NamedPlace;
  visit_id: string;
  arrived_at: string;
  left_at: string | null;
  action: string | null;
  note: string;
  created_at: string;
}

/** Pass `cursor` as `after` next time, to read only what is new. */
export type WatchEventPage = { events: WatchEvent[]; cursor: string | null; has_more: boolean };

export interface CalendarEvent {
  id: string;
  provider: "apple" | "google" | null;
  title: string | null;
  location: string | null;
  notes: string | null;
  start: string;
  end: string;
  all_day: boolean;
  availability: "busy" | "free" | "tentative" | "unavailable";
  calendar: { id: string; title: string | null; color: string | null } | null;
  link: string | null;
  updated_at: string;
}

export interface CalendarPage {
  events: CalendarEvent[];
  next_cursor: string | null;
}

export interface PlaceTag {
  id: string;
  name: string;
  /** favorite and wantToGo, which every person has: neither renamed nor removed, without a source or times. */
  standard: boolean;
  source: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface TagPage {
  tags: PlaceTag[];
  next_cursor: string | null;
}

export interface TagWriteResult {
  outcome: "created" | "updated" | "unchanged" | "removed";
  tag: PlaceTag;
}

export interface PlaceRef {
  id: string | null;
  name: string | null;
  label: Label | null;
  category: string | null;
  lat: number;
  lng: number;
}

export interface Visit {
  id: string;
  place: PlaceRef | null;
  arrival: string;
  departure: string | null;
  duration_s: number | null;
  /** Nights slept there during this visit; null when its place is gone. */
  nights: number | null;
  updated_at: string;
}

export interface Trip {
  id: string;
  start: string;
  end: string;
  duration_s: number;
  origin: PlaceRef | null;
  destination: PlaceRef | null;
  mode: string | null;
  distance_m: number;
  stops: Array<{ start: string; end: string; place: PlaceRef | null }>;
  updated_at: string;
}

export type HistoryItem = (Visit & { type: "visit" }) | (Trip & { type: "trip" });

export interface NamedPlace {
  label: Label | null;
  name: string | null;
  category: string | null;
}

export interface Location {
  state: "at_place" | "moving" | "unknown";
  since: string | null;
  place: NamedPlace | null;
  trip: {
    id: string;
    mode: string | null;
    speed_mps: number | null;
    destination: NamedPlace | null;
    eta: string | null;
    eta_earliest: string | null;
    eta_latest: string | null;
  } | null;
  area: NamedPlace | null;
  coordinate: { lat: number; lng: number; accuracy_m: number; at: string } | null;
  permission: "always" | "when_in_use" | "denied" | "not_determined";
  time_zone: string | null;
  updated_at: string;
}

export interface ClubPhotoRef {
  id: string;
  width?: number;
  height?: number;
}
export type ClubArtwork = { miniature: string } | { photo: ClubPhotoRef };
export type ClubPerson = { id?: string; name: string };

/** A field without a value is left out. */
export interface Club {
  id: string;
  tag: string;
  name: string;
  /** Once it is public, or shared by a link. */
  url?: string;
  description?: string;
  category?: "food" | "outdoors" | "photos" | "events" | "games";
  color?: string;
  icon?: ClubArtwork;
  cover?: ClubPhotoRef;
  audience: "only_me" | "selected" | "link" | "public";
  people?: ClubPerson[];
  messages: boolean;
  creator?: ClubPerson;
  role: "creator" | "contributor" | "invited" | "reader";
  contributors?: (ClubPerson & { accepted: boolean })[];
  /** To its editors: what every edit names. */
  revision?: number;
  place_count: number;
  views?: number;
  subscribers?: number;
  friends_subscribed?: { count: number; some: string[] };
  live?: { ends_at: string };
  suspended?: { since: string; reason?: string; appeal?: "sent" | "refused"; removed?: boolean; parts?: string[] };
  /** To its editors: what reports hid while a person at Anywhere checks it, or what they removed. */
  under_review?: {
    about: "place" | "post" | "photo";
    id: string;
    name?: string;
    reason?: string;
    since: string;
    decision: "waiting" | "removed";
    words?: string;
    reply?: string;
  }[];
  subscribed?: boolean;
  on_map?: boolean;
  in_chats?: boolean;
  last_post_at?: string;
  created_at?: string;
}
export interface ClubPlace {
  id: string;
  name: string;
  subtitle?: string;
  kind: "point" | "line" | "area";
  category?: string;
  lat?: number;
  lng?: number;
  line?: { lat: number; lng: number }[];
  area?: { lat: number; lng: number }[];
  point_count?: number;
  length_m?: number;
  area_m2?: number;
  address?: string;
  provider_ids?: string[];
  artwork?: ClubArtwork;
  color?: string;
  importance?: number;
  /** One of text, photos, hours, link, time and directions each: openapi.json says them whole. */
  widgets: ({ id?: number; true_at?: string } & Record<string, unknown>)[];
  views?: number;
  hidden?: string;
  listing_gone?: boolean;
}
export interface ClubPost {
  id: string;
  author?: ClubPerson;
  author_role: Club["role"];
  posted_at: string;
  edited_at?: string;
  text?: string;
  photos?: ClubPhotoRef[];
  place_id?: string;
  new_place_ids?: string[];
  live?: { ends_at?: string };
  hidden?: boolean;
  reactions: { emoji: string; count: number }[];
}
export interface ClubStats {
  views: number;
  subscribers: number;
  place_count: number;
  views_per_subscriber: number | null;
  next_subscriber_milestone: number | null;
  time_zone: string | null;
  week: {
    views: number;
    new_subscribers: number;
    views_change_percent: number | null;
    days: { starts_at: string; views: number; new_subscribers: number }[];
  };
  week_before: { views: number; new_subscribers: number };
  places: { id: string; name: string; views: number }[];
}
export type ClubList = { clubs: Club[]; has_more: boolean };
export type ClubContent = { club: Club; places: ClubPlace[] };
export type ClubPostPage = { posts: ClubPost[]; has_more: boolean };
export interface ClubWriteResult {
  outcome: "created" | "updated" | "unchanged" | "undone" | "invited" | "removed" | "subscribed" | "unsubscribed" | "stopped" | "deleted" | "replied" | "appealed";
  club: Club;
  /** Takes the edit back with undo_club_edit, for 30 days. */
  edit_id?: string;
  places?: { id: string; name: string }[];
}
export type ClubPosted = { outcome: "posted"; club: Club; post_id: string };
export interface ClubPhotoResult {
  outcome: "added" | "waiting";
  club: Club;
  photo: ClubPhotoRef;
  upload?: { method: "PUT"; url: string; expires_at: string; limit_bytes: number };
}
export type ClubLiveReady = { outcome: "prepared"; club: Club; live: { started: false; minutes: number; url: string } };
export type ClubRemoval = { outcome: "deleted"; club?: { id: string; tag: string; name: string } };
