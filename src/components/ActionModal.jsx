import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

import { ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

const ActionModal = ({
  openActionModal,
  setOpenActionModal,
  children,
  title = "title modal",
  className = "",
  rounded = "rounded-xl",
  locked = false,
}) => {
  return (
    <Dialog
      open={openActionModal}
      onOpenChange={(open) => !locked && setOpenActionModal(open)}
    >
      <DialogContent
        className={cn(
          `w-full max-w-lg max-h-[80vh] min-h-[20vh] overflow-hidden p-0 ${rounded} ${className}`
        )}
      >
        {/* header */}
        <div
          className={`flex items-center justify-between p-4 border-b bg-white ${rounded}`}
        >
          <div className="flex items-center gap-4">
            <Button
              onClick={() => !locked && setOpenActionModal(false)}
              className="flex items-center justify-center w-6 h-6 bg-[#FF69B4]"
            >
              <ChevronRight />
            </Button>
            <DialogHeader>
              <DialogTitle className="text-base font-medium">
                {title}
              </DialogTitle>
            </DialogHeader>
          </div>

          {/* {!locked && (
            <Button
              onClick={() => setOpenActionModal(false)}
              className="p-1 bg-red-50 hover:bg-red-100 text-black hover:text-red-600 rounded-md transition-all"
            >
              <X className="hover:scale-125 transition-transform" />
            </Button>
          )} */}
        </div>

        {/* content - mainly forms */}
        <div className="p-6 overflow-y-auto max-h-[calc(80vh-60px)]">
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ActionModal;
