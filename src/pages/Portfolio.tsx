import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  GraduationCap, 
  Shield, 
  Download, 
  Share2, 
  QrCode,
  CheckCircle,
  Award,
  Briefcase,
  BookOpen,
  Heart,
  Calendar,
  MapPin,
  Mail,
  Phone
} from "lucide-react";

const Portfolio = () => {
  const studentInfo = {
    name: "John Doe",
    rollNumber: "CS2021001",
    email: "john.doe@university.edu",
    phone: "+91 9876543210",
    department: "Computer Science & Engineering",
    year: "4th Year",
    cgpa: "8.7",
    address: "Mumbai, Maharashtra"
  };

  const achievements = [
    {
      id: 1,
      title: "AWS Solutions Architect Certification",
      type: "Certification",
      date: "Jan 2024",
      status: "Verified",
      description: "Professional certification from Amazon Web Services"
    },
    {
      id: 2,
      title: "Google Summer of Code 2023",
      type: "Internship",
      date: "Jun 2023",
      status: "Verified",
      description: "Contributed to open source project for 3 months"
    },
    {
      id: 3,
      title: "National Level Hackathon Winner",
      type: "Competition",
      date: "Mar 2023",
      status: "Verified",
      description: "First place in IEEE National Hackathon"
    },
    {
      id: 4,
      title: "Teaching Assistant",
      type: "Service",
      date: "Aug 2023",
      status: "Verified",
      description: "Assisted professors in Data Structures course"
    }
  ];

  const projects = [
    {
      title: "E-commerce Platform",
      description: "Full-stack web application with React and Node.js",
      tech: ["React", "Node.js", "MongoDB"],
      date: "Dec 2023"
    },
    {
      title: "Mobile Expense Tracker",
      description: "React Native app with cloud synchronization",
      tech: ["React Native", "Firebase"],
      date: "Sep 2023"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Digital Portfolio</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <QrCode className="h-4 w-4 mr-2" />
              QR Code
            </Button>
            <Button size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Student Info Section */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-6">
              <Avatar className="h-32 w-32 mx-auto md:mx-0">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="text-2xl">JD</AvatarFallback>
              </Avatar>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                  <h2 className="text-3xl font-bold">{studentInfo.name}</h2>
                  <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                    <Shield className="h-3 w-3 mr-1" />
                    Aadhaar Verified
                  </Badge>
                </div>
                
                <p className="text-lg text-muted-foreground mb-4">
                  {studentInfo.department} • {studentInfo.year}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    <span>Roll: {studentInfo.rollNumber}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <Award className="h-4 w-4 text-muted-foreground" />
                    <span>CGPA: {studentInfo.cgpa}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{studentInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{studentInfo.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{studentInfo.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Academic Records */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Academic Records
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary">8.7</div>
                <div className="text-sm text-muted-foreground">Overall CGPA</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary">92%</div>
                <div className="text-sm text-muted-foreground">Attendance</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary">15</div>
                <div className="text-sm text-muted-foreground">Subjects Cleared</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievements & Certifications */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Verified Achievements
            </CardTitle>
            <CardDescription>Faculty-approved certifications and accomplishments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold">{achievement.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {achievement.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {achievement.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {achievement.date}
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    {achievement.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Projects */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5" />
              Projects & Internships
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects.map((project, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">{project.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {project.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Extracurricular Activities */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5" />
              Extracurricular & Community Service
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">Student Council Member</h4>
                  <p className="text-sm text-muted-foreground">Tech fest organizing committee</p>
                </div>
                <div className="text-xs text-muted-foreground">2023-2024</div>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">Blood Donation Drive</h4>
                  <p className="text-sm text-muted-foreground">Organized campus blood donation campaign</p>
                </div>
                <div className="text-xs text-muted-foreground">Dec 2023</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Verification Footer */}
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Shield className="h-5 w-5 text-success" />
                <span className="font-semibold text-success">Verified Portfolio</span>
              </div>
              <p className="text-sm text-muted-foreground">
                This portfolio has been verified by faculty and contains authentic academic records.
                Generated on {new Date().toLocaleDateString()}
              </p>
              <div className="mt-4 p-3 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground">
                  Verification ID: ADF-{studentInfo.rollNumber}-2024
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Portfolio;