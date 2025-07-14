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
import { Plus } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'

interface propType {
    isCreateDialogOpen: boolean
    setIsCreateDialogOpen: Dispatch<SetStateAction<boolean>>
    newChatroomTitle: string;
    setNewChatroomTitle: Dispatch<SetStateAction<string>>;
    handleCreateChatroom: () => void;
}

const ConfirmCreate = ({ isCreateDialogOpen, setIsCreateDialogOpen, handleCreateChatroom, setNewChatroomTitle, newChatroomTitle }: propType) => {
    return (
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    New Chat
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create New Chatroom</DialogTitle>
                    <DialogDescription>Give your new chatroom a name to get started.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Chatroom Title</Label>
                        <Input
                            id="title"
                            placeholder="Enter chatroom title..."
                            value={newChatroomTitle}
                            onChange={(e) => setNewChatroomTitle(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleCreateChatroom()}
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handleCreateChatroom} disabled={!newChatroomTitle.trim()}>
                        Create
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default ConfirmCreate
