import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';
import type { GitHubUser } from '@/types/github';

export type UserProfileCardProps = {
    user: GitHubUser;
    onClick?: (user: GitHubUser) => void;
    className?: string;
};

export function UserProfileCard({ user, onClick, className = '' }: UserProfileCardProps) {
    return (
        <Card className={`cursor-pointer ${className}`} onClick={() => onClick?.(user)}>
            <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                    <div>
                        <img
                            src={user.avatar_url}
                            alt={`${user.login}'s avatar`}
                            className="h-12 w-12 rounded-full object-cover ring-2 ring-border"
                            loading="lazy"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">{user.login}</h3>
                        <p className="text-xs text-muted-foreground truncate">ID: {user.id}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </div>
            </CardContent>
        </Card>
    );
}

export default UserProfileCard;
