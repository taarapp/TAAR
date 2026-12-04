 import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput, Image,
  TouchableOpacity, FlatList, SafeAreaView,
  ScrollView, Modal, Alert
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const RED = '#E60000';
const BG = '#0B0B0E';
const CARD = '#15151B';
const BORDER = '#23232D';

const L = {
  en: {
    tag: 'Fast • Sleek • Private', reg: 'Create Account', log: 'Sign In',
    back: '← Back', name: 'Full Name', user: 'Username', pass: 'Password',
    story: 'My Story', online: '● Online', msg: 'Message...', rec: 'Recording... Tap ✓',
    call: 'Calling...', end: 'End Call', chats: 'Chats', calls: 'Calls',
    prof: 'Profile', admin: '🛡️ Admin Panel', out: 'Sign Out', find: 'Add Friends (@username)',
    addBtn: '+ Add', sentBtn: 'Requested', acceptBtn: 'Accept ✓', reqTitle: 'Friend Requests',
    pickPic: '📷 Change Profile Photo', pickStory: '🖼️ Choose Photo for Story'
  },
  so: {
    tag: 'Degdeg • Qurux • Asturnaan', reg: 'Sameyso Akoon', log: 'Soo Gal',
    back: '← Dib u noqo', name: 'Magacaaga', user: 'Username', pass: 'Password',
    story: 'My Story', online: '● Online', msg: 'Qor fariin...', rec: 'Duubaya... Riix ✓',
    call: 'Wacaya...', end: 'Jooji', chats: 'Chats', calls: 'Calls',
    prof: 'Profile', admin: '🛡️ Maamulka', out: 'Ka Bax', find: 'Ku Dar Saaxiib (@username)',
    addBtn: '+ Add', sentBtn: 'La Diray', acceptBtn: 'Accept ✓', reqTitle: 'Codsiyada Saaxiibtinimo',
    pickPic: '📷 Beddel Sawirka Profile-ka', pickStory: '🖼️ Ka Soo Dooro Sawir Story-ga'
  },
  ar: {
    tag: 'سريع • أنيق • خاص', reg: 'إنشاء حساب', log: 'دخول',
    back: 'رجوع ←', name: 'الاسم الكامل', user: 'اسم المستخدم', pass: 'كلمة المرور',
    story: 'قصتي', online: '● متصل', msg: 'اكتب رسالة...', rec: 'تسجيل... اضغط ✓',
    call: 'جاري الاتصال...', end: 'إنهاء', chats: 'الدردشات', calls: 'المكالمات',
    prof: 'حسابي', admin: '🛡️ الإدارة', out: 'خروج', find: 'إضافة أصدقاء',
    addBtn: '+ إضافة', sentBtn: 'تم الطلب', acceptBtn: 'قبول ✓', reqTitle: 'طلبات الصداقة',
    pickPic: '📷 تغيير الصورة', pickStory: '🖼️ اختر صورة للقصة'
  },
};
export default function App() {
  const [lang, setLang] = useState('en');
  const t = L[lang];
  const [scr, setScr] = useState('welcome');
  const [signup, setSignup] = useState(true);
  const [tab, setTab] = useState('chats');
  const [me, setMe] = useState(null);
  const [name, setName] = useState('');
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [myAvatar, setMyAvatar] = useState(null);

  const [users, setUsers] = useState([
    { id: '1', name: 'Ahmed Abees', user: 'ahmedabees', online: true },
    { id: '2', name: 'Amina Hassan', user: 'amina_h', online: true },
    { id: '3', name: 'Sahal Maxamed', user: 'sahal252', online: true },
    { id: '4', name: 'Fardowsa Ahmed', user: 'fardowsa_a', online: true },
    { id: '5', name: 'Khalid Omar', user: 'khalid_o', online: false },
  ]);

  const [friends, setFriends] = useState(['amina_h', 'sahal252']);
  const [incomingReqs, setIncomingReqs] = useState(['fardowsa_a']);
  const [sentReqs, setSentReqs] = useState([]);

  const [stories, setStories] = useState([
    { id: 's1', name: 'Khalid', user: 'khalid_o', text: 'Subax wanaagsan TAAR! ☀️', photo: null },
    { id: 's2', name: 'Amina', user: 'amina_h', text: 'Hargeisa maanta waa jawi qurux badan 🌙', photo: null },
  ]);
  const [stTxt, setStTxt] = useState('');
  const [stPhoto, setStPhoto] = useState(null);
  const [stOpen, setStOpen] = useState(false);
   
  const [chats, setChats] = useState({
    amina_h: [{ id: '1', sender: 'amina_h', type: 'text', text: 'Waan kuu soo dirayaa sawirka', time: '09:10' }],
    sahal252: [{ id: '1', sender: 'sahal252', type: 'text', text: 'Asc sxb! Try voice note 🎤', time: '08:45' }],
  });
  const [peer, setPeer] = useState(null);
  const [msg, setMsg] = useState('');
  const [rec, setRec] = useState(false);
  const [calls, setCalls] = useState([
    { id: 'c1', name: 'Amina Hassan', type: 'Voice Call', time: '09:15' },
  ]);
  const [findOpen, setFindOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [banner, setBanner] = useState('');
  const [banIn, setBanIn] = useState('');

  const pickImage = async (target) => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });
    if (!res.canceled && res.assets && res.assets.length > 0) {
      const uri = res.assets[0].uri;
      if (target === 'avatar') setMyAvatar(uri);
      if (target === 'story') setStPhoto(uri);
      if (target === 'chat') send(uri, 'photo');
    }
  };

  const auth = () => {
    const u = user.trim().toLowerCase().replace(/^@+/, '');
    if (!u || !pass) return Alert.alert('Alert', 'Enter Username & Password');
    const found = users.find((x) => x.user === u);
    const acc = found || {
      id: Date.now().toString(),
      name: name.trim() || u.toUpperCase(),
      user: u,
      online: true,
    };
    if (!found) setUsers([...users, acc]);
    setMe(acc);
    setScr('main');
  };

  const send = (txt, type = 'text') => {
    const val = txt || msg.trim();
    if (!val || !peer) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const prev = chats[peer.user] || [];
    setChats({
      ...chats,
      [peer.user]: [...prev, { id: Date.now().toString(), sender: me.user, type, text: val, time: now }],
    });
    if (!txt) setMsg('');
  };

  const sendFriendReq = (uName) => {
    if (!sentReqs.includes(uName)) setSentReqs([...sentReqs, uName]);
  };

  const acceptFriendReq = (uName) => {
    setIncomingReqs(incomingReqs.filter((x) => x !== uName));
    if (!friends.includes(uName)) setFriends([...friends, uName]);
  };
  const LangBar = () => (
    <View style={s.lRow}>
      {[['en', 'English'], ['so', 'Soomaali'], ['ar', 'العربية']].map(([k, v]) => (
        <TouchableOpacity key={k} style={[s.lBtn, lang === k && { backgroundColor: RED }]} onPress={() => setLang(k)}>
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12 }}>{v}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  if (scr === 'welcome') return (
    <SafeAreaView style={s.c}>
      <View style={{ paddingTop: 15 }}><LangBar /></View>
      <View style={s.mid}>
        <View style={s.logo}><Text style={s.logoT}>T</Text></View>
        <Text style={s.brand}>TAAR</Text>
        <Text style={s.sub}>{t.tag}</Text>
        <TouchableOpacity style={s.btn} onPress={() => { setSignup(true); setScr('auth'); }}><Text style={s.btnT}>{t.reg}</Text></TouchableOpacity>
        <TouchableOpacity style={s.btn2} onPress={() => { setSignup(false); setScr('auth'); }}><Text style={{ color: '#ccc' }}>{t.log}</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  if (scr === 'auth') return (
    <SafeAreaView style={s.c}>
      <ScrollView contentContainerStyle={s.pad}>
        <TouchableOpacity onPress={() => setScr('welcome')}><Text style={{ color: RED, marginBottom: 20 }}>{t.back}</Text></TouchableOpacity>
        <Text style={s.h1}>{signup ? t.reg : t.log}</Text>
        {signup && <TextInput style={s.in} placeholder={t.name} placeholderTextColor="#666" value={name} onChangeText={setName} />}
        <TextInput style={s.in} placeholder={t.user} placeholderTextColor="#666" autoCapitalize="none" value={user} onChangeText={setUser} />
        <TextInput style={s.in} placeholder={t.pass} placeholderTextColor="#666" secureTextEntry value={pass} onChangeText={setPass} />
        <TouchableOpacity style={s.btn} onPress={auth}><Text style={s.btnT}>{signup ? t.reg : t.log}</Text></TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );

  if (scr === 'call' && peer) return (
    <SafeAreaView style={[s.c, s.mid]}>
      <Text style={{ color: RED, fontWeight: 'bold' }}>TAAR HD CALL</Text>
      <View style={[s.logo, { borderRadius: 45, marginTop: 25 }]}><Text style={s.logoT}>{peer.name.slice(0, 1)}</Text></View>
      <Text style={s.h1}>{peer.name}</Text>
      <Text style={{ color: RED, marginVertical: 15 }}>{t.call}</Text>
      <TouchableOpacity style={s.btn} onPress={() => setScr('chat')}><Text style={s.btnT}>{t.end}</Text></TouchableOpacity>
    </SafeAreaView>
  );
  if (scr === 'chat' && peer) return (
    <SafeAreaView style={s.c}>
      <View style={s.bar}>
        <TouchableOpacity onPress={() => setScr('main')}><Text style={{ color: RED, fontSize: 22 }}>←</Text></TouchableOpacity>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>{peer.name}</Text>
          <Text style={{ color: '#22C55E', fontSize: 12 }}>{t.online}</Text>
        </View>
        <TouchableOpacity onPress={() => { setCalls([{ id: Date.now().toString(), name: peer.name, type: 'Voice', time: 'Now' }, ...calls]); setScr('call'); }}><Text style={{ fontSize: 20 }}>📞</Text></TouchableOpacity>
      </View>
      <FlatList
        data={chats[peer.user] || []}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 15 }}
        renderItem={({ item }) => (
          <View style={[s.bub, item.sender === me.user ? s.myB : s.thB]}>
            {item.type === 'photo' ? (
              <Image source={{ uri: item.text }} style={{ width: 190, height: 190, borderRadius: 12 }} />
            ) : (
              <Text style={{ color: '#fff' }}>{item.type === 'voice' ? '▶️ ▂▄▆█▄▂ 0:08 Voice' : item.text}</Text>
            )}
          </View>
        )}
      />
      <View style={s.bar}>
        <TouchableOpacity onPress={() => pickImage('chat')} style={{ marginRight: 8 }}><Text style={{ fontSize: 20 }}>📷</Text></TouchableOpacity>
        {rec ? <Text style={{ color: RED, flex: 1, fontWeight: 'bold' }}>🔴 {t.rec}</Text> : <TextInput style={[s.in, { flex: 1, marginBottom: 0 }]} placeholder={t.msg} placeholderTextColor="#666" value={msg} onChangeText={setMsg} />}
        {msg.trim() ? (
          <TouchableOpacity style={s.sBtn} onPress={() => send()}><Text style={{ color: '#fff' }}>➤</Text></TouchableOpacity>
        ) : (
          <TouchableOpacity style={[s.sBtn, rec && { backgroundColor: '#22C55E' }]} onPress={() => { if (!rec) setRec(true); else { setRec(false); send('Voice', 'voice'); } }}><Text>{rec ? '✓' : '🎤'}</Text></TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );

  if (scr === 'admin') return (
    <SafeAreaView style={s.c}>
      <ScrollView contentContainerStyle={s.pad}>
        <TouchableOpacity onPress={() => setScr('main')}><Text style={{ color: RED, marginBottom: 15 }}>{t.back}</Text></TouchableOpacity>
        <Text style={s.h1}>{t.admin}</Text>
        <View style={s.card}><Text style={{ color: RED, fontSize: 28, fontWeight: 'bold' }}>{users.length}</Text><Text style={{ color: '#888' }}>Users</Text></View>
        <TextInput style={[s.in, { marginTop: 15 }]} placeholder="Banner text..." placeholderTextColor="#666" value={banIn} onChangeText={setBanIn} />
        <TouchableOpacity style={s.btn} onPress={() => { setBanner(banIn); Alert.alert('OK', 'Published'); }}><Text style={s.btnT}>Publish</Text></TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
  const myFriends = users.filter((u) => u.user !== me?.user && friends.includes(u.user));
  const reqUsers = users.filter((u) => incomingReqs.includes(u.user));

  return (
    <SafeAreaView style={s.c}>
      <View style={s.bar}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={s.miniT}><Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>T</Text></View>
          <Text style={s.brand}>TAAR</Text>
        </View>
        <Text style={{ color: RED, fontWeight: 'bold' }}>@{me?.user}</Text>
      </View>
      {banner ? <View style={{ backgroundColor: '#2A0808', padding: 10 }}><Text style={{ color: '#fff' }}>📢 {banner}</Text></View> : null}

      {tab === 'chats' && (
        <View style={{ flex: 1 }}>
          <Text style={s.secLbl}>Stories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ maxHeight: 88, paddingLeft: 14, borderBottomWidth: 1, borderColor: BORDER }}>
            <TouchableOpacity style={{ alignItems: 'center', marginRight: 16 }} onPress={() => setStOpen(true)}>
              <View style={[s.st, { backgroundColor: RED }]}>
                {myAvatar ? <Image source={{ uri: myAvatar }} style={s.stImg} /> : <Text style={{ color: '#fff', fontSize: 24, fontWeight: 'bold' }}>+</Text>}
              </View>
              <Text style={s.stT}>{t.story}</Text>
            </TouchableOpacity>
            {stories.map((x) => (
              <TouchableOpacity key={x.id} style={{ alignItems: 'center', marginRight: 16 }} onPress={() => Alert.alert(x.name, x.text)}>
                <View style={s.st}>
                  {x.photo ? <Image source={{ uri: x.photo }} style={s.stImg} /> : <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>{x.name.slice(0, 1)}</Text>}
                </View>
                <Text style={s.stT}>{x.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {reqUsers.length > 0 && (
            <View style={{ backgroundColor: '#1C1014', padding: 10, borderBottomWidth: 1, borderColor: RED }}>
              <Text style={{ color: RED, fontWeight: 'bold', fontSize: 12, marginBottom: 6 }}>{t.reqTitle} ({reqUsers.length})</Text>
              {reqUsers.map((r) => (
                <View key={r.id} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 4 }}>
                  <Text style={{ color: '#fff', fontWeight: 'bold' }}>{r.name} (@{r.user})</Text>
                  <TouchableOpacity style={s.accBtn} onPress={() => acceptFriendReq(r.user)}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12 }}>{t.acceptBtn}</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
          <FlatList
            data={myFriends}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => {
              const list = chats[item.user] || [];
              const last = list[list.length - 1];
              return (
                <TouchableOpacity style={s.chatRow} onPress={() => { setPeer(item); setScr('chat'); }}>
                  <View style={s.av}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>{item.name.slice(0, 1)}</Text>
                    {item.online && <View style={s.dot} />}
                  </View>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 15 }}>{item.name}</Text>
                    <Text style={{ color: '#999', fontSize: 13 }} numberOfLines={1}>{last ? (last.type === 'photo' ? '📷 Photo' : last.text) : `@${item.user}`}</Text>
                  </View>
                  <Text style={{ color: '#777', fontSize: 11 }}>{last ? last.time : 'New'}</Text>
                </TouchableOpacity>
              );
            }}
          />
          <TouchableOpacity style={s.fab} onPress={() => setFindOpen(true)}><Text style={{ color: '#fff', fontSize: 26 }}>+</Text></TouchableOpacity>
        </View>
      )}

      {tab === 'calls' && (
        <FlatList data={calls} keyExtractor={(i) => i.id} renderItem={({ item }) => (
          <View style={s.chatRow}><Text style={{ color: '#fff', flex: 1 }}>{item.name} • {item.type}</Text><Text style={{ color: RED }}>{item.time}</Text></View>
        )} />
      )}

      {tab === 'profile' && (
        <ScrollView contentContainerStyle={s.pad}>
          <View style={[s.card, { alignItems: 'center', marginBottom: 15 }]}>
            <TouchableOpacity onPress={() => pickImage('avatar')} style={[s.av, { width: 80, height: 80, borderRadius: 40, marginBottom: 10 }]}>
              {myAvatar ? <Image source={{ uri: myAvatar }} style={{ width: 80, height: 80, borderRadius: 40 }} /> : <Text style={{ color: '#fff', fontSize: 32, fontWeight: 'bold' }}>{me?.name.slice(0, 1)}</Text>}
            </TouchableOpacity>
            <Text style={s.h1}>{me?.name}</Text>
            <Text style={{ color: RED, marginBottom: 10 }}>@{me?.user}</Text>
            <TouchableOpacity style={s.picBtn} onPress={() => pickImage('avatar')}><Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>{t.pickPic}</Text></TouchableOpacity>
          </View>
          <LangBar />
          {me?.user === 'ahmedabees' && (
            <TouchableOpacity style={[s.btn, { marginTop: 20 }]} onPress={() => setScr('admin')}><Text style={s.btnT}>{t.admin}</Text></TouchableOpacity>
          )}
          <TouchableOpacity style={[s.btn2, { marginTop: 10 }]} onPress={() => { setMe(null); setScr('welcome'); }}><Text style={{ color: RED }}>{t.out}</Text></TouchableOpacity>
        </ScrollView>
      )}
      <View style={s.tabs}>
        {[['chats', '💬 ' + t.chats], ['calls', '📞 ' + t.calls], ['profile', '👤 ' + t.prof]].map(([k, v]) => (
          <TouchableOpacity key={k} onPress={() => setTab(k)}><Text style={{ color: tab === k ? RED : '#777', fontWeight: 'bold' }}>{v}</Text></TouchableOpacity>
        ))}
      </View>

      <Modal visible={stOpen} transparent>
        <View style={s.mod}><View style={s.card}>
          <Text style={s.h1}>{t.story}</Text>
          <TouchableOpacity style={s.picBtn} onPress={() => pickImage('story')}><Text style={{ color: '#fff', fontWeight: 'bold' }}>{t.pickStory}</Text></TouchableOpacity>
          {stPhoto && <Image source={{ uri: stPhoto }} style={{ width: '100%', height: 140, borderRadius: 12, marginVertical: 8 }} />}
          <TextInput style={[s.in, { marginTop: 8 }]} placeholder="Story caption..." placeholderTextColor="#666" value={stTxt} onChangeText={setStTxt} />
          <TouchableOpacity style={s.btn} onPress={() => { if (stTxt.trim() || stPhoto) setStories([{ id: Date.now().toString(), name: me.name, user: me.user, text: stTxt || 'Photo Story', photo: stPhoto }, ...stories]); setStTxt(''); setStPhoto(null); setStOpen(false); }}>
            <Text style={s.btnT}>Post</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setStOpen(false)}><Text style={{ color: '#888', textAlign: 'center', marginTop: 8 }}>Close</Text></TouchableOpacity>
        </View></View>
      </Modal>

      <Modal visible={findOpen} transparent>
        <View style={s.mod}><View style={s.card}>
          <Text style={s.h1}>{t.find}</Text>
          <TextInput style={s.in} placeholder="@username..." placeholderTextColor="#666" value={query} onChangeText={setQuery} />
          {users.filter((u) => u.user !== me?.user && !friends.includes(u.user) && u.user.includes(query.toLowerCase())).map((u) => (
            <View key={u.id} style={s.chatRow}>
              <View style={{ flex: 1 }}><Text style={{ color: '#fff', fontWeight: 'bold' }}>{u.name}</Text><Text style={{ color: '#888', fontSize: 12 }}>@{u.user}</Text></View>
              <TouchableOpacity style={s.accBtn} onPress={() => sendFriendReq(u.user)}>
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12 }}>{sentReqs.includes(u.user) ? t.sentBtn : t.addBtn}</Text>
              </TouchableOpacity>
            </View>
          ))}
          <TouchableOpacity onPress={() => setFindOpen(false)}><Text style={{ color: RED, textAlign: 'center', marginTop: 12 }}>Close</Text></TouchableOpacity>
        </View></View>
      </Modal>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  c: { flex: 1, backgroundColor: BG }, mid: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 25 }, pad: { padding: 20, flexGrow: 1 },
  lRow: { flexDirection: 'row', backgroundColor: CARD, padding: 4, borderRadius: 20, alignSelf: 'center', borderWidth: 1, borderColor: BORDER },
  lBtn: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 16 },
  logo: { width: 85, height: 85, borderRadius: 24, backgroundColor: RED, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  logoT: { color: '#fff', fontSize: 44, fontWeight: 'bold' }, miniT: { width: 28, height: 28, borderRadius: 8, backgroundColor: RED, justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  brand: { color: '#fff', fontSize: 22, fontWeight: 'bold', letterSpacing: 2 },
  sub: { color: '#888', marginBottom: 30 }, h1: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  secLbl: { color: '#fff', fontWeight: 'bold', fontSize: 13, paddingLeft: 16, paddingTop: 10, paddingBottom: 8 },
  btn: { backgroundColor: RED, padding: 14, borderRadius: 14, width: '100%', alignItems: 'center', marginVertical: 6 },
  btn2: { backgroundColor: CARD, padding: 14, borderRadius: 14, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: BORDER },
  btnT: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  picBtn: { backgroundColor: '#242433', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12, alignItems: 'center' },
  accBtn: { backgroundColor: RED, paddingVertical: 7, paddingHorizontal: 14, borderRadius: 12 },
  in: { backgroundColor: CARD, color: '#fff', padding: 13, borderRadius: 12, borderWidth: 1, borderColor: BORDER, marginBottom: 12 },
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, backgroundColor: CARD, borderBottomWidth: 1, borderColor: BORDER },
  bub: { padding: 12, borderRadius: 14, maxWidth: '75%', marginBottom: 8 }, myB: { backgroundColor: RED, alignSelf: 'flex-end' }, thB: { backgroundColor: CARD, alignSelf: 'flex-start' },
  sBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: RED, justifyContent: 'center', alignItems: 'center', marginLeft: 8 },
  st: { width: 54, height: 54, borderRadius: 27, borderWidth: 2, borderColor: RED, justifyContent: 'center', alignItems: 'center', backgroundColor: CARD, overflow: 'hidden' },
  stImg: { width: 54, height: 54, borderRadius: 27 }, stT: { color: '#ccc', fontSize: 11, marginTop: 4 },
  chatRow: { flexDirection: 'row', alignItems: 'center', padding: 14, borderBottomWidth: 1, borderColor: BORDER },
  av: { width: 48, height: 48, borderRadius: 24, backgroundColor: RED, justifyContent: 'center', alignItems: 'center' },
  dot: { position: 'absolute', right: 0, bottom: 0, width: 13, height: 13, borderRadius: 7, backgroundColor: '#22C55E', borderWidth: 2, borderColor: BG },
  fab: { position: 'absolute', right: 20, bottom: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: RED, justifyContent: 'center', alignItems: 'center', elevation: 6 },
  card: { backgroundColor: CARD, padding: 20, borderRadius: 16, borderWidth: 1, borderColor: BORDER },
  tabs: { flexDirection: 'row', justifyContent: 'space-around', padding: 14, backgroundColor: CARD, borderTopWidth: 1, borderColor: BORDER },
  mod: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', padding: 20 },
});
