import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Shield, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const StudentRegistration = () => {
  const [showAadhaarModal, setShowAadhaarModal] = useState(false);
  const [aadhaarVerified, setAadhaarVerified] = useState(false);
  const [otp, setOtp] = useState("");
  const { toast } = useToast();

  const handleAadhaarVerification = () => {
    setShowAadhaarModal(true);
  };

  const handleOtpVerification = () => {
    if (otp.length === 6) {
      setAadhaarVerified(true);
      setShowAadhaarModal(false);
      toast({
        title: "Aadhaar Verified",
        description: "Your Aadhaar has been successfully verified.",
      });
    }
  };

  const handleRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aadhaarVerified) {
      toast({
        title: "Verification Required",
        description: "Please verify your Aadhaar before registering.",
        variant: "destructive",
      });
      return;
    }
    
    // Handle registration logic here
    toast({
      title: "Registration Successful",
      description: "Your account has been created successfully.",
    });
    
    // Redirect to login
    setTimeout(() => {
      window.location.href = "/login";
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">STUDENT PORTFOLIO</h1>
          </div>
          <h2 className="text-xl text-muted-foreground">Student Registration</h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Secure Aadhaar Verification</span>
          </div>
        </div>

        {/* Registration Form */}
        <Card>
          <CardHeader>
            <CardTitle>Create Your Account</CardTitle>
            <CardDescription>
              Fill in your details and verify your Aadhaar to create a secure academic profile
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegistration} className="space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rollNumber">Roll Number / Student ID</Label>
                  <Input
                    id="rollNumber"
                    type="text"
                    placeholder="Enter your roll number"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="student@university.edu"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 9876543210"
                    required
                  />
                </div>
              </div>

              {/* Aadhaar Verification */}
              <div className="space-y-2">
                <Label htmlFor="aadhaar">Aadhaar Number</Label>
                <div className="flex gap-2">
                  <Input
                    id="aadhaar"
                    type="text"
                    placeholder="1234 5678 9012"
                    maxLength={14}
                    required
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleAadhaarVerification}
                    disabled={aadhaarVerified}
                  >
                    {aadhaarVerified ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Verified
                      </>
                    ) : (
                      "Verify"
                    )}
                  </Button>
                </div>
                {aadhaarVerified && (
                  <Badge variant="secondary" className="text-success">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Aadhaar Verified
                  </Badge>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input
                  id="dob"
                  type="date"
                  required
                />
              </div>

              {/* Academic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cse">Computer Science & Engineering</SelectItem>
                      <SelectItem value="ece">Electronics & Communication</SelectItem>
                      <SelectItem value="me">Mechanical Engineering</SelectItem>
                      <SelectItem value="ce">Civil Engineering</SelectItem>
                      <SelectItem value="ee">Electrical Engineering</SelectItem>
                      <SelectItem value="it">Information Technology</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Year of Study</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1st Year</SelectItem>
                      <SelectItem value="2">2nd Year</SelectItem>
                      <SelectItem value="3">3rd Year</SelectItem>
                      <SelectItem value="4">4th Year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Password */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a strong password"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={!aadhaarVerified}>
                Create Account
              </Button>
            </form>

            <div className="text-center mt-4">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-primary hover:underline">
                  Sign in here
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-4">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary">
            ← Back to home
          </Link>
        </div>

        {/* Aadhaar OTP Modal */}
        <Dialog open={showAadhaarModal} onOpenChange={setShowAadhaarModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Verify Your Aadhaar</DialogTitle>
              <DialogDescription>
                Enter the 6-digit OTP sent to your registered mobile number
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp">Enter OTP</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="123456"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>
              <Button onClick={handleOtpVerification} className="w-full">
                Verify OTP
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default StudentRegistration;