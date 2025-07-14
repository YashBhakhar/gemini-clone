import React, { Dispatch, SetStateAction } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '../ui/button'
import { Trash2 } from 'lucide-react'
import { Chatroom } from '@/store/chatStore';

interface propType {
    deleteConfirmId: string | null;
    chatroom: Chatroom;
    setDeleteConfirmId: Dispatch<SetStateAction<string | null>>;
    handleDeleteChatroom: (id: string, title: string) => void;
}

const ConfirmDelete = ({ deleteConfirmId, chatroom, setDeleteConfirmId, handleDeleteChatroom }: propType) => {
    return (
        <Dialog
            open={deleteConfirmId === chatroom.id}
            onOpenChange={(open) => setDeleteConfirmId(open ? chatroom.id : null)}
        >
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Delete Chatroom</DialogTitle>
                    <DialogDescription>
                        Are you sure you want to delete "{chatroom.title}"? This action cannot be undone.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
                        Cancel
                    </Button>
                    <Button variant="destructive" onClick={() => handleDeleteChatroom(chatroom.id, chatroom.title)}>
                        Delete
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default ConfirmDelete
