import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// ─────────────────────────────────────────────
//  DUMMY DATA
// ─────────────────────────────────────────────

const chatsData = [
  {
    id: '1',
    name: 'Abdullah Sajid',
    lastMsg: 'Ok',
    time: '10:03',
    avatar: 'https://i.pravatar.cc/150?img=1',
    unread: 0,
    muted: false,
  },
  {
    id: '2',
    name: 'Mansoor Ahmad',
    lastMsg: 'Kdr ho',
    time: '09:18',
    avatar: 'https://i.pravatar.cc/150?img=2',
    unread: 2,
    muted: false,
  },
  {
    id: '3',
    name: 'News & Jobs Alert Group',
    lastMsg: 'Muhammad: 📷 Photo',
    time: '08:36',
    avatar: 'https://i.pravatar.cc/150?img=3',
    unread: 0,
    muted: true,
  },
  {
    id: '4',
    name: 'Abdul Wahab',
    lastMsg: 'You deleted this message',
    time: 'Yesterday',
    avatar: 'https://i.pravatar.cc/150?img=4',
    unread: 0,
    muted: true,
  },
  {
    id: '5',
    name: 'Usman Umar',
    lastMsg: 'Dhek k btao',
    time: 'Yesterday',
    avatar: 'https://i.pravatar.cc/150?img=5',
    unread: 0,
    muted: false,
  },
  {
    id: '6',
    name: 'SANGII YARR ❤️',
    lastMsg: 'Hasnat: 📷 Liaquat Ali, who today sto…',
    time: 'Yesterday',
    avatar: 'https://i.pravatar.cc/150?img=6',
    unread: 5,
    muted: false,
  },
  {
    id: '7',
    name: 'Ali Raza',
    lastMsg: 'Theek hai yaar',
    time: 'Monday',
    avatar: 'https://i.pravatar.cc/150?img=7',
    unread: 0,
    muted: false,
  },
  {
    id: '8',
    name: 'Hamza Khan',
    lastMsg: 'Kab aao gy?',
    time: 'Sunday',
    avatar: 'https://i.pravatar.cc/150?img=8',
    unread: 1,
    muted: false,
  },
];

const statusData = [
  { id: 's1', name: 'Wajahat Bhai', avatar: 'https://i.pravatar.cc/150?img=11', viewed: false },
  { id: 's2', name: 'Abdul Basit', avatar: 'https://i.pravatar.cc/150?img=12', viewed: false },
  { id: 's3', name: 'Samar', avatar: 'https://i.pravatar.cc/150?img=13', viewed: false },
  { id: 's4', name: 'M Hassan', avatar: 'https://i.pravatar.cc/150?img=14', viewed: true },
  { id: 's5', name: 'Zeeshan', avatar: 'https://i.pravatar.cc/150?img=15', viewed: true },
];

const channelsData = [
  {
    id: 'c1',
    name: 'Geo News',
    followers: '4.2M followers',
    verified: true,
    avatar: 'https://i.pravatar.cc/150?img=20',
  },
  {
    id: 'c2',
    name: 'WhatsApp',
    followers: '232M followers',
    verified: true,
    avatar: 'https://i.pravatar.cc/150?img=21',
  },
  {
    id: 'c3',
    name: 'Geo TV - Har Pal Geo',
    followers: '3.1M followers',
    verified: true,
    avatar: 'https://i.pravatar.cc/150?img=22',
  },
  {
    id: 'c4',
    name: 'Maryam Nawaz Sharif',
    followers: '2.6M followers',
    verified: true,
    avatar: 'https://i.pravatar.cc/150?img=23',
  },
];

const callsData = [
  {
    id: 'cl1',
    name: 'M Atif Kamran',
    time: 'Yesterday, 21:40',
    type: 'missed',
    avatar: 'https://i.pravatar.cc/150?img=30',
  },
  {
    id: 'cl2',
    name: 'M Atif Kamran',
    time: 'Yesterday, 19:09',
    type: 'incoming',
    avatar: 'https://i.pravatar.cc/150?img=30',
  },
  {
    id: 'cl3',
    name: 'Zeeshan Afzal',
    time: 'Yesterday, 16:31',
    type: 'incoming',
    avatar: 'https://i.pravatar.cc/150?img=31',
  },
  {
    id: 'cl4',
    name: 'App Developers 💻',
    time: 'Yesterday, 16:14',
    type: 'incoming',
    avatar: 'https://i.pravatar.cc/150?img=32',
  },
  {
    id: 'cl5',
    name: 'Raja Shahab',
    time: '9 May, 17:09',
    type: 'missed',
    avatar: 'https://i.pravatar.cc/150?img=33',
  },
  {
    id: 'cl6',
    name: 'M Atif Kamran (2)',
    time: '7 May, 22:40',
    type: 'outgoing',
    avatar: 'https://i.pravatar.cc/150?img=30',
  },
  {
    id: 'cl7',
    name: 'M Atif Kamran',
    time: '7 May, 19:57',
    type: 'missed',
    avatar: 'https://i.pravatar.cc/150?img=30',
  },
  {
    id: 'cl8',
    name: 'Zeeshan Afzal',
    time: '7 May, 15:03',
    type: 'incoming',
    avatar: 'https://i.pravatar.cc/150?img=31',
  },
];

// ─────────────────────────────────────────────
//  REUSABLE COMPONENTS
// ─────────────────────────────────────────────

// Header Component
const AppHeader = ({ title, showSearch = false, showCamera = true, showMenu = true }) => {
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchText, setSearchText] = useState('');

  return (
    <View style={headerStyles.container}>
      {searchVisible ? (
        <View style={headerStyles.searchBar}>
          <TextInput
            style={headerStyles.searchInput}
            placeholder="Search..."
            value={searchText}
            onChangeText={setSearchText}
            autoFocus
          />
          <TouchableOpacity onPress={() => { setSearchVisible(false); setSearchText(''); }}>
            <Text style={headerStyles.cancelBtn}>✕</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <Text style={headerStyles.title}>{title}</Text>
          <View style={headerStyles.icons}>
            {showCamera && (
              <TouchableOpacity style={headerStyles.iconBtn}>
                <Text style={headerStyles.iconText}>📷</Text>
              </TouchableOpacity>
            )}
            {showSearch && (
              <TouchableOpacity style={headerStyles.iconBtn} onPress={() => setSearchVisible(true)}>
                <Text style={headerStyles.iconText}>🔍</Text>
              </TouchableOpacity>
            )}
            {showMenu && (
              <TouchableOpacity style={headerStyles.iconBtn}>
                <Text style={headerStyles.iconText}>⋮</Text>
              </TouchableOpacity>
            )}
          </View>
        </>
      )}
    </View>
  );
};

const headerStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconBtn: {
    padding: 6,
    marginLeft: 4,
  },
  iconText: {
    fontSize: 18,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 14,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 6,
  },
  cancelBtn: {
    fontSize: 16,
    color: '#666',
    paddingLeft: 8,
  },
});

// Avatar Component
const Avatar = ({ uri, size = 50, initials = '?' }) => {
  const [error, setError] = useState(false);
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: '#ddd' }}>
      {!error ? (
        <Image
          source={{ uri }}
          style={{ width: size, height: size }}
          onError={() => setError(true)}
        />
      ) : (
        <View style={{ width: size, height: size, backgroundColor: '#25D366', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontSize: size * 0.36, fontWeight: '700' }}>
            {initials[0]?.toUpperCase() || '?'}
          </Text>
        </View>
      )}
    </View>
  );
};

// FAB Button Component
const FAB = ({ icon, onPress }) => (
  <TouchableOpacity style={fabStyles.fab} onPress={onPress} activeOpacity={0.85}>
    <Text style={fabStyles.fabIcon}>{icon}</Text>
  </TouchableOpacity>
);

const fabStyles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#25D366',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  fabIcon: {
    fontSize: 24,
    color: '#fff',
  },
});

// ─────────────────────────────────────────────
//  SCREEN 1 — CHATS
// ─────────────────────────────────────────────

const ChatsScreen = () => {
  const [filter, setFilter] = useState('All');
  const [searchText, setSearchText] = useState('');
  const filters = ['All', 'Unread', 'Favourites', 'Groups'];

  const filteredChats = chatsData.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(searchText.toLowerCase());
    if (filter === 'Unread') return matchSearch && c.unread > 0;
    if (filter === 'Groups') return matchSearch && c.name.includes('Group');
    return matchSearch;
  });

  const renderChatItem = ({ item }) => (
    <TouchableOpacity style={chatStyles.chatItem} activeOpacity={0.7}>
      <Avatar uri={item.avatar} size={50} initials={item.name} />
      <View style={chatStyles.chatInfo}>
        <View style={chatStyles.chatTop}>
          <Text style={chatStyles.chatName} numberOfLines={1}>{item.name}</Text>
          <Text style={[chatStyles.chatTime, item.unread > 0 && chatStyles.unreadTime]}>
            {item.time}
          </Text>
        </View>
        <View style={chatStyles.chatBottom}>
          <Text style={chatStyles.chatMsg} numberOfLines={1}>{item.lastMsg}</Text>
          <View style={chatStyles.chatBadgeRow}>
            {item.muted && <Text style={chatStyles.muteIcon}>🔕</Text>}
            {item.unread > 0 && (
              <View style={chatStyles.badge}>
                <Text style={chatStyles.badgeText}>{item.unread}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={chatStyles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <AppHeader title="WhatsApp" />

      {/* Search Bar */}
      <View style={chatStyles.searchContainer}>
        <Text style={chatStyles.searchIcon}>🔍</Text>
        <TextInput
          style={chatStyles.searchInput}
          placeholder="Search..."
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor="#999"
        />
      </View>

      {/* Filter Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={chatStyles.filterRow}
        contentContainerStyle={{ paddingHorizontal: 12, paddingVertical: 8 }}
      >
        {filters.map((f) => (
          <TouchableOpacity
            key={f}
            style={[chatStyles.filterBtn, filter === f && chatStyles.filterBtnActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[chatStyles.filterText, filter === f && chatStyles.filterTextActive]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={chatStyles.filterBtn}>
          <Text style={chatStyles.filterText}>＋</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Archived */}
      <TouchableOpacity style={chatStyles.archivedRow}>
        <Text style={chatStyles.archiveIcon}>📥</Text>
        <Text style={chatStyles.archivedText}>Archived</Text>
      </TouchableOpacity>

      {/* Chat List */}
      <FlatList
        data={filteredChats}
        keyExtractor={(item) => item.id}
        renderItem={renderChatItem}
        ItemSeparatorComponent={() => <View style={chatStyles.separator} />}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 60 }}>
            <Text style={{ color: '#999', fontSize: 15 }}>No chats found</Text>
          </View>
        }
      />

      <FAB icon="💬" onPress={() => {}} />
    </SafeAreaView>
  );
};

const chatStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    marginHorizontal: 12,
    marginTop: 10,
    marginBottom: 2,
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  searchIcon: { fontSize: 14, marginRight: 6, color: '#999' },
  searchInput: { flex: 1, fontSize: 15, color: '#333' },
  filterRow: { flexGrow: 0 },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 8,
    backgroundColor: '#fff',
  },
  filterBtnActive: { backgroundColor: '#d9fce8', borderColor: '#25D366' },
  filterText: { fontSize: 13, color: '#555' },
  filterTextActive: { color: '#128C7E', fontWeight: '600' },
  archivedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  archiveIcon: { fontSize: 18, marginRight: 14 },
  archivedText: { fontSize: 15, color: '#555' },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  chatInfo: { flex: 1, marginLeft: 12 },
  chatTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chatName: { fontSize: 16, fontWeight: '600', color: '#111', flex: 1, marginRight: 8 },
  chatTime: { fontSize: 12, color: '#999' },
  unreadTime: { color: '#25D366' },
  chatBottom: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 3 },
  chatMsg: { fontSize: 13, color: '#777', flex: 1, marginRight: 8 },
  chatBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  muteIcon: { fontSize: 12 },
  badge: {
    backgroundColor: '#25D366',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  separator: { height: 0.5, backgroundColor: '#f0f0f0', marginLeft: 78 },
});

// ─────────────────────────────────────────────
//  SCREEN 2 — UPDATES (Status + Channels)
// ─────────────────────────────────────────────

const UpdatesScreen = () => {
  const [followedChannels, setFollowedChannels] = useState([]);

  const toggleFollow = (id) => {
    setFollowedChannels((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  return (
    <SafeAreaView style={updatesStyles.screen}>
      <AppHeader title="Updates" showSearch showCamera showMenu />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Status Section */}
        <Text style={updatesStyles.sectionTitle}>Status</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={updatesStyles.statusScroll}>
          {/* My Status */}
          <TouchableOpacity style={updatesStyles.myStatusCard}>
            <View style={updatesStyles.myAvatarWrap}>
              <Avatar uri="https://i.pravatar.cc/150?img=10" size={64} initials="Me" />
              <View style={updatesStyles.addDot}><Text style={{ color: '#fff', fontSize: 14, fontWeight: '700' }}>+</Text></View>
            </View>
            <Text style={updatesStyles.statusName}>Add status</Text>
          </TouchableOpacity>

          {statusData.map((s) => (
            <TouchableOpacity key={s.id} style={updatesStyles.statusCard}>
              <View style={[updatesStyles.statusRing, s.viewed && updatesStyles.viewedRing]}>
                <Avatar uri={s.avatar} size={60} initials={s.name} />
              </View>
              <Text style={updatesStyles.statusName} numberOfLines={1}>{s.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Channels Section */}
        <View style={updatesStyles.channelsHeader}>
          <Text style={updatesStyles.sectionTitle}>Channels</Text>
          <TouchableOpacity>
            <Text style={updatesStyles.exploreBtn}>Explore</Text>
          </TouchableOpacity>
        </View>

        {/* Unavailable Channel Notice */}
        <View style={updatesStyles.unavailableCard}>
          <View style={updatesStyles.unavailableAvatar}>
            <Text style={{ fontSize: 22 }}>💀</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={updatesStyles.unavailableName}>DEATH ☠ Free Online Cou…</Text>
            <Text style={updatesStyles.unavailableMsg}>🚫 This channel is no longer available</Text>
          </View>
          <Text style={updatesStyles.channelDate}>09/02/2026</Text>
        </View>

        <Text style={updatesStyles.findChannelsText}>Find channels to follow</Text>

        {channelsData.map((ch) => (
          <View key={ch.id} style={updatesStyles.channelRow}>
            <Avatar uri={ch.avatar} size={46} initials={ch.name} />
            <View style={updatesStyles.channelInfo}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={updatesStyles.channelName} numberOfLines={1}>{ch.name}</Text>
                {ch.verified && <Text style={{ color: '#25D366', marginLeft: 4 }}>✔</Text>}
              </View>
              <Text style={updatesStyles.channelFollowers}>{ch.followers}</Text>
            </View>
            <TouchableOpacity
              style={[
                updatesStyles.followBtn,
                followedChannels.includes(ch.id) && updatesStyles.followingBtn,
              ]}
              onPress={() => toggleFollow(ch.id)}
            >
              <Text style={[
                updatesStyles.followBtnText,
                followedChannels.includes(ch.id) && updatesStyles.followingBtnText,
              ]}>
                {followedChannels.includes(ch.id) ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ padding: 6 }}>
              <Text style={{ color: '#aaa', fontSize: 16 }}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <FAB icon="✏️" onPress={() => {}} />
    </SafeAreaView>
  );
};

const updatesStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#111', paddingHorizontal: 16, marginTop: 16, marginBottom: 10 },
  statusScroll: { paddingLeft: 12, marginBottom: 8 },
  myStatusCard: { alignItems: 'center', marginRight: 12, width: 76 },
  myAvatarWrap: { position: 'relative', marginBottom: 6 },
  addDot: {
    position: 'absolute', bottom: 0, right: 0,
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: '#25D366',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#fff',
  },
  statusCard: { alignItems: 'center', marginRight: 12, width: 76 },
  statusRing: { padding: 3, borderRadius: 36, borderWidth: 3, borderColor: '#25D366', marginBottom: 6 },
  viewedRing: { borderColor: '#ccc' },
  statusName: { fontSize: 12, color: '#333', textAlign: 'center' },
  channelsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 16 },
  exploreBtn: { fontSize: 14, color: '#128C7E', fontWeight: '600', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: '#f0f0f0' },
  unavailableCard: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 0.5, borderColor: '#eee' },
  unavailableAvatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: '#222', alignItems: 'center', justifyContent: 'center' },
  unavailableName: { fontSize: 14, fontWeight: '600', color: '#111' },
  unavailableMsg: { fontSize: 13, color: '#999', marginTop: 2 },
  channelDate: { fontSize: 11, color: '#999', marginLeft: 8 },
  findChannelsText: { fontSize: 13, color: '#888', paddingHorizontal: 16, marginTop: 16, marginBottom: 8 },
  channelRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 0.5, borderColor: '#f0f0f0' },
  channelInfo: { flex: 1, marginLeft: 12 },
  channelName: { fontSize: 15, fontWeight: '600', color: '#111', maxWidth: 160 },
  channelFollowers: { fontSize: 12, color: '#777', marginTop: 2 },
  followBtn: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20, backgroundColor: '#f0f0f0', marginRight: 6 },
  followingBtn: { backgroundColor: '#d9fce8' },
  followBtnText: { fontSize: 13, color: '#333', fontWeight: '600' },
  followingBtnText: { color: '#128C7E' },
});

// ─────────────────────────────────────────────
//  SCREEN 3 — CALLS
// ─────────────────────────────────────────────

const CallsScreen = () => {
  const callIcon = (type) => {
    if (type === 'missed') return '↙';
    if (type === 'outgoing') return '↗';
    return '↙';
  };
  const callColor = (type) => (type === 'missed' ? '#e53935' : type === 'outgoing' ? '#25D366' : '#25D366');

  const renderCallItem = ({ item }) => (
    <TouchableOpacity style={callStyles.callItem} activeOpacity={0.7}>
      <Avatar uri={item.avatar} size={48} initials={item.name} />
      <View style={callStyles.callInfo}>
        <Text style={[callStyles.callName, item.type === 'missed' && callStyles.missedText]}>
          {item.name}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 3 }}>
          <Text style={{ color: callColor(item.type), fontSize: 14, marginRight: 4 }}>
            {callIcon(item.type)}
          </Text>
          <Text style={callStyles.callTime}>{item.time}</Text>
        </View>
      </View>
      <TouchableOpacity style={callStyles.phoneBtn}>
        <Text style={callStyles.phoneIcon}>📞</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={callStyles.screen}>
      <AppHeader title="Calls" showSearch showCamera showMenu />

      {/* Quick Action Buttons */}
      <View style={callStyles.quickActions}>
        {[
          { icon: '📞', label: 'Call' },
          { icon: '📅', label: 'Schedule' },
          { icon: '⌨️', label: 'Keypad' },
          { icon: '🤍', label: 'Favorites' },
        ].map((action) => (
          <TouchableOpacity key={action.label} style={callStyles.actionBtn}>
            <View style={callStyles.actionCircle}>
              <Text style={callStyles.actionIcon}>{action.icon}</Text>
            </View>
            <Text style={callStyles.actionLabel}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={callStyles.recentTitle}>Recent</Text>

      <FlatList
        data={callsData}
        keyExtractor={(item) => item.id}
        renderItem={renderCallItem}
        ItemSeparatorComponent={() => <View style={{ height: 0.5, backgroundColor: '#f0f0f0', marginLeft: 76 }} />}
      />

      <FAB icon="📲" onPress={() => {}} />
    </SafeAreaView>
  );
};

const callStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderBottomWidth: 0.5,
    borderColor: '#eee',
  },
  actionBtn: { alignItems: 'center' },
  actionCircle: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: '#f0f0f0',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 6,
  },
  actionIcon: { fontSize: 22 },
  actionLabel: { fontSize: 12, color: '#555' },
  recentTitle: { fontSize: 18, fontWeight: '700', color: '#111', paddingHorizontal: 16, paddingVertical: 12 },
  callItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  callInfo: { flex: 1, marginLeft: 12 },
  callName: { fontSize: 16, fontWeight: '500', color: '#111' },
  missedText: { color: '#e53935' },
  callTime: { fontSize: 13, color: '#777' },
  phoneBtn: { padding: 8 },
  phoneIcon: { fontSize: 20 },
});

// ─────────────────────────────────────────────
//  BOTTOM TAB NAVIGATOR
// ─────────────────────────────────────────────

const Tab = createBottomTabNavigator();

const TabIcon = ({ label, focused }) => {
  const icons = {
    Chats: focused ? '💬' : '💬',
    Calls: focused ? '📞' : '📞',
    Updates: focused ? '🔄' : '🔄',
    Tools: focused ? '🛠️' : '🛠️',
  };
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>{icons[label]}</Text>
    </View>
  );
};

// ─────────────────────────────────────────────
//  APP ROOT
// ─────────────────────────────────────────────

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon label={route.name} focused={focused} />,
          tabBarActiveTintColor: '#128C7E',
          tabBarInactiveTintColor: '#888',
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopWidth: 0.5,
            borderTopColor: '#e0e0e0',
            height: 60,
            paddingBottom: 8,
            paddingTop: 4,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
        })}
      >
        <Tab.Screen name="Chats" component={ChatsScreen} />
        <Tab.Screen name="Updates" component={UpdatesScreen} />
        <Tab.Screen name="Calls" component={CallsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}