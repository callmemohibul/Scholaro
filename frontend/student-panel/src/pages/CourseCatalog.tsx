import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Filter, Grid, List, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import CourseCard from '@/components/shared/CourseCard';
import { coursesApi } from '@/lib/api';
import { CourseSearchParams, CourseDetails } from '@/types';
import { debounce, cn } from '@/lib/utils';

const CourseCatalog: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedLevel, setSelectedLevel] = useState<string | undefined>();
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [showFilters, setShowFilters] = useState(false);

    // Debounced search to avoid too many API calls
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const debouncedSetSearch = React.useMemo(
        () => debounce((value: string) => setDebouncedSearch(value), 300),
        []
    );

    React.useEffect(() => {
        debouncedSetSearch(searchQuery);
    }, [searchQuery, debouncedSetSearch]);

    // Course search parameters
    const searchParams: CourseSearchParams = {
        search: debouncedSearch || undefined,
        level: selectedLevel,
        tags: selectedTags.length > 0 ? selectedTags : undefined,
        limit: 12,
    };

    // Query for courses
    const {
        data: courses = [],
        isLoading,
        error,
    } = useQuery<CourseDetails[]>({
        queryKey: ['courses', 'catalog', searchParams],
        queryFn: () => coursesApi.getCourses(searchParams),
    });

    const levels = [
        { value: 'beginner', label: 'Beginner' },
        { value: 'intermediate', label: 'Intermediate' },
        { value: 'advanced', label: 'Advanced' },
    ];

    const popularTags = [
        'React', 'TypeScript', 'JavaScript', 'Python', 'Node.js',
        'CSS', 'HTML', 'Vue.js', 'Angular', 'MongoDB'
    ];

    const handleTagToggle = (tag: string) => {
        setSelectedTags(prev =>
            prev.includes(tag)
                ? prev.filter(t => t !== tag)
                : [...prev, tag]
        );
    };

    const clearFilters = () => {
        setSelectedLevel(undefined);
        setSelectedTags([]);
        setSearchQuery('');
    };

    const hasActiveFilters = selectedLevel || selectedTags.length > 0 || debouncedSearch;

    if (error) {
        return (
            <div className="text-center py-8">
                <p className="text-destructive">Failed to load courses. Please try again.</p>
                <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => window.location.reload()}
                >
                    Retry
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="space-y-2">
                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        Course Catalog
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Discover courses to advance your skills and boost your career
                    </p>
                </div>

                {/* View mode toggle */}
                <div className="flex items-center bg-muted/50 rounded-xl p-1">
                    <Button
                        variant={viewMode === 'grid' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setViewMode('grid')}
                        aria-label="Grid view"
                        className={cn(
                            "rounded-lg transition-all duration-200",
                            viewMode === 'grid' ? "shadow-sm" : "hover:bg-accent/80"
                        )}
                    >
                        <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                        variant={viewMode === 'list' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setViewMode('list')}
                        aria-label="List view"
                        className={cn(
                            "rounded-lg transition-all duration-200",
                            viewMode === 'list' ? "shadow-sm" : "hover:bg-accent/80"
                        )}
                    >
                        <List className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Search and Filters */}
            <Card className="modern-card-elevated">
                <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                        {/* Search */}
                        <div className="flex-1">
                            <div className="relative group">
                                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                <Input
                                    type="search"
                                    placeholder="Search courses, topics, instructors..."
                                    className="pl-12 h-12 rounded-xl bg-muted/50 border-border/60 focus:bg-background focus:border-primary/60 transition-all duration-200 text-base"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Filter toggle for mobile */}
                        <Button
                            variant="outline"
                            onClick={() => setShowFilters(!showFilters)}
                            className="lg:hidden h-12 rounded-xl px-6"
                        >
                            <Filter className="mr-2 h-4 w-4" />
                            Filters
                            <ChevronDown className={`ml-2 h-4 w-4 transition-transform duration-200 ${showFilters ? 'rotate-180' : ''}`} />
                        </Button>

                        {/* Level filter */}
                        <div className={`flex flex-wrap gap-3 ${showFilters ? 'block' : 'hidden lg:flex'}`}>
                            {levels.map((level) => (
                                <Button
                                    key={level.value}
                                    variant={selectedLevel === level.value ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => setSelectedLevel(
                                        selectedLevel === level.value ? undefined : level.value
                                    )}
                                    className={cn(
                                        "rounded-xl px-4 py-2 font-medium transition-all duration-200",
                                        selectedLevel === level.value
                                            ? "bg-primary text-primary-foreground shadow-lg"
                                            : "hover:bg-accent/80 hover:border-primary/40"
                                    )}
                                >
                                    {level.label}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Tags filter */}
                    <div className={`mt-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                        <p className="text-sm font-semibold text-foreground mb-4">Popular Topics:</p>
                        <div className="flex flex-wrap gap-3">
                            {popularTags.map((tag) => (
                                <Badge
                                    key={tag}
                                    variant={selectedTags.includes(tag) ? 'default' : 'outline'}
                                    className={cn(
                                        "cursor-pointer px-3 py-2 rounded-full font-medium transition-all duration-200",
                                        selectedTags.includes(tag)
                                            ? "bg-primary text-primary-foreground shadow-lg hover:shadow-xl"
                                            : "bg-muted/50 text-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/40"
                                    )}
                                    onClick={() => handleTagToggle(tag)}
                                >
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {/* Active filters and clear */}
                    {hasActiveFilters && (
                        <div className="mt-6 flex items-center justify-between p-4 rounded-xl bg-primary/5 border border-primary/20">
                            <div className="text-sm font-medium text-foreground">
                                {courses.length} course{courses.length !== 1 ? 's' : ''} found
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={clearFilters}
                                className="text-primary hover:bg-primary/10 rounded-lg font-medium"
                            >
                                Clear filters
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Course Grid/List */}
            {isLoading ? (
                <div className={viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6'
                    : 'space-y-4'
                }>
                    {Array.from({ length: 12 }).map((_, i) => (
                        <Card key={i}>
                            <Skeleton className="h-48 w-full rounded-t-lg" />
                            <CardContent className="p-4">
                                <Skeleton className="h-4 w-3/4 mb-2" />
                                <Skeleton className="h-3 w-full mb-3" />
                                <Skeleton className="h-3 w-1/2" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : courses.length > 0 ? (
                <>
                    <div className={viewMode === 'grid'
                        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6'
                        : 'space-y-4'
                    }>
                        {courses.map((course: any) => (
                            <CourseCard
                                key={course.id}
                                course={course}
                                variant={viewMode === 'list' ? 'compact' : 'catalog'}
                            />
                        ))}
                    </div>
                </>
            ) : (
                <Card className="modern-card">
                    <CardContent className="p-12 text-center">
                        <div className="p-4 rounded-full bg-muted/50 w-fit mx-auto mb-6">
                            <Search className="h-12 w-12 text-muted-foreground" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">No courses found</h3>
                        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                            Try adjusting your search terms or filters to find the perfect course for you
                        </p>
                        {hasActiveFilters && (
                            <Button variant="outline" className="rounded-xl px-6 py-3 font-semibold" onClick={clearFilters}>
                                Clear filters
                            </Button>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

export default CourseCatalog;
