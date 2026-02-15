import { useAuth } from "@/contexts/AuthContext";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Calendar, Shield } from "lucide-react";

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <section className="mx-auto max-w-lg">
      <h1 className="mb-6 text-2xl font-bold text-foreground">Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" aria-hidden="true" />
            {user.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <span className="text-foreground">{user.email}</span>
          </div>
          {user.role && (
            <div className="flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <Badge variant="secondary">{user.role}</Badge>
            </div>
          )}
          {user.createdAt && (
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <span className="text-muted-foreground">
                Joined {format(new Date(user.createdAt), "MMMM d, yyyy")}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
};

export default Profile;
