import { useAppearance } from '@/hooks/use-appearance';
import { Lightbulb, LightbulbOff } from 'lucide-react';
import AppLogoIcon from './app-logo-icon';
import { Button } from './ui/button';

export default function AppLogo() {
    const { appearance, updateAppearance } = useAppearance();
    const isDarkMode = appearance === 'dark' || appearance === 'system';
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                <AppLogoIcon className="size-5 fill-current text-white dark:text-black" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    Laravel Starter Kit
                </span>
            </div>

            <div>
                <Button
                    variant="outline"
                    size="icon"
                    className="scale-90 cursor-pointer rounded-full"
                    onClick={(e) => {
                        e.preventDefault();
                        updateAppearance(isDarkMode ? 'light' : 'dark');
                    }}
                >
                    {isDarkMode ? (
                        <LightbulbOff size={12} className="text-gray-400" />
                    ) : (
                        <Lightbulb size={12} className="text-yellow-400" />
                    )}
                </Button>
            </div>
        </>
    );
}
