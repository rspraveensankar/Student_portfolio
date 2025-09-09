import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  GraduationCap, 
  Home, 
  CheckSquare, 
  FileText, 
  Users, 
  Settings, 
  LogOut,
  Eye,
  Check,
  X,
  Download,
  BarChart3
} from "lucide-react";

const FacultyDashboard = () => {
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  const pendingApprovals = [
    {
      id: 1,
      studentName: "John Doe",
      rollNumber: "CS2021001",
      title: "AWS Cloud Certification",
      type: "Certification",
      submittedDate: "2024-01-20",
      description: "Completed AWS Solutions Architect Associate certification from Amazon Web Services.",
      fileUrl: "#"
    },
    {
      id: 2,
      studentName: "Jane Smith",
      rollNumber: "CS2021002",
      title: "Google Summer of Code",
      type: "Internship",
      submittedDate: "2024-01-18",
      description: "Selected for Google Summer of Code 2024, working on open source project.",
      fileUrl: "#"
    },
    {
      id: 3,
      studentName: "Mike Johnson",
      rollNumber: "CS2021003",
      title: "Hackathon Winner",
      type: "Competition",
      submittedDate: "2024-01-15",
      description: "First place winner in National Level Hackathon organized by IEEE.",
      fileUrl: "#"
    }
  ];

  const stats = [
    { title: "Total Students", value: "248", icon: Users },
    { title: "Pending Approvals", value: "15", icon: CheckSquare },
    { title: "Approved This Month", value: "42", icon: Check },
    { title: "Total Achievements", value: "186", icon: BarChart3 }
  ];

  const handleViewRecord = (record: any) => {
    setSelectedRecord(record);
    setShowModal(true);
  };

  const handleApprove = (id: number) => {
    // Handle approval logic
    console.log(`Approving record ${id}`);
    setShowModal(false);
  };

  const handleReject = (id: number) => {
    // Handle rejection logic
    console.log(`Rejecting record ${id}`);
    setShowModal(false);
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
              <CheckSquare className="h-4 w-4 mr-2" />
              Approvals
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Reports
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Users className="h-4 w-4 mr-2" />
              Student Profiles
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="h-4 w-4 mr-2" />
              Settings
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
            <h2 className="text-3xl font-bold text-foreground">Faculty Dashboard</h2>
            <p className="text-muted-foreground">Manage student records and approvals</p>
          </div>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Reports
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pending Approvals */}
        <Card>
          <CardHeader>
            <CardTitle>Pending Approvals</CardTitle>
            <CardDescription>Student achievements waiting for your review</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Roll Number</TableHead>
                  <TableHead>Achievement</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingApprovals.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.studentName}</TableCell>
                    <TableCell>{record.rollNumber}</TableCell>
                    <TableCell>{record.title}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{record.type}</Badge>
                    </TableCell>
                    <TableCell>{record.submittedDate}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewRecord(record)}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button
                          size="sm"
                          variant="default"
                          onClick={() => handleApprove(record.id)}
                        >
                          <Check className="h-3 w-3 mr-1" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleReject(record.id)}
                        >
                          <X className="h-3 w-3 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Generate Monthly Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="h-4 w-4 mr-2" />
                View All Students
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Export Student Data
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-medium">Approved 3 certifications</p>
                  <p className="text-muted-foreground">2 hours ago</p>
                </div>
                <div>
                  <p className="font-medium">Generated semester report</p>
                  <p className="text-muted-foreground">1 day ago</p>
                </div>
                <div>
                  <p className="font-medium">Reviewed 8 submissions</p>
                  <p className="text-muted-foreground">2 days ago</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Approval Rate</span>
                  <span className="font-medium">94%</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg. Review Time</span>
                  <span className="font-medium">2.3 days</span>
                </div>
                <div className="flex justify-between">
                  <span>Active Students</span>
                  <span className="font-medium">248</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Record Detail Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review Achievement</DialogTitle>
            <DialogDescription>
              Detailed view of student achievement submission
            </DialogDescription>
          </DialogHeader>
          {selectedRecord && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Student Name</Label>
                  <p>{selectedRecord.studentName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Roll Number</Label>
                  <p>{selectedRecord.rollNumber}</p>
                </div>
              </div>
              
              <div>
                <Label className="text-sm font-medium">Achievement Title</Label>
                <p>{selectedRecord.title}</p>
              </div>
              
              <div>
                <Label className="text-sm font-medium">Type</Label>
                <Badge variant="outline">{selectedRecord.type}</Badge>
              </div>
              
              <div>
                <Label className="text-sm font-medium">Description</Label>
                <p className="text-sm text-muted-foreground">{selectedRecord.description}</p>
              </div>
              
              <div>
                <Label className="text-sm font-medium">Submitted Date</Label>
                <p>{selectedRecord.submittedDate}</p>
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button 
                  onClick={() => handleApprove(selectedRecord.id)}
                  className="flex-1"
                >
                  <Check className="h-4 w-4 mr-2" />
                  Approve
                </Button>
                <Button 
                  variant="destructive"
                  onClick={() => handleReject(selectedRecord.id)}
                  className="flex-1"
                >
                  <X className="h-4 w-4 mr-2" />
                  Reject
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FacultyDashboard;