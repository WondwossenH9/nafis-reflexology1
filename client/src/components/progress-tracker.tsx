import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Calendar, Target, TrendingUp, Award } from "lucide-react";

interface WellnessGoal {
  id: string;
  name: string;
  target: number;
  current: number;
  unit: string;
  category: "stress" | "pain" | "sleep" | "energy";
}

interface SessionHistory {
  id: string;
  date: string;
  service: string;
  notes: string;
  rating: number;
}

const sampleGoals: WellnessGoal[] = [
  {
    id: "1",
    name: "Stress Reduction",
    target: 10,
    current: 7,
    unit: "sessions",
    category: "stress"
  },
  {
    id: "2", 
    name: "Migraine Frequency",
    target: 0,
    current: 2,
    unit: "per month",
    category: "pain"
  },
  {
    id: "3",
    name: "Sleep Quality",
    target: 8,
    current: 6,
    unit: "hours",
    category: "sleep"
  },
  {
    id: "4",
    name: "Energy Level",
    target: 9,
    current: 7,
    unit: "out of 10",
    category: "energy"
  }
];

const sampleSessions: SessionHistory[] = [
  {
    id: "1",
    date: "2024-03-15",
    service: "Deep Tissue Session",
    notes: "Significant improvement in lower back tension",
    rating: 5
  },
  {
    id: "2",
    date: "2024-03-08", 
    service: "Relaxation Session",
    notes: "Great stress relief, slept better",
    rating: 5
  },
  {
    id: "3",
    date: "2024-03-01",
    service: "Meridian-Focused",
    notes: "Energy flow improved, less fatigue",
    rating: 4
  }
];

export default function ProgressTracker() {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  const getProgressPercentage = (goal: WellnessGoal) => {
    if (goal.target === 0) return Math.max(0, 100 - (goal.current * 20));
    return Math.min(100, (goal.current / goal.target) * 100);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "stress": return "😌";
      case "pain": return "🩹";
      case "sleep": return "😴";
      case "energy": return "⚡";
      default: return "🎯";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "stress": return "bg-blue-100 text-blue-700";
      case "pain": return "bg-red-100 text-red-700";
      case "sleep": return "bg-purple-100 text-purple-700";
      case "energy": return "bg-yellow-100 text-yellow-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Wellness Journey</h2>
        <p className="text-gray-600">Track your progress and celebrate your achievements</p>
      </div>

      {/* Goals Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {sampleGoals.map((goal) => (
          <Card 
            key={goal.id} 
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedGoal === goal.id ? 'ring-2 ring-brand-pink-500' : ''
            }`}
            onClick={() => setSelectedGoal(selectedGoal === goal.id ? null : goal.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl">{getCategoryIcon(goal.category)}</span>
                <Badge className={getCategoryColor(goal.category)}>
                  {goal.category}
                </Badge>
              </div>
              <CardTitle className="text-lg">{goal.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span className="font-semibold">
                    {goal.current} / {goal.target} {goal.unit}
                  </span>
                </div>
                <Progress value={getProgressPercentage(goal)} className="h-2" />
                <div className="text-xs text-gray-500 text-center">
                  {getProgressPercentage(goal).toFixed(0)}% complete
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Session History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Recent Sessions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sampleSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold">{session.service}</h4>
                    <Badge variant="outline">{session.date}</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{session.notes}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-lg ${i < session.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="h-5 w-5 mr-2" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-brand-pink-50 to-white rounded-lg">
              <div className="text-3xl mb-2">🎯</div>
              <h4 className="font-semibold">First Session</h4>
              <p className="text-sm text-gray-600">Completed your first reflexology session</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-brand-pink-50 to-white rounded-lg">
              <div className="text-3xl mb-2">📈</div>
              <h4 className="font-semibold">Consistency</h4>
              <p className="text-sm text-gray-600">Attended 3 sessions in a month</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-brand-pink-50 to-white rounded-lg">
              <div className="text-3xl mb-2">🌟</div>
              <h4 className="font-semibold">Wellness Warrior</h4>
              <p className="text-sm text-gray-600">Achieved 50% stress reduction goal</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 