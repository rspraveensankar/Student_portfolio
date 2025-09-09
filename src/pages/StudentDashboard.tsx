import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  GraduationCap, 
  Home, 
  BookOpen, 
  Trophy, 
  Briefcase, 
  Heart, 
  FileText, 
  LogOut, 
  Plus,
  BarChart3,
  Clock,
  CheckCircle
} from "lucide-react";

const StudentDashboard = () => {
  const [showAddModal, setShowAddModal] = useState(false);

  const achievements = [
    { id: 1, title: "Web Development Certification", type: "Certification", status: "Approved", date: "2024-01-15" },
    { id: 2, title: "Summer Internship at TechCorp", type: "Internship", status: "Pending", date: "2024-01-20" },
    { id: 3, title: "Hackathon Winner", type: "Competition", status: "Approved", date: "2024-01-10" },
  ];

  const handleAddAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle adding achievement
    setShowAddModal(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-card border-r">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold">STUDENT PORTFOLIO</h1>
          </div>

          <nav className="space-y-2">
            <Button variant="secondary" className="w-full justify-start">
              <Home className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <BookOpen className="h-4 w-4 mr-2" />
              Academics
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Trophy className="h-4 w-4 mr-2" />
              Activities
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Briefcase className="h-4 w-4 mr-2" />
              Internships
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Heart className="h-4 w-4 mr-2" />
              Community Service
            </Button>
            <Button variant="ghost" className="w-full justify-start" asChild>
              <Link to="/portfolio">
                <FileText className="h-4 w-4 mr-2" />
                Portfolio
              </Link>
            </Button>
          </nav>

          <Separator className="my-6" />

          <Button variant="ghost" className="w-full justify-start text-destructive">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Welcome back, John!</h2>
            <p className="text-muted-foreground">Here's your academic overview</p>
          </div>
          <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Achievement
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Achievement</DialogTitle>
                <DialogDescription>
                  Submit your achievement for faculty verification
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddAchievement} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" placeholder="Achievement title" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe your achievement" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Type</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="certification">Certification</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                      <SelectItem value="competition">Competition</SelectItem>
                      <SelectItem value="service">Community Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="file">Upload Certificate</Label>
                  <Input id="file" type="file" accept=".pdf,.jpg,.jpeg,.png" />
                </div>
                <Button type="submit" className="w-full">Submit for Approval</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">CGPA</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8.7</div>
              <p className="text-xs text-muted-foreground">+0.2 from last semester</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">92%</div>
              <Progress value={92} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Achievements</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">3 pending approval</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Projects</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">2 ongoing</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Achievements */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Achievements</CardTitle>
              <CardDescription>Your latest submissions and approvals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{achievement.title}</h4>
                      <p className="text-sm text-muted-foreground">{achievement.type} • {achievement.date}</p>
                    </div>
                    <Badge 
                      variant={achievement.status === "Approved" ? "default" : "secondary"}
                      className={achievement.status === "Approved" ? "bg-success text-success-foreground" : ""}
                    >
                      {achievement.status === "Approved" && <CheckCircle className="h-3 w-3 mr-1" />}
                      {achievement.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Academic Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Academic Performance</CardTitle>
              <CardDescription>Semester-wise CGPA trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Semester 7</span>
                  <span className="font-medium">8.7</span>
                </div>
                <Progress value={87} />
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Semester 6</span>
                  <span className="font-medium">8.5</span>
                </div>
                <Progress value={85} />
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Semester 5</span>
                  <span className="font-medium">8.3</span>
                </div>
                <Progress value={83} />
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Overall CGPA</span>
                  <span className="font-bold text-lg">8.5</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;