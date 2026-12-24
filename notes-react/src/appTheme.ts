const THEMES = {
    dark: true,
    light: true,
} as const;
type AppTheme = keyof typeof THEMES;

const THEMES_ARRAY = Object.keys(THEMES) as AppTheme[];
const DEFAULT_THEME: AppTheme = "dark";
let appTheme: AppTheme | null = null;

function isAppTheme(value: string): value is AppTheme {
    return Object.hasOwn(THEMES, value);
}

export function getAppTheme(): AppTheme {
    if (appTheme === null) {
        const saved = localStorage.getItem("theme");

        appTheme = saved && isAppTheme(saved)
            ? saved
            : DEFAULT_THEME;
    }
    return appTheme;
}

export function setAppTheme(theme: AppTheme): void {
    appTheme = theme;
    localStorage.setItem("theme", theme);
    document.documentElement.className = theme;
}

export function toggleAppTheme(): AppTheme {
    const currentTheme = getAppTheme();
    const nextThemeIndex = (THEMES_ARRAY.indexOf(currentTheme) + 1) % THEMES_ARRAY.length;
    const nextTheme = THEMES_ARRAY[nextThemeIndex];
    setAppTheme(nextTheme);
    return nextTheme;
}