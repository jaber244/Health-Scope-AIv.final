import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import teamLogo from "@/assets/team-logo.jpg";
import schoolLogo from "@/assets/school-logo.jpg";
import { SiFacebook, SiInstagram } from "react-icons/si";

export default function Support() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl text-center">
      <div className="flex items-center justify-center gap-3 mb-4">
        <Heart className="w-8 h-8 text-primary fill-primary/20" />
        <h1 className="text-4xl font-bold font-display text-foreground">Support Our Mission</h1>
      </div>
      <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12">
        We are dedicated to bringing advanced AI health technology to everyone. 
        Join our journey and follow our updates on social media.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <Card className="bg-card/50 border-border/50 overflow-visible hover-elevate transition-all">
          <CardContent className="p-8 flex flex-col items-center text-center">
            <div className="w-32 h-32 rounded-2xl overflow-hidden mb-6 bg-white p-2 shadow-sm">
              <img src={schoolLogo} alt="Al Ittihad Schools" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold mb-2">Al Ittihad Schools</h3>
            <p className="text-sm text-muted-foreground mb-8 min-h-[3rem]">
              Our educational partner fostering innovation and excellence.
            </p>
            <div className="flex flex-col gap-3 w-full">
              <a href="https://www.instagram.com/ittihadschools_aqaba/" target="_blank" rel="noopener noreferrer" className="w-full">
                <Button className="w-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] hover:opacity-90 text-white gap-2 h-11">
                  <SiInstagram className="w-5 h-5" />
                  Follow on Instagram
                </Button>
              </a>
              <a href="https://www.facebook.com/ittihad.school/" target="_blank" rel="noopener noreferrer" className="w-full">
                <Button className="w-full bg-[#1877F2] hover:bg-[#1877F2]/90 text-white gap-2 h-11">
                  <SiFacebook className="w-5 h-5" />
                  Follow on Facebook
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50 overflow-visible hover-elevate transition-all">
          <CardContent className="p-8 flex flex-col items-center text-center">
            <div className="w-32 h-32 rounded-2xl overflow-hidden mb-6 bg-white p-2 shadow-sm">
              <img src={teamLogo} alt="Champions Crew" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold mb-2">Champions Crew</h3>
            <p className="text-sm text-muted-foreground mb-8 min-h-[3rem]">
              The visionary team behind MedScope AI.
            </p>
            <a href="https://www.instagram.com/champions.crew.elo14/" target="_blank" rel="noopener noreferrer" className="w-full">
              <Button className="w-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] hover:opacity-90 text-white gap-2 h-11">
                <SiInstagram className="w-5 h-5" />
                Follow on Instagram
              </Button>
            </a>
          </CardContent>
        </Card>
      </div>

      <p className="text-muted-foreground italic text-sm mt-12">
        "Innovation distinguishes between a leader and a follower."
      </p>
    </div>
  );
}
