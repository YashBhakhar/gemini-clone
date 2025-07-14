"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Plus, Search, MessageSquare, Trash2, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { useAuthStore } from "@/store/authStore"
import { useChatStore } from "@/store/chatStore"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { useDebounce } from "@/hooks/use-debounce"
import ConfirmDelete from "@/components/dashboardComponents/ConfirmDelete"
import ConfirmCreate from "@/components/dashboardComponents/ConfirmCreate"

export default function DashboardPage() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newChatroomTitle, setNewChatroomTitle] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)

  const router = useRouter()
  const { toast } = useToast()
  const { logout, user } = useAuthStore()
  const { chatrooms, createChatroom, deleteChatroom, loadChatrooms } = useChatStore()

  const debouncedSearchQuery = useDebounce(searchQuery, 300)

  useEffect(() => {
    loadChatrooms()
  }, [loadChatrooms])

  const filteredChatrooms = chatrooms.filter((chatroom) =>
    chatroom.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase()),
  )

  const handleCreateChatroom = () => {
    if (newChatroomTitle.trim()) {
      createChatroom(newChatroomTitle.trim())
      setNewChatroomTitle("")
      setIsCreateDialogOpen(false)
      toast({
        title: "Chatroom Created",
        description: `"${newChatroomTitle}" has been created successfully.`,
      })
    }
  }

  const handleDeleteChatroom = (id: string, title: string) => {
    deleteChatroom(id)
    setDeleteConfirmId(null)
    toast({
      title: "Chatroom Deleted",
      description: `"${title}" has been deleted.`,
    })
  }

  const handleLogout = () => {
    logout()
    router.push("/auth/login")
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <header className="border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Gemini Clone</h1>
            <p className="text-sm text-muted-foreground">Welcome back, {user?.phoneNumber}</p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search chatrooms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <ConfirmCreate handleCreateChatroom={handleCreateChatroom} isCreateDialogOpen={isCreateDialogOpen} newChatroomTitle={newChatroomTitle} setIsCreateDialogOpen={setIsCreateDialogOpen} setNewChatroomTitle={setNewChatroomTitle} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChatrooms.map((chatroom) => (
            <Card key={chatroom.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1" onClick={() => router.push(`/chat/${chatroom.id}`)}>
                    <CardTitle className="text-lg">{chatroom.title}</CardTitle>
                    <CardDescription>
                      {chatroom.messages.length} messages • Last active{" "}
                      {new Date(chatroom.updatedAt).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <ConfirmDelete chatroom={chatroom} deleteConfirmId={deleteConfirmId} handleDeleteChatroom={handleDeleteChatroom} setDeleteConfirmId={setDeleteConfirmId} />
                </div>
              </CardHeader>
              <CardContent onClick={() => router.push(`/chat/${chatroom.id}`)}>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  {chatroom.messages.length === 0
                    ? "No messages yet"
                    : `Last: ${chatroom.messages[chatroom.messages.length - 1]?.content.substring(0, 50)}...`}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredChatrooms.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">{searchQuery ? "No chatrooms found" : "No chatrooms yet"}</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery ? "Try adjusting your search terms." : "Create your first chatroom to get started."}
            </p>
            {!searchQuery && (
              <Button onClick={() => setIsCreateDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Chatroom
              </Button>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
