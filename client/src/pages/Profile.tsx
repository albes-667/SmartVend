import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Settings, LogOut, Target, Award } from "lucide-react";

//todo: remove mock functionality
const mockUser = {
  name: "Alex Johnson",
  email: "alex@example.com",
  goals: ["Weight Loss", "Muscle Gain", "Energy"],
  restrictions: ["Vegan", "Gluten-Free"],
  totalOrders: 47,
  favoritesDrink: "Recovery Pro",
};

export default function Profile() {
  return (
    <div className="pb-20">
      <div className="max-w-3xl mx-auto p-4">
        <h1 className="font-heading font-bold text-3xl mb-6">
          Profile
        </h1>

        <Card className="p-6 mb-6">
          <div className="flex items-start gap-4 mb-6">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="bg-gradient-to-br from-primary to-chart-2 text-primary-foreground text-2xl font-bold">
                {mockUser.name.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <h2 className="font-heading font-bold text-2xl mb-1" data-testid="text-user-name">
                {mockUser.name}
              </h2>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <Mail className="w-4 h-4" />
                <span>{mockUser.email}</span>
              </div>
              <Button variant="outline" size="sm" data-testid="button-edit-profile">
                <Settings className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4 border-t border-border">
            <div className="text-center">
              <div className="text-3xl font-mono font-bold text-primary mb-1">
                {mockUser.totalOrders}
              </div>
              <div className="text-sm text-muted-foreground">Total Orders</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold mb-1">
                {mockUser.favoritesDrink}
              </div>
              <div className="text-sm text-muted-foreground">Favorite Drink</div>
            </div>
          </div>
        </Card>

        <Card className="p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-lg">Dietary Goals</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {mockUser.goals.map(goal => (
              <Badge key={goal} variant="secondary">
                {goal}
              </Badge>
            ))}
          </div>
        </Card>

        <Card className="p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-lg">Dietary Restrictions</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {mockUser.restrictions.map(restriction => (
              <Badge key={restriction} variant="outline">
                {restriction}
              </Badge>
            ))}
          </div>
        </Card>

        <Button
          variant="outline"
          className="w-full text-destructive hover:bg-destructive hover:text-destructive-foreground"
          data-testid="button-logout"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Log Out
        </Button>
      </div>
    </div>
  );
}
