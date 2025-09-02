import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface MetricCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    trend?: {
        value: number;
        period: string;
        isPositive?: boolean;
    };
    icon?: React.ComponentType<{ className?: string }>;
    variant?: 'default' | 'success' | 'warning' | 'danger';
    className?: string;
}

export function MetricCard({
    title,
    value,
    subtitle,
    trend,
    icon: Icon,
    variant = 'default',
    className,
}: MetricCardProps) {
    const getVariantStyles = () => {
        switch (variant) {
            case 'success':
                return 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950';
            case 'warning':
                return 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950';
            case 'danger':
                return 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950';
            default:
                return '';
        }
    };

    const getTrendBadgeVariant = () => {
        if (!trend) return 'secondary';
        return trend.isPositive ? 'success' : 'destructive';
    };

    const formatTrendValue = (value: number) => {
        const sign = value >= 0 ? '+' : '';
        return `${sign}${value}%`;
    };

    return (
        <Card className={cn('transition-all hover:shadow-md', getVariantStyles(), className)}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    {title}
                </CardTitle>
                {Icon && (
                    <Icon className={cn(
                        'h-4 w-4',
                        variant === 'success' && 'text-green-600 dark:text-green-400',
                        variant === 'warning' && 'text-yellow-600 dark:text-yellow-400',
                        variant === 'danger' && 'text-red-600 dark:text-red-400',
                        variant === 'default' && 'text-muted-foreground'
                    )} />
                )}
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <div className="flex items-center justify-between mt-1">
                    {subtitle && (
                        <p className="text-xs text-muted-foreground">{subtitle}</p>
                    )}
                    {trend && (
                        <Badge
                            variant={getTrendBadgeVariant()}
                            className="text-xs"
                        >
                            {formatTrendValue(trend.value)} {trend.period}
                        </Badge>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
