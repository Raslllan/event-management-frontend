import { useState } from 'react';
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        
        {/* الزر الذهبي */}
        <Button 
          className="bg-[#D4AF37] text-black hover:bg-[#B8912A] px-6 py-2 rounded-lg font-semibold" 
          onClick={() => setShowCreateModal(true)}
        >
          + Create Event
        </Button>
      </div>

      {/* الجدول الفارغ حالياً (للتجربة) */}
      <div className="bg-white rounded shadow overflow-hidden mt-6">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead className="font-bold text-gray-700">Name</TableHead>
              <TableHead className="font-bold text-gray-700">Date</TableHead>
              <TableHead className="font-bold text-gray-700">Type</TableHead>
              <TableHead className="font-bold text-gray-700">Capacity</TableHead>
              <TableHead className="font-bold text-gray-700">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* بيانات فارغة حالياً */}
            <TableRow>
              <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                No events available. Create one above!
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

      {/* Create Event Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Event</DialogTitle>
          </DialogHeader>
          <form className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Event Name</Label>
              <Input id="name" placeholder="Event Name *" className="border-gray-300" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event_date">Date & Time</Label>
              <Input id="event_date" type="datetime-local" className="border-gray-300" required />
            </div>
            <DialogFooter className="flex gap-2 mt-4">
              <Button type="button" className="bg-[#D4AF37] text-black hover:bg-[#B8912A]">
                Create
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowCreateModal(false)}>
                Cancel
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}