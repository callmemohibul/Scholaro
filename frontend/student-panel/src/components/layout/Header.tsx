import React from 'react';
import { Menu, Search, Bell, User, LogOut, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useUIStore, useAuthStore } from '@/store';


export function Header() {
    const { toggleSidebar, sidebarOpen } = useUIStore();
    const { user, logout } = useAuthStore();
    const [searchQuery, setSearchQuery] = React.useState('');
    const [showUserMenu, setShowUserMenu] = React.useState(false);

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const userInitials = user?.display_name
        .split(' ')
        .map(name => name.charAt(0))
        .join('')
        .toUpperCase() || 'U';

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 shadow-sm">
            <div className="container flex h-16 items-center px-4">
                {/* Mobile menu button */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="mr-3 md:hidden text-foreground/70 hover:text-foreground hover:bg-accent/50 transition-all duration-200"
                    onClick={toggleSidebar}
                    aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
                >
                    <Menu className="h-5 w-5" />
                </Button>

                {/* Logo */}
                <div className="flex items-center space-x-3 mr-8">
                    <div className="relative">
                        <div className="absolute inset-0 bg-primary/20 rounded-lg blur-sm"></div>
                        <img src={import.meta.env.BASE_URL + 'scholaro.svg'} alt="Scholaro" className="relative h-7 w-7" />
                    </div>
                    <span className="font-bold text-xl bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent hidden sm:inline-block tracking-tight">
                        Scholaro
                    </span>
                </div>

                {/* Search bar */}
                <div className="flex-1 max-w-xl mx-4 hidden md:block">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                            type="search"
                            placeholder="Search courses, lessons..."
                            className="pl-10 w-full bg-muted/50 border-border/60 focus:bg-background focus:border-primary/60 transition-all duration-200 rounded-xl"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            aria-label="Search courses and lessons"
                        />
                    </div>
                </div>

                {/* Right side actions */}
                <div className="flex items-center gap-2 sm:gap-3">
                    {/* Notifications */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="relative text-foreground/70 hover:text-foreground hover:bg-accent/80 transition-all duration-200 rounded-xl"
                    >
                        <Bell className="h-5 w-5" />
                        <Badge
                            variant="destructive"
                            className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-primary text-primary-foreground animate-pulse"
                        >
                            3
                        </Badge>
                        <span className="sr-only">Notifications (3 unread)</span>
                    </Button>

                    {/* User menu */}
                    <div className="relative">
                        <Button
                            variant="ghost"
                            className="relative h-10 w-10 rounded-full hover:bg-accent/80 transition-all duration-200 ring-2 ring-transparent hover:ring-primary/20"
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            aria-expanded={showUserMenu}
                            aria-haspopup="true"
                            aria-label="User menu"
                        >
                            <Avatar className="h-9 w-9 ring-2 ring-primary/10">
                                <AvatarImage src={user?.avatar_url} alt={user?.display_name} />
                                <AvatarFallback className="bg-primary/10 text-primary font-semibold">{userInitials}</AvatarFallback>
                            </Avatar>
                        </Button>

                        {/* User dropdown menu */}
                        {showUserMenu && (
                            <div className="absolute right-0 mt-3 w-64 rounded-xl border border-border/50 bg-card/95 backdrop-blur-md p-2 shadow-xl animate-scale-in">
                                <div className="px-3 py-3 text-sm border-b border-border/50 mb-2">
                                    <div className="font-semibold text-foreground">{user?.display_name}</div>
                                    <div className="text-muted-foreground text-xs mt-1">{user?.email}</div>
                                </div>

                                <Button
                                    variant="ghost"
                                    className="w-full justify-start h-10 px-3 rounded-lg hover:bg-accent/80 transition-all duration-200"
                                    onClick={() => setShowUserMenu(false)}
                                >
                                    <User className="mr-3 h-4 w-4 text-primary" />
                                    <span className="font-medium">Profile</span>
                                </Button>

                                <Button
                                    variant="ghost"
                                    className="w-full justify-start h-10 px-3 rounded-lg hover:bg-accent/80 transition-all duration-200"
                                    onClick={() => setShowUserMenu(false)}
                                >
                                    <Settings className="mr-3 h-4 w-4 text-primary" />
                                    <span className="font-medium">Settings</span>
                                </Button>

                                <div className="border-t border-border/50 my-2" />

                                <Button
                                    variant="ghost"
                                    className="w-full justify-start h-10 px-3 rounded-lg text-destructive hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
                                    onClick={handleLogout}
                                >
                                    <LogOut className="mr-3 h-4 w-4" />
                                    <span className="font-medium">Sign out</span>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
