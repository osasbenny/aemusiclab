import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload, Handshake } from "lucide-react";

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  beatTitle: string;
  beatId: number;
}

export function PreviewModal({ isOpen, onClose, beatTitle, beatId }: PreviewModalProps) {
  const handleCollaborate = () => {
    window.open(`https://aemusiclab.com/collaborate.php?beat=${encodeURIComponent(beatTitle)}`, '_blank');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Enjoyed "{beatTitle}"?</DialogTitle>
          <DialogDescription className="text-base pt-2">
            You've heard the 30-second preview. Ready to take the next step?
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 py-4">
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-purple-600/20 to-cyan-500/20 rounded-lg border border-purple-500/30">
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Upload className="w-5 h-5 text-primary" />
                Upload Your Recording
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                Record your vocals over this beat and send it to us for review. We'll help bring your vision to life!
              </p>
              <Button 
                onClick={handleCollaborate}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload & Collaborate
              </Button>
            </div>

            <div className="p-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg border border-cyan-500/30">
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Handshake className="w-5 h-5 text-cyan-500" />
                Collaborate on This Beat
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                Want to work directly with our producers? Let's discuss how we can customize this beat for your project.
              </p>
              <Button 
                onClick={handleCollaborate}
                variant="outline"
                className="w-full border-cyan-500/50 hover:bg-cyan-500/10"
              >
                <Handshake className="w-4 h-4 mr-2" />
                Start Collaboration
              </Button>
            </div>
          </div>

          <Button variant="ghost" onClick={onClose} className="mt-2">
            Maybe Later
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
