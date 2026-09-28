import { Home, PlusCircle, Link, Clock3, UserRound } from 'lucide-react'
import { Mail, User, CalendarDays } from 'lucide-react'

export const AppName = 'ScreenTogether'
export const AppMotto = 'Your Videos. Their Company. Same Moments.'
export const AppDescription = ' ScreenTogether lets you watch your own videos with friends in a private room. No uploads. No storage. Just you, your videos, and great company.'
export const LandingPageConst = {
        motto: 'Your Videos. Their Company.',
        highlighttext: ['Watch Together.', 'From Anywhere.'],
        nav: ['How it works', 'Features'],
        ButtonNames: ['Login', 'Get Started'],
        HangingText: ['Same video.', 'Same moments.', 'Together.'],
        typing: 'Type a message...'
}

export const FeatureLayoutConst = {
        Title: 'Features',
        Description: 'Everything you need to watch together'
}

export const features = [
        { title: 'Private Rooms', description: 'Create a room with a unique Room ID and password.', icon: 'users', iconClass: 'bg-violet-500/15 text-violet-400' },
        { title: 'Your Own Videos', description: 'Watch your local videos. No uploads, no storage.', icon: 'play', iconClass: 'bg-blue-500/15 text-blue-400' },
        { title: 'Chat Together', description: 'Chat with your friends while watching.', icon: 'chat', iconClass: 'bg-emerald-500/15 text-emerald-400' },
        { title: 'Voice Chat', description: 'Talk with your friends in high quality.', icon: 'mic', iconClass: 'bg-red-500/15 text-red-400' }
]

export const HowItWorksLayoutConst = {
        Title: 'How It Works',
        Description: 'Get started in minutes'
}

export const steps = [
        { number: 1, title: 'Create Account', description: 'Sign up and log in to ScreenTogether.' },
        { number: 2, title: 'Create a Room', description: 'Generate a private room with a password.' },
        { number: 3, title: 'Invite Friends', description: 'Share the Room ID and password.' },
        { number: 4, title: 'Watch Together', description: 'Select your video and enjoy in sync.' }
]

export const LandingFooterConst = {
        copyright: ['© ', 'All rights reserved By MB.', 'Made for friends, everywhere.']
}

export const SidebarNavigation = [
        { label: 'Home', icon: Home, path: '/dashboard' },
        { label: 'Create Room', icon: PlusCircle, path: '/createroom' },
        { label: 'Join Room', icon: Link, path: '/joinroom' },
        { label: 'Recent Rooms', icon: Clock3, path: '/recentrooms' },
        { label: 'Profile', icon: UserRound, path: '/profile' },
]

export const RecentRoomLayout = {
        info: ['No recent rooms', 'Rooms you create or join will appear here.', 'Create a Room', 'Recent Rooms'],
        viewoption: 'View All'
}

export const Greetings = ['Good Morning', 'Good Afternoon', 'Good Evening']

export const DashboardHeroConst = {
        info: ['Ready to watch something together?', 'Create a room or join with a Room ID to get started.']
}

export const ProfileConst = {
        friends: ['Friends', 'friends'],
        rooms: ['Rooms Watched', 'Rooms Created'],
        ChangeBackground: 'Change Background',
        fields: [
                { label: 'Full Name', key: 'name', icon: UserRound, canEdit: true },
                { label: 'User Name', key: 'userId', icon: User, canEdit: true },
                { label: 'Email', key: 'email', icon: Mail, canEdit: true },
                { label: 'Member Since', key: 'memberSince', icon: CalendarDays, canEdit: false },
        ]
}

export const ProfileInfoConst = {
        info : ['Personal Information', 'Manage your personal account details', 'Bio'],
        savebtn : 'Save',
        editbtn : 'Edit',
        cancelbtn : 'Cancel'
}

export const RecentroomsConst = {
        page: 'Recent Rooms',
        info: 'Your recently created and joined rooms',
        activity : 'Recent activity',
        filters : ['All', 'Created', 'Joined'],
        cardtableheader : ['Room', 'Activity', 'Created By', 'People', 'Date'],
        roomId : 'Room ID : '
}
