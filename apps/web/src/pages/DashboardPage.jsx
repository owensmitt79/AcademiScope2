import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { LogOut, Plus, Trash2, Edit2, AlertCircle, User, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [medicalInfo, setMedicalInfo] = useState({
    bloodType: '',
    allergies: '',
    medications: ''
  });
  const [newContact, setNewContact] = useState({ name: '', phone: '', relationship: '' });
  const [dialogOpen, setDialogOpen] = useState(false);

  const sampleRequests = [
    {
      id: 1,
      type: 'Medical emergency',
      location: 'Ikeja, Lagos',
      timestamp: '2026-04-03 14:23',
      status: 'Completed',
      urgency: 'High'
    },
    {
      id: 2,
      type: 'Home emergency care',
      location: 'Victoria Island, Lagos',
      timestamp: '2026-03-28 09:15',
      status: 'Completed',
      urgency: 'Medium'
    },
    {
      id: 3,
      type: 'Pediatric emergency',
      location: 'Lekki, Lagos',
      timestamp: '2026-03-15 18:47',
      status: 'Completed',
      urgency: 'High'
    },
    {
      id: 4,
      type: 'Tele-consultation',
      location: 'Remote',
      timestamp: '2026-03-10 11:30',
      status: 'Completed',
      urgency: 'Low'
    },
    {
      id: 5,
      type: 'Medical emergency',
      location: 'Surulere, Lagos',
      timestamp: '2026-02-22 22:05',
      status: 'Completed',
      urgency: 'Medium'
    }
  ];

  useEffect(() => {
    const savedContacts = localStorage.getItem('rapidaid_emergency_contacts');
    const savedMedicalInfo = localStorage.getItem('rapidaid_medical_info');

    if (savedContacts) {
      try {
        setEmergencyContacts(JSON.parse(savedContacts));
      } catch (error) {
        console.error('Error loading contacts:', error);
      }
    }

    if (savedMedicalInfo) {
      try {
        setMedicalInfo(JSON.parse(savedMedicalInfo));
      } catch (error) {
        console.error('Error loading medical info:', error);
      }
    }
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Logged out successfully');
  };

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) {
      toast.error('Please fill in name and phone number');
      return;
    }

    const updatedContacts = [...emergencyContacts, { ...newContact, id: Date.now() }];
    setEmergencyContacts(updatedContacts);
    localStorage.setItem('rapidaid_emergency_contacts', JSON.stringify(updatedContacts));
    setNewContact({ name: '', phone: '', relationship: '' });
    setDialogOpen(false);
    toast.success('Emergency contact added');
  };

  const handleDeleteContact = (id) => {
    const updatedContacts = emergencyContacts.filter(contact => contact.id !== id);
    setEmergencyContacts(updatedContacts);
    localStorage.setItem('rapidaid_emergency_contacts', JSON.stringify(updatedContacts));
    toast.success('Contact removed');
  };

  const handleSaveMedicalInfo = () => {
    localStorage.setItem('rapidaid_medical_info', JSON.stringify(medicalInfo));
    toast.success('Medical information saved');
  };

  const getStatusColor = (status) => {
    if (status === 'Completed') return 'bg-green-100 text-green-700 border-green-200';
    if (status === 'In Progress') return 'bg-blue-100 text-blue-700 border-blue-200';
    return 'bg-gray-100 text-gray-700 border-gray-200';
  };

  const getUrgencyColor = (urgency) => {
    if (urgency === 'High') return 'bg-red-100 text-red-700 border-red-200';
    if (urgency === 'Medium') return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-green-100 text-green-700 border-green-200';
  };

  return (
    <>
      <Helmet>
        <title>{`Emergencycare360 - Dashboard - ${user?.name || 'User'}`}</title>
        <meta name="description" content="Manage your emergency requests, medical information, and emergency contacts." />
      </Helmet>

      <Header />

      <main className="py-12 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.name}</h1>
              <p className="text-muted-foreground">{user?.email}</p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="rapidaid-button">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>

          <div className="rapidaid-card mb-8 bg-blue-50 border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Premium subscription</h3>
                  <p className="text-sm text-muted-foreground">Active until April 2027</p>
                </div>
              </div>
              <Badge className="bg-blue-600 text-white">Active</Badge>
            </div>
          </div>

          <Tabs defaultValue="requests" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="requests">Request history</TabsTrigger>
              <TabsTrigger value="medical">Medical info</TabsTrigger>
              <TabsTrigger value="contacts">Emergency contacts</TabsTrigger>
            </TabsList>

            <TabsContent value="requests">
              <div className="rapidaid-card">
                <h2 className="text-2xl font-bold mb-6">Emergency request history</h2>
                <div className="space-y-4">
                  {sampleRequests.map((request) => (
                    <div key={request.id} className="border border-border rounded-lg p-4 hover:bg-accent/50 transition-all duration-200">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold">{request.type}</h3>
                          <p className="text-sm text-muted-foreground">{request.location}</p>
                        </div>
                        <div className="flex gap-2">
                          <Badge className={getUrgencyColor(request.urgency)}>
                            {request.urgency}
                          </Badge>
                          <Badge className={getStatusColor(request.status)}>
                            {request.status}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{request.timestamp}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="medical">
              <div className="rapidaid-card">
                <h2 className="text-2xl font-bold mb-6">Medical information</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="bloodType">Blood type</Label>
                    <Input
                      id="bloodType"
                      value={medicalInfo.bloodType}
                      onChange={(e) => setMedicalInfo({ ...medicalInfo, bloodType: e.target.value })}
                      placeholder="e.g., O+, A-, B+"
                      className="mt-1 text-gray-900 placeholder:text-gray-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="allergies">Allergies</Label>
                    <Input
                      id="allergies"
                      value={medicalInfo.allergies}
                      onChange={(e) => setMedicalInfo({ ...medicalInfo, allergies: e.target.value })}
                      placeholder="List any allergies (medications, food, etc.)"
                      className="mt-1 text-gray-900 placeholder:text-gray-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="medications">Current medications</Label>
                    <Input
                      id="medications"
                      value={medicalInfo.medications}
                      onChange={(e) => setMedicalInfo({ ...medicalInfo, medications: e.target.value })}
                      placeholder="List current medications"
                      className="mt-1 text-gray-900 placeholder:text-gray-500"
                    />
                  </div>

                  <Button onClick={handleSaveMedicalInfo} className="rapidaid-button">
                    Save medical information
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="contacts">
              <div className="rapidaid-card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Emergency contacts</h2>
                  <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="rapidaid-button">
                        <Plus className="w-4 h-4 mr-2" />
                        Add contact
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add emergency contact</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div>
                          <Label htmlFor="contactName">Name</Label>
                          <Input
                            id="contactName"
                            value={newContact.name}
                            onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                            placeholder="Contact name"
                            className="mt-1 text-gray-900 placeholder:text-gray-500"
                          />
                        </div>
                        <div>
                          <Label htmlFor="contactPhone">Phone number</Label>
                          <Input
                            id="contactPhone"
                            value={newContact.phone}
                            onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                            placeholder="+234 XXX XXX XXXX"
                            className="mt-1 text-gray-900 placeholder:text-gray-500"
                          />
                        </div>
                        <div>
                          <Label htmlFor="contactRelationship">Relationship</Label>
                          <Input
                            id="contactRelationship"
                            value={newContact.relationship}
                            onChange={(e) => setNewContact({ ...newContact, relationship: e.target.value })}
                            placeholder="e.g., Spouse, Parent, Sibling"
                            className="mt-1 text-gray-900 placeholder:text-gray-500"
                          />
                        </div>
                        <Button onClick={handleAddContact} className="w-full rapidaid-button">
                          Add contact
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {emergencyContacts.length === 0 ? (
                  <div className="text-center py-12">
                    <User className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">No emergency contacts added yet</p>
                    <p className="text-sm text-muted-foreground mt-1">Add contacts who should be notified in case of emergency</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {emergencyContacts.map((contact) => (
                      <div key={contact.id} className="border border-border rounded-lg p-4 flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{contact.name}</h3>
                          <p className="text-sm text-muted-foreground">{contact.phone}</p>
                          {contact.relationship && (
                            <p className="text-sm text-muted-foreground">{contact.relationship}</p>
                          )}
                        </div>
                        <Button
                          onClick={() => handleDeleteContact(contact.id)}
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default DashboardPage;