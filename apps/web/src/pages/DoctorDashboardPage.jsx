import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useDoctorAuth } from '@/contexts/DoctorAuthContext.jsx';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { LogOut, User, Calendar, Clock, Video, Phone, MessageCircle, Star, Activity } from 'lucide-react';

const DoctorDashboardPage = () => {
  const { currentDoctor, logout } = useDoctorAuth();
  const [consultations, setConsultations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [availability, setAvailability] = useState({
    chat: currentDoctor?.availableForChat || false,
    voice: currentDoctor?.availableForVoiceCalls || false,
    video: currentDoctor?.availableForVideoCalls || false,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!currentDoctor) return;
      try {
        const records = await pb.collection('consultations').getFullList({
          filter: `doctorId="${currentDoctor.id}"`,
          sort: '-created',
          $autoCancel: false
        });
        setConsultations(records);
      } catch (error) {
        console.error('Error fetching consultations:', error);
        toast.error('Failed to load consultations');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, [currentDoctor]);

  const handleAvailabilityToggle = async (type, checked) => {
    const fieldMap = {
      chat: 'availableForChat',
      voice: 'availableForVoiceCalls',
      video: 'availableForVideoCalls'
    };
    
    const field = fieldMap[type];
    
    try {
      setAvailability(prev => ({ ...prev, [type]: checked }));
      await pb.collection('doctors').update(currentDoctor.id, {
        [field]: checked
      }, { $autoCancel: false });
      toast.success(`${type} availability updated`);
    } catch (error) {
      console.error('Update error:', error);
      setAvailability(prev => ({ ...prev, [type]: !checked })); // revert
      toast.error('Failed to update availability');
    }
  };

  const totalEarnings = consultations
    .filter(c => c.status === 'Completed')
    .reduce((sum, c) => sum + (c.consultationFee || 0), 0);

  const pendingRequests = consultations.filter(c => c.status === 'Pending');

  if (!currentDoctor) return null;

  return (
    <div className="min-h-screen bg-muted/30 pb-12">
      <Helmet>
        <title>Doctor Dashboard | Emergencycare360</title>
      </Helmet>

      {/* Dashboard Header */}
      <div className="bg-primary text-primary-foreground py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center overflow-hidden border-2 border-white/30">
              {currentDoctor.profilePicture ? (
                <img 
                  src={pb.files.getUrl(currentDoctor, currentDoctor.profilePicture)} 
                  alt={currentDoctor.fullName} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-8 h-8 text-white" />
              )}
            </div>
            <div>
              <h1 className="text-2xl font-bold">{currentDoctor.fullName}</h1>
              <p className="text-primary-foreground/80">{currentDoctor.specialization}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
              currentDoctor.verificationStatus === 'Verified' ? 'bg-green-500/20 text-green-100 border border-green-500/30' : 
              'bg-yellow-500/20 text-yellow-100 border border-yellow-500/30'
            }`}>
              {currentDoctor.verificationStatus}
            </div>
            <Button variant="secondary" size="sm" onClick={logout} className="gap-2">
              <LogOut className="w-4 h-4" /> Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Stats & Settings */}
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Activity className="w-4 h-4" />
                  <span className="text-sm font-medium">Total Consults</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{consultations.length}</p>
              </div>
              <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Star className="w-4 h-4" />
                  <span className="text-sm font-medium">Rating</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{currentDoctor.rating || 'N/A'}</p>
              </div>
              <div className="bg-card p-4 rounded-xl border border-border shadow-sm col-span-2">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <span className="text-sm font-medium">Total Earnings</span>
                </div>
                <p className="text-3xl font-bold text-primary">₦{totalEarnings.toLocaleString()}</p>
              </div>
            </div>

            {/* Availability Settings */}
            <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" /> Availability Settings
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-muted-foreground" />
                    <Label htmlFor="chat-avail" className="cursor-pointer">Chat Consultations</Label>
                  </div>
                  <Switch 
                    id="chat-avail" 
                    checked={availability.chat} 
                    onCheckedChange={(c) => handleAvailabilityToggle('chat', c)} 
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <Label htmlFor="voice-avail" className="cursor-pointer">Voice Calls</Label>
                  </div>
                  <Switch 
                    id="voice-avail" 
                    checked={availability.voice} 
                    onCheckedChange={(c) => handleAvailabilityToggle('voice', c)} 
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4 text-muted-foreground" />
                    <Label htmlFor="video-avail" className="cursor-pointer">Video Calls</Label>
                  </div>
                  <Switch 
                    id="video-avail" 
                    checked={availability.video} 
                    onCheckedChange={(c) => handleAvailabilityToggle('video', c)} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Consultations List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border flex justify-between items-center">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" /> Recent Requests
                </h3>
                <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">
                  {pendingRequests.length} Pending
                </span>
              </div>
              
              <div className="divide-y divide-border">
                {isLoading ? (
                  <div className="p-8 text-center text-muted-foreground">Loading consultations...</div>
                ) : consultations.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">No consultation requests yet.</div>
                ) : (
                  consultations.map((consult) => (
                    <div key={consult.id} className="p-6 hover:bg-muted/30 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium text-foreground">{consult.patientName}</h4>
                          <p className="text-sm text-muted-foreground">{consult.patientEmail}</p>
                        </div>
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                          consult.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                          consult.status === 'Completed' ? 'bg-green-100 text-green-800 border border-green-200' :
                          'bg-gray-100 text-gray-800 border border-gray-200'
                        }`}>
                          {consult.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-3">
                        <span className="flex items-center gap-1">
                          {consult.consultationType === 'Chat' ? <MessageCircle className="w-3.5 h-3.5" /> :
                           consult.consultationType === 'Voice Call' ? <Phone className="w-3.5 h-3.5" /> :
                           <Video className="w-3.5 h-3.5" />}
                          {consult.consultationType}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(consult.consultationDate).toLocaleDateString()}
                        </span>
                      </div>
                      {consult.status === 'Pending' && (
                        <div className="mt-4 flex gap-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">Accept</Button>
                          <Button size="sm" variant="outline" className="text-destructive hover:text-destructive">Decline</Button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DoctorDashboardPage;