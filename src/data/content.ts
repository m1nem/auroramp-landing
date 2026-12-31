import type { Translation } from "@/i18n/en";

export const SITE_URL = "https://auroramp.m1nem.dev";
export const VERSION = "v1.8.0";
export const GITHUB_URL = "https://github.com/m1nem/auroramp";
export const RELEASES_URL = `${GITHUB_URL}/releases`;
export const LATEST_RELEASE_URL = `${RELEASES_URL}/latest`;
export const V180_RELEASE_URL = `${RELEASES_URL}/tag/${VERSION}`;
export const RELEASE_DOWNLOAD_BASE = `${RELEASES_URL}/download/${VERSION}`;
export const PLUGINS_DOC_URL = `${GITHUB_URL}/blob/main/plugins/README.md`;
export const PLUGINS_REPO_URL = `${GITHUB_URL}/tree/main/plugins`;
export const PORTFOLIO_URL = "https://m1nem.dev";
export const KO_FI_URL = "https://ko-fi.com/m1nem";
export const DISCORD_URL = "https://discord.gg/GTDb58kMGK";
export const INSTALL_COMMAND =
  "curl -fsSL https://raw.githubusercontent.com/m1nem/auroramp/main/install.sh | sh";

export const NAV_SECTION_IDS = [
  "themes",
  "lyrics",
  "android",
  "features",
  "plugins",
  "install",
] as const;

export type AndroidShotId = keyof Translation["android"]["tabs"];

export const ANDROID_SHOTS: {
  id: AndroidShotId;
  src: string;
  width: number;
  height: number;
}[] = [
  { id: "library", src: "/images/android-library.webp", width: 540, height: 1170 },
  { id: "nowPlaying", src: "/images/android-now-playing.webp", width: 540, height: 1170 },
  { id: "pcRemote", src: "/images/android-pc-remote.webp", width: 540, height: 1170 },
  { id: "playlists", src: "/images/android-playlists.webp", width: 540, height: 1170 },
  { id: "marketplace", src: "/images/android-marketplace.webp", width: 540, height: 1170 },
  { id: "terminal", src: "/images/android-audio-terminal.webp", width: 540, height: 1170 },
];

export type PlatformTab = keyof Translation["install"]["tabs"];
export type DownloadId = keyof Translation["install"]["methods"];

export type DownloadItem = {
  id: DownloadId;
  platform: PlatformTab;
  format: string;
  file: string;
  featured?: boolean;
};

export const DOWNLOADS: DownloadItem[] = [
  {
    id: "arch",
    platform: "linux",
    format: ".pkg.tar.zst",
    file: "auroramp-1.8.0-1-x86_64.pkg.tar.zst",
    featured: true,
  },
  {
    id: "deb",
    platform: "linux",
    format: ".deb",
    file: "auroramp_1.8.0_amd64.deb",
    featured: true,
  },
  {
    id: "rpm",
    platform: "linux",
    format: ".rpm",
    file: "auroramp-1.8.0-1.x86_64.rpm",
    featured: true,
  },
  {
    id: "appimage",
    platform: "linux",
    format: ".AppImage",
    file: "auroramp-1.8.0-x86_64.AppImage",
  },
  {
    id: "flatpak",
    platform: "linux",
    format: ".flatpak",
    file: "AuroraMP-1.8.0-x86_64.flatpak",
  },
  {
    id: "flatpakref",
    platform: "linux",
    format: ".flatpakref",
    file: "app.auroramp.desktop.flatpakref",
  },
  {
    id: "tarball",
    platform: "linux",
    format: ".tar.gz",
    file: "auroramp-1.8.0-linux-x86_64.tar.gz",
  },
  {
    id: "windows",
    platform: "windows",
    format: "setup.exe",
    file: "auroramp-1.8.0-windows-x86_64-setup.exe",
    featured: true,
  },
  {
    id: "macosArm",
    platform: "macos",
    format: ".dmg · aarch64",
    file: "AuroraMP-1.8.0-aarch64.dmg",
    featured: true,
  },
  {
    id: "macosIntel",
    platform: "macos",
    format: ".dmg · x86_64",
    file: "AuroraMP-1.8.0-x86_64.dmg",
    featured: true,
  },
  {
    id: "androidArm64",
    platform: "android",
    format: ".apk · arm64-v8a",
    file: "AuroraMP-1.8.0-android-arm64-v8a.apk",
    featured: true,
  },
  {
    id: "androidArmv7",
    platform: "android",
    format: ".apk · armeabi-v7a",
    file: "AuroraMP-1.8.0-android-armeabi-v7a.apk",
    featured: true,
  },
];

export const PLATFORM_TABS: PlatformTab[] = [
  "linux",
  "macos",
  "android",
  "windows",
];

export const FEATURE_ORDER: (keyof Translation["features"]["items"])[] = [
  "engine",
  "interfaces",
  "lyrics",
  "remote",
  "library",
  "playback",
  "coverCache",
  "plugins",
  "android",
  "desktop",
  "privacy",
];

export const THEME_ORDER = [
  "ultraviolet",
  "greenPhosphor",
  "coolMonospace",
  "amberCrt",
  "crimsonNight",
  "paperMono",
] as const;
