import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Video,
  VideoOff,
  Mic,
  MicOff,
  MonitorUp,
  MonitorOff,
  PenTool,
  FileText,
  MessageSquare,
  BarChart2,
  Users,
  Hand,
  Send,
  Copy,
  Check,
  Pin,
  Play,
  Square,
  ExternalLink,
  CheckSquare,
  Square as EmptySquare,
  Plus,
  Volume2,
  VolumeX,
  Share2,
  BellRing
} from 'lucide-react';
import {
  LiveChatMessage,
  LiveParticipant,
  LivePoll,
  LiveSession,
  LiveSignal
} from '../../types';
import { useAuth } from '../../context/AuthContext';
import { liveSessionService } from '../../services/liveSessionService';
import { LiveWhiteboard } from './LiveWhiteboard';

interface LiveClassroomRoomProps {
  sessionId: string;
  onExit: () => void;
}

const RTC_CONFIG: RTCConfiguration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' }
  ]
};

interface VideoTileProps {
  stream: MediaStream | null;
  label: string;
  sublabel?: string;
  isLocal?: boolean;
  hasVideo: boolean;
  hasAudio: boolean;
  micLevel?: number;
}

const VideoTile: React.FC<VideoTileProps> = ({
  stream,
  label,
  sublabel,
  isLocal = false,
  hasVideo,
  hasAudio,
  micLevel = 0
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [speakerMuted, setSpeakerMuted] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.srcObject = stream || null;
    if (stream) {
      el.play().catch(() => {
        // Autoplay with audio may need user interaction; muted fallback handled via UI
      });
    }
  }, [stream, hasVideo, hasAudio]);

  return (
    <div className="relative w-full h-full min-h-[220px] rounded-xl bg-[#070B14] border border-slate-800 overflow-hidden flex items-center justify-center">
      <video
        ref={videoRef}
        autoPlay
        muted={isLocal || speakerMuted}
        playsInline
        className={`w-full h-full object-contain ${hasVideo && stream ? 'block' : 'hidden'}`}
      />

      {/* Audio-only live view when mic is active without video */}
      {(!hasVideo || !stream) && hasAudio && (
        <div className="flex flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <Mic className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">{label}</p>
            <p className="text-xs text-emerald-400 mt-0.5">Ovoz efirda (Mikrofon faol)</p>
          </div>
          {isLocal && (
            <div className="w-40 h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-all duration-75"
                style={{ width: `${Math.max(8, Math.min(100, micLevel))}%` }}
              />
            </div>
          )}
        </div>
      )}

      {/* Participant label bar */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
        <div className="px-2.5 py-1 rounded-lg bg-slate-950/85 border border-slate-800/90 text-[11px] font-semibold text-white flex items-center gap-1.5 backdrop-blur-sm">
          {hasAudio ? (
            <Mic className="w-3 h-3 text-emerald-400" />
          ) : (
            <MicOff className="w-3 h-3 text-slate-400" />
          )}
          <span className="truncate max-w-[160px]">{label}</span>
          {sublabel && <span className="text-slate-400">· {sublabel}</span>}
        </div>

        {!isLocal && stream && (
          <button
            type="button"
            onClick={() => setSpeakerMuted(prev => !prev)}
            className="pointer-events-auto p-1.5 rounded-lg bg-slate-950/85 border border-slate-800 text-slate-200 hover:text-white"
            title={speakerMuted ? 'Ovozini yoqish' : 'Ovozini o‘chirish'}
          >
            {speakerMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
          </button>
        )}
      </div>
    </div>
  );
};

function formatElapsed(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function getSafeExternalUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return null;
}

export const LiveClassroomRoom: React.FC<LiveClassroomRoomProps> = ({ sessionId, onExit }) => {
  const { user, profile, role } = useAuth();

  const [session, setSession] = useState<LiveSession | null>(null);
  const [participants, setParticipants] = useState<LiveParticipant[]>([]);
  const [messages, setMessages] = useState<LiveChatMessage[]>([]);
  const [polls, setPolls] = useState<LivePoll[]>([]);
  const [loading, setLoading] = useState(true);

  const [stageTab, setStageTab] = useState<'stage' | 'board' | 'notes'>('stage');
  const [sideTab, setSideTab] = useState<'chat' | 'polls' | 'participants'>('chat');

  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedNotes, setCopiedNotes] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Chat state
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Notes state
  const [notesDraft, setNotesDraft] = useState('');
  const [notesDirty, setNotesDirty] = useState(false);
  const [savingNotes, setSavingNotes] = useState(false);

  // Poll creator state
  const [pollFormOpen, setPollFormOpen] = useState(false);
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState<string[]>(['Ha, tushunarli', 'Qisman', 'Qayta tushuntiring']);

  // Media / WebRTC state
  const [camOn, setCamOn] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [screenOn, setScreenOn] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [mediaNotice, setMediaNotice] = useState<string | null>(null);
  const [mediaShowNewTabHelp, setMediaShowNewTabHelp] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);
  const [pingSentCount, setPingSentCount] = useState<number | null>(null);
  const [localPreviewStream, setLocalPreviewStream] = useState<MediaStream | null>(null);
  const [remoteStreams, setRemoteStreams] = useState<Record<string, MediaStream>>({});

  const localStreamRef = useRef<MediaStream | null>(null);
  const micTrackRef = useRef<MediaStreamTrack | null>(null);
  const camTrackRef = useRef<MediaStreamTrack | null>(null);
  const screenTrackRef = useRef<MediaStreamTrack | null>(null);
  const audioMonitorStopRef = useRef<(() => void) | null>(null);
  const peersRef = useRef<Map<string, RTCPeerConnection>>(new Map());
  const processedSignalsRef = useRef<Set<string>>(new Set());
  const participantsRef = useRef<LiveParticipant[]>([]);

  const myUid = user?.uid || 'guest';
  const myName = profile?.displayName || user?.displayName || 'Foydalanuvchi';
  const isTeacherHost = Boolean(
    session && (session.teacherId === myUid || role === 'admin')
  );
  const myParticipant = participants.find(p => p.uid === myUid);

  // Subscribe to session, participants, chat, polls
  useEffect(() => {
    setLoading(true);
    const unsubSession = liveSessionService.subscribeToSession(sessionId, (s) => {
      setSession(s);
      setLoading(false);
    });
    const unsubParticipants = liveSessionService.subscribeToParticipants(sessionId, (list) => {
      participantsRef.current = list;
      setParticipants(list);
    });
    const unsubMessages = liveSessionService.subscribeToMessages(sessionId, (msgs) => {
      setMessages(msgs);
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
    });
    const unsubPolls = liveSessionService.subscribeToPolls(sessionId, (list) => {
      setPolls(list);
    });

    return () => {
      unsubSession();
      unsubParticipants();
      unsubMessages();
      unsubPolls();
    };
  }, [sessionId]);

  // Keep notes draft synced when user is not actively editing
  useEffect(() => {
    if (session && !notesDirty) {
      setNotesDraft(session.liveNotes || '');
    }
  }, [session?.liveNotes, notesDirty]);

  // Join presence on mount & clean up on unmount
  useEffect(() => {
    if (!user) return;
    const now = new Date().toISOString();
    liveSessionService.joinSession(sessionId, {
      uid: myUid,
      displayName: myName,
      role,
      isOnline: true,
      handRaised: false,
      micEnabled: false,
      camEnabled: false,
      joinedAt: now,
      lastSeenAt: now
    });

    const heartbeat = window.setInterval(() => {
      liveSessionService.updateParticipant(sessionId, myUid, { isOnline: true });
    }, 25000);

    return () => {
      window.clearInterval(heartbeat);
      liveSessionService.leaveSession(sessionId, myUid);
      stopAllLocalMedia();
      peersRef.current.forEach(pc => pc.close());
      peersRef.current.clear();
    };
  }, [sessionId, myUid]);

  // Live session elapsed timer
  useEffect(() => {
    if (!session || session.status !== 'live') {
      setElapsedSeconds(0);
      return;
    }
    const startMs = new Date(session.startedAt || session.scheduledAt || Date.now()).getTime();
    const updateTick = () => {
      const diff = Math.max(0, Math.floor((Date.now() - startMs) / 1000));
      setElapsedSeconds(diff);
    };
    updateTick();
    const timer = window.setInterval(updateTick, 1000);
    return () => window.clearInterval(timer);
  }, [session?.status, session?.startedAt, session?.scheduledAt]);

  // WebRTC Signaling Listener (Multi-peer bidirectional)
  useEffect(() => {
    if (!user || !session) return;

    // Announce presence to online participants
    const others = participantsRef.current.filter(p => p.isOnline && p.uid !== myUid);
    if (others.length > 0) {
      others.forEach(p => {
        void liveSessionService.sendSignal(sessionId, {
          fromUid: myUid,
          toUid: p.uid,
          type: 'ready',
          payload: '{}'
        });
      });
    } else if (session.teacherId && session.teacherId !== myUid) {
      void liveSessionService.sendSignal(sessionId, {
        fromUid: myUid,
        toUid: session.teacherId,
        type: 'ready',
        payload: '{}'
      });
    }

    const unsub = liveSessionService.subscribeToSignals(sessionId, myUid, async (signals: LiveSignal[]) => {
      for (const sig of signals) {
        if (processedSignalsRef.current.has(sig.id)) continue;
        processedSignalsRef.current.add(sig.id);

        try {
          if (sig.type === 'ready') {
            if (localStreamRef.current && localStreamRef.current.getTracks().length > 0) {
              await createOfferForPeer(sig.fromUid);
            }
          } else if (sig.type === 'offer') {
            const pc = getOrCreatePeer(sig.fromUid);
            const desc = JSON.parse(sig.payload);
            const polite = myUid > sig.fromUid;
            if (pc.signalingState !== 'stable' && !polite) {
              continue;
            }
            await pc.setRemoteDescription(new RTCSessionDescription(desc));
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            await liveSessionService.sendSignal(sessionId, {
              fromUid: myUid,
              toUid: sig.fromUid,
              type: 'answer',
              payload: JSON.stringify(answer)
            });
          } else if (sig.type === 'answer') {
            const pc = peersRef.current.get(sig.fromUid);
            if (pc && pc.signalingState === 'have-local-offer') {
              const desc = JSON.parse(sig.payload);
              await pc.setRemoteDescription(new RTCSessionDescription(desc));
            }
          } else if (sig.type === 'candidate') {
            const pc = peersRef.current.get(sig.fromUid);
            if (pc) {
              const candidate = JSON.parse(sig.payload);
              if (candidate) {
                await pc.addIceCandidate(new RTCIceCandidate(candidate)).catch(() => {});
              }
            }
          }
        } catch (err) {
          console.warn('WebRTC signal handling note:', err);
        } finally {
          void liveSessionService.deleteSignal(sessionId, sig.id);
        }
      }
    });

    return () => unsub();
  }, [sessionId, myUid, session?.teacherId]);

  // Ensure late-joining participants receive active local media & clean up disconnected peers
  useEffect(() => {
    const onlineSet = new Set(participants.filter(p => p.isOnline && p.uid !== myUid).map(p => p.uid));

    setRemoteStreams(prev => {
      const next: Record<string, MediaStream> = {};
      let changed = false;
      for (const [uid, stream] of Object.entries(prev)) {
        if (onlineSet.has(uid)) {
          next[uid] = stream;
        } else {
          changed = true;
        }
      }
      return changed ? next : prev;
    });

    if (localStreamRef.current && localStreamRef.current.getTracks().length > 0) {
      for (const p of participants) {
        if (p.isOnline && p.uid !== myUid && !peersRef.current.has(p.uid)) {
          void createOfferForPeer(p.uid).catch(() => {});
        }
      }
    }
  }, [participants, myUid]);

  const getOrCreatePeer = (remoteUid: string): RTCPeerConnection => {
    const existing = peersRef.current.get(remoteUid);
    if (existing && existing.connectionState !== 'closed') return existing;

    const pc = new RTCPeerConnection(RTC_CONFIG);

    pc.onicecandidate = (e) => {
      if (e.candidate) {
        void liveSessionService.sendSignal(sessionId, {
          fromUid: myUid,
          toUid: remoteUid,
          type: 'candidate',
          payload: JSON.stringify(e.candidate.toJSON())
        });
      }
    };

    pc.ontrack = (e) => {
      const incomingStream = (e.streams && e.streams[0]) ? e.streams[0] : new MediaStream([e.track]);
      setRemoteStreams(prev => ({
        ...prev,
        [remoteUid]: incomingStream
      }));
    };

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
        setRemoteStreams(prev => {
          const next = { ...prev };
          delete next[remoteUid];
          return next;
        });
      }
    };

    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => {
        pc.addTrack(track, localStreamRef.current!);
      });
    }

    peersRef.current.set(remoteUid, pc);
    return pc;
  };

  const createOfferForPeer = async (remoteUid: string) => {
    if (remoteUid === myUid) return;
    const pc = getOrCreatePeer(remoteUid);
    const stream = localStreamRef.current;

    const senders = pc.getSenders();
    const audioTrack = stream?.getAudioTracks()[0] || null;
    const videoTrack = stream?.getVideoTracks()[0] || null;

    const audioSender = senders.find(s => s.track?.kind === 'audio');
    if (audioSender) {
      await audioSender.replaceTrack(audioTrack).catch(() => {});
    } else if (audioTrack && stream) {
      pc.addTrack(audioTrack, stream);
    }

    const videoSender = senders.find(s => s.track?.kind === 'video');
    if (videoSender) {
      await videoSender.replaceTrack(videoTrack).catch(() => {});
    } else if (videoTrack && stream) {
      pc.addTrack(videoTrack, stream);
    }

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    await liveSessionService.sendSignal(sessionId, {
      fromUid: myUid,
      toUid: remoteUid,
      type: 'offer',
      payload: JSON.stringify(offer)
    });
  };

  const syncAllOnlinePeers = async () => {
    const targets = participantsRef.current.filter(p => p.isOnline && p.uid !== myUid);
    for (const peer of targets) {
      try {
        await createOfferForPeer(peer.uid);
      } catch (err) {
        console.warn('Peer sync note:', err);
      }
    }
  };

  const rebuildLocalStream = () => {
    const tracks: MediaStreamTrack[] = [];
    if (micTrackRef.current && micTrackRef.current.readyState === 'live') {
      tracks.push(micTrackRef.current);
    }
    const visualTrack = screenTrackRef.current || camTrackRef.current;
    if (visualTrack && visualTrack.readyState === 'live') {
      tracks.push(visualTrack);
    }
    if (tracks.length === 0) {
      localStreamRef.current = null;
      setLocalPreviewStream(null);
    } else {
      const nextStream = new MediaStream(tracks);
      localStreamRef.current = nextStream;
      setLocalPreviewStream(nextStream);
    }
  };

  const startAudioLevelMeter = (track: MediaStreamTrack) => {
    audioMonitorStopRef.current?.();
    audioMonitorStopRef.current = null;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      const source = ctx.createMediaStreamSource(new MediaStream([track]));
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      let rafId = 0;
      const tick = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((sum, v) => sum + v, 0) / data.length;
        setMicLevel(Math.min(100, Math.round((avg / 128) * 100)));
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
      audioMonitorStopRef.current = () => {
        cancelAnimationFrame(rafId);
        source.disconnect();
        ctx.close().catch(() => {});
        setMicLevel(0);
      };
    } catch {
      // ignore if Web Audio unavailable
    }
  };

  const stopAllLocalMedia = () => {
    audioMonitorStopRef.current?.();
    audioMonitorStopRef.current = null;
    micTrackRef.current?.stop();
    camTrackRef.current?.stop();
    screenTrackRef.current?.stop();
    micTrackRef.current = null;
    camTrackRef.current = null;
    screenTrackRef.current = null;
    localStreamRef.current = null;
    setLocalPreviewStream(null);
    setCamOn(false);
    setMicOn(false);
    setScreenOn(false);
  };

  const handleToggleMic = async () => {
    setMediaNotice(null);
    setMediaShowNewTabHelp(false);

    if (!isTeacherHost && session && !session.allowStudentAudio) {
      setMediaNotice("O‘qituvchi hozircha o‘quvchilar mikrofonini cheklab qo‘ygan. Gapirish uchun «Qo‘l ko‘tarish» tugmasini bosing.");
      return;
    }

    if (micOn) {
      audioMonitorStopRef.current?.();
      audioMonitorStopRef.current = null;
      micTrackRef.current?.stop();
      micTrackRef.current = null;
      setMicOn(false);
      rebuildLocalStream();
      await liveSessionService.updateParticipant(sessionId, myUid, { micEnabled: false });
      await syncAllOnlinePeers();
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setMediaNotice("Brauzeringiz mikrofon qurilmasini qo'llab-quvvatlamaydi (HTTPS yoki zamonaviy brauzer talab qilinadi).");
      setMediaShowNewTabHelp(true);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false
      });
      const track = stream.getAudioTracks()[0];
      if (!track) {
        setMediaNotice("Mikrofon audio oqimi topilmadi.");
        return;
      }
      track.onended = () => {
        micTrackRef.current = null;
        setMicOn(false);
        audioMonitorStopRef.current?.();
        rebuildLocalStream();
      };
      micTrackRef.current = track;
      setMicOn(true);
      startAudioLevelMeter(track);
      rebuildLocalStream();
      await liveSessionService.updateParticipant(sessionId, myUid, { micEnabled: true });
      await syncAllOnlinePeers();
    } catch (err: any) {
      const name = err?.name || '';
      if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        setMediaNotice("Qurilmangizda mikrofon topilmadi. Mikrofon ulanganligini tekshiring.");
      } else {
        setMediaNotice("Mikrofonga ruxsat berilmadi. Brauzer manzil satridagi qulf belgisidan ruxsat bering yoki darsni yangi oynada oching.");
        setMediaShowNewTabHelp(true);
      }
    }
  };

  const handleToggleCamera = async () => {
    setMediaNotice(null);
    setMediaShowNewTabHelp(false);

    if (camOn) {
      camTrackRef.current?.stop();
      camTrackRef.current = null;
      setCamOn(false);
      rebuildLocalStream();
      await liveSessionService.updateParticipant(sessionId, myUid, { camEnabled: false });
      await syncAllOnlinePeers();
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setMediaNotice("Brauzeringiz kamera qurilmasini qo'llab-quvvatlamaydi.");
      setMediaShowNewTabHelp(true);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
        audio: false
      });
      const track = stream.getVideoTracks()[0];
      if (!track) {
        setMediaNotice("Kamera video oqimi topilmadi.");
        return;
      }
      // Replace screen share if currently active
      if (screenTrackRef.current) {
        screenTrackRef.current.stop();
        screenTrackRef.current = null;
        setScreenOn(false);
      }
      track.onended = () => {
        camTrackRef.current = null;
        setCamOn(false);
        rebuildLocalStream();
      };
      camTrackRef.current = track;
      setCamOn(true);
      rebuildLocalStream();
      await liveSessionService.updateParticipant(sessionId, myUid, { camEnabled: true });
      await syncAllOnlinePeers();
    } catch (err: any) {
      const name = err?.name || '';
      if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        setMediaNotice("Qurilmada kamera topilmadi. Veb-kamera ulanganligini tekshiring.");
      } else {
        setMediaNotice("Kameraga ruxsat berilmadi yoki ichki oyna cheklovi mavjud. Darsni yangi oynada ochib ruxsat bering.");
        setMediaShowNewTabHelp(true);
      }
    }
  };

  const handleToggleScreenShare = async () => {
    setMediaNotice(null);
    setMediaShowNewTabHelp(false);

    if (screenOn) {
      screenTrackRef.current?.stop();
      screenTrackRef.current = null;
      setScreenOn(false);
      rebuildLocalStream();
      await syncAllOnlinePeers();
      return;
    }

    if (!navigator.mediaDevices?.getDisplayMedia) {
      setMediaNotice("Ushbu brauzerda ekran ulashish qo'llab-quvvatlanmaydi.");
      setMediaShowNewTabHelp(true);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      const track = stream.getVideoTracks()[0];
      if (!track) {
        setMediaNotice("Ekran tasviri olinmadi.");
        return;
      }
      if (camTrackRef.current) {
        camTrackRef.current.stop();
        camTrackRef.current = null;
        setCamOn(false);
        await liveSessionService.updateParticipant(sessionId, myUid, { camEnabled: false });
      }
      track.onended = () => {
        screenTrackRef.current = null;
        setScreenOn(false);
        rebuildLocalStream();
        void syncAllOnlinePeers();
      };
      screenTrackRef.current = track;
      setScreenOn(true);
      rebuildLocalStream();
      await syncAllOnlinePeers();
    } catch (err: any) {
      const name = err?.name || '';
      if (name === 'AbortError' || err?.message?.includes('Permission dismissed')) {
        setMediaNotice("Ekran ulashish bekor qilindi.");
      } else {
        setMediaNotice("Ekran ulashishga brauzer yoki oyna cheklovi ruxsat bermadi. Darsni yangi oynada ochib ulashishingiz mumkin.");
        setMediaShowNewTabHelp(true);
      }
    }
  };

  const handleShareClassroom = async () => {
    if (!session) return;
    const shareUrl = `${window.location.origin}/?tab=live-sessions&room=${encodeURIComponent(session.roomCode)}`;
    const shareText = `NextGen English · Jonli dars: «${session.title}»\nUstoz: ${session.teacherName}\nXona kodi: ${session.roomCode}\nKirish havolasi: ${shareUrl}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: session.title,
          text: shareText,
          url: shareUrl
        });
      }
    } catch {
      // ignore user cancel or unsupported share
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setSharedCopied(true);
      setTimeout(() => setSharedCopied(false), 2500);
    } catch {
      setMediaNotice(`Xona kodi: ${session.roomCode} · Havola: ${shareUrl}`);
    }
  };

  const handleNotifyStudentsNow = async () => {
    if (!session || !isTeacherHost) return;
    const count = await liveSessionService.notifyStudentsSessionStarted(session, true);
    setPingSentCount(count);
    setTimeout(() => setPingSentCount(null), 3500);
  };

  // Handlers
  const handleCopyCode = () => {
    if (!session?.roomCode) return;
    navigator.clipboard.writeText(session.roomCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleStartLive = async () => {
    if (!session || !isTeacherHost) return;
    await liveSessionService.updateSession(session.id, {
      status: 'live',
      startedAt: session.startedAt || new Date().toISOString()
    });
  };

  const handleEndSession = async () => {
    if (!session || !isTeacherHost) return;
    stopAllLocalMedia();
    await liveSessionService.updateSession(session.id, {
      status: 'ended',
      endedAt: new Date().toISOString()
    });
  };

  const handleToggleHand = async () => {
    const next = !(myParticipant?.handRaised);
    await liveSessionService.updateParticipant(sessionId, myUid, {
      handRaised: next,
      handRaisedAt: next ? new Date().toISOString() : ''
    });
  };

  const handleLowerStudentHand = async (studentUid: string) => {
    if (!isTeacherHost) return;
    await liveSessionService.updateParticipant(sessionId, studentUid, {
      handRaised: false
    });
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    setChatInput('');
    await liveSessionService.sendMessage(sessionId, {
      senderId: myUid,
      senderName: myName,
      senderRole: role,
      text
    });
  };

  const handlePinMessage = async (text: string) => {
    if (!isTeacherHost || !session) return;
    await liveSessionService.updateSession(session.id, { pinnedMessage: text });
  };

  const handleSaveNotes = async () => {
    if (!isTeacherHost || !session) return;
    setSavingNotes(true);
    try {
      await liveSessionService.updateSession(session.id, { liveNotes: notesDraft });
      setNotesDirty(false);
    } finally {
      setSavingNotes(false);
    }
  };

  const handleCopyNotes = () => {
    navigator.clipboard.writeText(notesDraft || '');
    setCopiedNotes(true);
    setTimeout(() => setCopiedNotes(false), 2000);
  };

  const handleToggleAgendaItem = async (idx: number) => {
    if (!isTeacherHost || !session) return;
    const current = session.completedAgendaIndices || [];
    const next = current.includes(idx) ? current.filter(i => i !== idx) : [...current, idx];
    await liveSessionService.updateSession(session.id, { completedAgendaIndices: next });
  };

  const handleCreatePoll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isTeacherHost || !pollQuestion.trim()) return;
    const validOptions = pollOptions.map(o => o.trim()).filter(Boolean);
    if (validOptions.length < 2) return;
    await liveSessionService.createPoll(sessionId, pollQuestion, validOptions, myUid);
    setPollQuestion('');
    setPollFormOpen(false);
  };

  const handleQuickUnderstandingPoll = async () => {
    if (!isTeacherHost) return;
    await liveSessionService.createPoll(
      sessionId,
      "Hozirgi mavzu va misollar tushunarli bo'ldimi?",
      ['Ha, to‘liq tushundim', 'Qisman tushundim', 'Yana misol kerak'],
      myUid
    );
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-sm text-slate-400">
        Sinxron dars xonasi yuklanmoqda...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="max-w-lg mx-auto my-12 p-8 rounded-2xl bg-[#0F172A] border border-slate-800 text-center space-y-4">
        <h2 className="text-lg font-bold text-white">Dars xonasi topilmadi</h2>
        <p className="text-xs text-slate-400">Ushbu jonli dars o‘chirilgan yoki yakunlangan bo‘lishi mumkin.</p>
        <button
          onClick={onExit}
          className="px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors"
        >
          Ro‘yxatga qaytish
        </button>
      </div>
    );
  }

  const onlineParticipants = participants.filter(p => p.isOnline);
  const raisedHandsCount = onlineParticipants.filter(p => p.handRaised).length;
  const externalUrl = getSafeExternalUrl(session.externalMeetingUrl);

  return (
    <div className="flex flex-col gap-5 animate-in fade-in">
      {/* TOP BAR */}
      <header className="p-4 sm:p-5 rounded-2xl bg-[#0F172A] border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <button
            type="button"
            onClick={onExit}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors flex-shrink-0"
            title="Xonalar ro'yxatiga qaytish"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-1">
              {session.status === 'live' ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Jonli efir
                </span>
              ) : session.status === 'scheduled' ? (
                <span className="font-semibold text-amber-400">Rejalashtirilgan</span>
              ) : (
                <span className="font-semibold text-slate-400">Yakunlangan</span>
              )}
              <span aria-hidden="true">·</span>
              <span className="truncate">{session.courseTitle}</span>
              <span aria-hidden="true">·</span>
              <span>Ustoz: {session.teacherName}</span>
            </div>

            <h1 className="text-lg sm:text-xl font-bold text-white truncate">
              {session.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyCode}
            className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-mono text-cyan-300 flex items-center gap-1.5 transition-colors"
            title="Xona kodini nusxalash"
          >
            <span>{session.roomCode}</span>
            {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleShareClassroom}
            className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-sky-300 flex items-center gap-1.5 transition-colors"
            title="Dars xonasini ulashish"
          >
            {sharedCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{sharedCopied ? 'Havola nusxalandi' : 'Ulashish'}</span>
          </button>

          {isTeacherHost && session.status === 'live' && (
            <button
              type="button"
              onClick={handleNotifyStudentsNow}
              className="px-3 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-xs font-semibold text-amber-300 flex items-center gap-1.5 transition-colors"
              title="O'quvchilarga bildirishnoma yuborish"
            >
              <BellRing className="w-3.5 h-3.5" />
              <span>
                {pingSentCount !== null ? `${pingSentCount} ta o'quvchiga yuborildi` : "O'quvchilarga xabar berish"}
              </span>
            </button>
          )}

          {session.status === 'live' && (
            <div className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono tabular-nums text-slate-200">
              {formatElapsed(elapsedSeconds)}
            </div>
          )}

          <div className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold tabular-nums text-slate-300 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            <span>{onlineParticipants.length} qatnashchi</span>
          </div>

          {!isTeacherHost && session.status !== 'ended' && (
            <button
              type="button"
              onClick={handleToggleHand}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                myParticipant?.handRaised
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-slate-900 text-slate-200 hover:bg-slate-800 border-slate-700'
              }`}
            >
              <Hand className="w-3.5 h-3.5" />
              <span>{myParticipant?.handRaised ? 'Qo‘l ko‘tarildi' : 'Qo‘l ko‘tarish'}</span>
            </button>
          )}

          {isTeacherHost && session.status === 'scheduled' && (
            <button
              type="button"
              onClick={handleStartLive}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 flex items-center gap-1.5 transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Jonli darsni boshlash</span>
            </button>
          )}

          {isTeacherHost && session.status === 'live' && (
            <button
              type="button"
              onClick={handleEndSession}
              className="px-4 py-2 rounded-xl text-xs font-bold text-rose-200 bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 flex items-center gap-1.5 transition-colors"
            >
              <Square className="w-3.5 h-3.5" />
              <span>Darsni yakunlash</span>
            </button>
          )}
        </div>
      </header>

      {/* PINNED ANNOUNCEMENT */}
      {session.pinnedMessage && (
        <div className="px-4 py-3 rounded-xl bg-indigo-950/50 border border-indigo-500/30 flex items-center justify-between gap-3 text-xs text-indigo-100">
          <div className="flex items-center gap-2 min-w-0">
            <Pin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <span className="font-semibold text-cyan-300 flex-shrink-0">Ustoz e’loni:</span>
            <span className="truncate">{session.pinnedMessage}</span>
          </div>
          {isTeacherHost && (
            <button
              type="button"
              onClick={() => handlePinMessage('')}
              className="text-slate-400 hover:text-white flex-shrink-0"
            >
              Olib tashlash
            </button>
          )}
        </div>
      )}

      {/* MAIN STUDIO GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT / CENTER INTERACTIVE STAGE (8 COLS) */}
        <section className="lg:col-span-8 bg-[#0F172A] border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
          {/* Stage Mode Switcher */}
          <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setStageTab('stage')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  stageTab === 'stage' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Video className="w-3.5 h-3.5" />
                <span>Efir & Ekran</span>
              </button>
              <button
                type="button"
                onClick={() => setStageTab('board')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  stageTab === 'board' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Sinxron Doska</span>
              </button>
              <button
                type="button"
                onClick={() => setStageTab('notes')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  stageTab === 'notes' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Konspekt & Reja</span>
              </button>
            </div>

            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-cyan-300 bg-cyan-950/50 hover:bg-cyan-900/50 border border-cyan-500/30 flex items-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Tashqi Meet / Zoom havola</span>
              </a>
            )}
          </div>

          {/* STAGE TAB: VIDEO / SCREEN / CONTROLS */}
          {stageTab === 'stage' && (
            <div className="p-4 sm:p-5 space-y-4">
              {(() => {
                const hasLocalActive = camOn || screenOn || micOn;
                const remoteEntries = Object.entries(remoteStreams);
                const hasAnyStream = hasLocalActive || remoteEntries.length > 0;

                if (!hasAnyStream) {
                  return (
                    <div className="relative aspect-video w-full rounded-xl bg-[#070B14] border border-slate-800 overflow-hidden flex items-center justify-center">
                      <div className="p-6 text-center max-w-md space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-sky-400">
                          <Video className="w-6 h-6" />
                        </div>
                        <h3 className="text-base font-bold text-white">
                          {isTeacherHost
                            ? 'Kamera, mikrofon yoki ekran ulashishni boshlang'
                            : session.status === 'live'
                            ? 'Ustoz efiri kutilmoqda — kamera yoki mikrofonni yoqishingiz mumkin'
                            : 'Dars boshlanishiga tayyor'}
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {isTeacherHost
                            ? "Pastdagi tugmalar orqali kamera, mikrofon yoki ekranni ulashing, yoxud «Sinxron Doska» bo‘limida real vaqtda tushuntirishni boshlang."
                            : "O'qituvchi kamera yoki ekran ulashsa shu yerda ko‘rinadi. Shuningdek pastdagi tugmalar orqali ovoz/kamerangizni yoqishingiz mumkin."}
                        </p>
                        <div className="pt-1 flex flex-wrap items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => setStageTab('board')}
                            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white transition-colors"
                          >
                            Sinxron Doskani ochish
                          </button>
                          <button
                            type="button"
                            onClick={() => setStageTab('notes')}
                            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                          >
                            Dars rejasi va konspekt
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                }

                const totalTiles = (hasLocalActive ? 1 : 0) + remoteEntries.length;
                return (
                  <div
                    className={`grid gap-3 ${
                      totalTiles === 1
                        ? 'grid-cols-1 aspect-video'
                        : 'grid-cols-1 sm:grid-cols-2 min-h-[300px]'
                    }`}
                  >
                    {remoteEntries.map(([uid, stream]) => {
                      const participantInfo = participants.find(p => p.uid === uid);
                      const hasVid = stream.getVideoTracks().some(t => t.readyState === 'live');
                      const hasAud = stream.getAudioTracks().some(t => t.readyState === 'live');
                      return (
                        <VideoTile
                          key={uid}
                          stream={stream}
                          label={participantInfo?.displayName || 'Qatnashchi'}
                          sublabel={
                            participantInfo?.role === 'teacher' || participantInfo?.role === 'admin'
                              ? 'Ustoz'
                              : undefined
                          }
                          hasVideo={hasVid}
                          hasAudio={hasAud}
                        />
                      );
                    })}

                    {hasLocalActive && (
                      <VideoTile
                        stream={localPreviewStream}
                        label={`${myName} (Siz)`}
                        sublabel={screenOn ? 'Ekran' : isTeacherHost ? 'Ustoz' : undefined}
                        isLocal
                        hasVideo={camOn || screenOn}
                        hasAudio={micOn}
                        micLevel={micLevel}
                      />
                    )}
                  </div>
                );
              })()}

              {mediaNotice && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-200">
                  <span>{mediaNotice}</span>
                  {mediaShowNewTabHelp && (
                    <a
                      href={`${window.location.origin}/?tab=live-sessions&room=${encodeURIComponent(session.roomCode)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold inline-flex items-center gap-1.5 flex-shrink-0 hover:bg-amber-400 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Yangi oynada ochish</span>
                    </a>
                  )}
                </div>
              )}

              {/* Media Control Bar — Camera, Mic, Screen Share & Room Share */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleMic}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                      micOn
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : !isTeacherHost && !session.allowStudentAudio
                        ? 'bg-slate-900/60 text-slate-500 border-slate-800 cursor-not-allowed'
                        : 'bg-slate-900 text-slate-200 hover:bg-slate-800 border-slate-700'
                    }`}
                  >
                    {micOn ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                    <span>{micOn ? 'Ovoz yoqilgan' : 'Ovozni yoqish'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleCamera}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                      camOn
                        ? 'bg-sky-600 text-white border-sky-500'
                        : 'bg-slate-900 text-slate-200 hover:bg-slate-800 border-slate-700'
                    }`}
                  >
                    {camOn ? <Video className="w-3.5 h-3.5" /> : <VideoOff className="w-3.5 h-3.5" />}
                    <span>{camOn ? 'Kamerani o‘chirish' : 'Kamerani yoqish'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleScreenShare}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                      screenOn
                        ? 'bg-cyan-600 text-white border-cyan-500'
                        : 'bg-slate-900 text-slate-200 hover:bg-slate-800 border-slate-700'
                    }`}
                  >
                    {screenOn ? <MonitorOff className="w-3.5 h-3.5" /> : <MonitorUp className="w-3.5 h-3.5" />}
                    <span>{screenOn ? 'Ulashishni to‘xtatish' : 'Ekranni ulashish'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShareClassroom}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border bg-slate-900 text-amber-300 hover:bg-slate-800 border-slate-700 transition-colors"
                  >
                    {sharedCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                    <span>{sharedCopied ? 'Havola nusxalandi' : 'Darsni ulashish'}</span>
                  </button>
                </div>

                {isTeacherHost && (
                  <button
                    type="button"
                    onClick={() =>
                      liveSessionService.updateSession(session.id, {
                        allowStudentAudio: !session.allowStudentAudio
                      })
                    }
                    className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                      session.allowStudentAudio
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : 'bg-slate-900 text-slate-400 border-slate-700'
                    }`}
                  >
                    {session.allowStudentAudio ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                    <span>
                      {session.allowStudentAudio ? 'O‘quvchi ovozi: Ruxsat etilgan' : 'O‘quvchi ovozi: O‘chirilgan'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* STAGE TAB: COLLABORATIVE WHITEBOARD */}
          {stageTab === 'board' && (
            <div className="p-4">
              <LiveWhiteboard
                sessionId={session.id}
                userId={myUid}
                userName={myName}
                isTeacherHost={isTeacherHost}
                allowStudentDraw={session.allowStudentDraw}
                onToggleStudentDraw={(next) =>
                  liveSessionService.updateSession(session.id, { allowStudentDraw: next })
                }
              />
            </div>
          )}

          {/* STAGE TAB: SHARED AGENDA & LIVE NOTES */}
          {stageTab === 'notes' && (
            <div className="p-5 space-y-6">
              {/* Agenda Checklist */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-white">Dars rejasi (Kun tartibi)</h3>
                {(!session.agenda || session.agenda.length === 0) ? (
                  <p className="text-xs text-slate-400">Ushbu dars uchun alohida reja bandlari kiritilmagan.</p>
                ) : (
                  <ul className="space-y-2">
                    {session.agenda.map((item, idx) => {
                      const done = (session.completedAgendaIndices || []).includes(idx);
                      return (
                        <li key={idx}>
                          <button
                            type="button"
                            disabled={!isTeacherHost}
                            onClick={() => handleToggleAgendaItem(idx)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border flex items-center gap-3 text-xs transition-colors ${
                              done
                                ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200 line-through'
                                : 'bg-slate-900/70 border-slate-800 text-slate-200'
                            } ${isTeacherHost ? 'hover:border-indigo-500/40 cursor-pointer' : 'cursor-default'}`}
                          >
                            {done ? (
                              <CheckSquare className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                            ) : (
                              <EmptySquare className="w-4 h-4 text-slate-500 flex-shrink-0" />
                            )}
                            <span>{idx + 1}. {item}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Live Shared Notes */}
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-white">Sinxron konspekt va qoidalar</h3>
                    <p className="text-xs text-slate-400">
                      {isTeacherHost
                        ? "Bu yerga yozgan matn va formulalar barcha o'quvchilar ekranida darhol yangilanadi."
                        : "O'qituvchi yozayotgan asosiy tushunchalar shu yerda real vaqtda ko'rinadi."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyNotes}
                    disabled={!notesDraft.trim()}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center gap-1.5 disabled:opacity-40"
                  >
                    {copiedNotes ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedNotes ? 'Nusxalandi' : 'Nusxalash'}</span>
                  </button>
                </div>

                {isTeacherHost ? (
                  <div className="space-y-3">
                    <textarea
                      rows={9}
                      value={notesDraft}
                      onChange={(e) => {
                        setNotesDraft(e.target.value);
                        setNotesDirty(true);
                      }}
                      placeholder="Dars davomida asosiy formulalar, yangi so'zlar, misollar yoki uyga vazifa eslatmalarini yozing..."
                      className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:outline-none text-sm text-slate-100 leading-relaxed"
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">
                        {notesDirty ? "Saqlanmagan o'zgarishlar bor" : "Barcha o'quvchilar bilan sinxronlangan"}
                      </span>
                      <button
                        type="button"
                        disabled={!notesDirty || savingNotes}
                        onClick={handleSaveNotes}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 transition-colors"
                      >
                        {savingNotes ? 'Saqlanmoqda...' : 'O‘quvchilarga sinxronlash'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="min-h-[200px] p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {session.liveNotes ? session.liveNotes : "O'qituvchi hali konspekt yozmadi."}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* RIGHT COLLABORATION RAIL (4 COLS) */}
        <aside className="lg:col-span-4 bg-[#0F172A] border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-[620px]">
          {/* Tabs */}
          <div className="p-2 border-b border-slate-800 grid grid-cols-3 gap-1 bg-slate-950/60">
            <button
              type="button"
              onClick={() => setSideTab('chat')}
              className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                sideTab === 'chat' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Suhbat</span>
            </button>
            <button
              type="button"
              onClick={() => setSideTab('polls')}
              className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                sideTab === 'polls' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>So‘rovnoma</span>
            </button>
            <button
              type="button"
              onClick={() => setSideTab('participants')}
              className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors tabular-nums ${
                sideTab === 'participants' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>{onlineParticipants.length}{raisedHandsCount > 0 ? ` (${raisedHandsCount})` : ''}</span>
            </button>
          </div>

          {/* CHAT TAB */}
          {sideTab === 'chat' && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.length === 0 ? (
                  <div className="py-16 text-center text-xs text-slate-500">
                    Xabarlar yo‘q. Savol bering yoki salom yozing.
                  </div>
                ) : (
                  messages.map(msg => {
                    const isMe = msg.senderId === myUid;
                    const isFromTeacher = msg.senderRole === 'teacher' || msg.senderRole === 'admin';
                    return (
                      <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                        <div
                          className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs space-y-1 ${
                            isMe
                              ? 'bg-indigo-600 text-white rounded-tr-sm'
                              : isFromTeacher
                              ? 'bg-slate-800 border border-cyan-500/30 text-slate-100 rounded-tl-sm'
                              : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-sm'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] opacity-80">
                            <span className="font-semibold">
                              {isMe ? 'Siz' : msg.senderName} {isFromTeacher && !isMe ? '· Ustoz' : ''}
                            </span>
                            {isTeacherHost && (
                              <button
                                type="button"
                                onClick={() => handlePinMessage(msg.text)}
                                title="E'lon sifatida mahkamlash"
                                className="hover:text-cyan-300"
                              >
                                <Pin className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                          <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                        </div>
                        <span className="text-[10px] text-slate-500 mt-1 px-1 tabular-nums">
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    );
                  })
                )}
                <div ref={chatEndRef} />
              </div>

              <form onSubmit={handleSendChat} className="p-3 border-t border-slate-800 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Dars xonasiga xabar yozing..."
                  className="flex-1 px-3.5 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl disabled:opacity-40 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </>
          )}

          {/* POLLS TAB */}
          {sideTab === 'polls' && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {isTeacherHost && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPollFormOpen(!pollFormOpen)}
                      className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Yangi so‘rovnoma</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleQuickUnderstandingPoll}
                      className="py-2 px-3 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700"
                    >
                      Tezkor tekshiruv
                    </button>
                  </div>

                  {pollFormOpen && (
                    <form onSubmit={handleCreatePoll} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5">
                      <input
                        type="text"
                        required
                        placeholder="Savol matni..."
                        value={pollQuestion}
                        onChange={(e) => setPollQuestion(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-lg border border-slate-800 focus:outline-none focus:border-indigo-500"
                      />
                      {pollOptions.map((opt, idx) => (
                        <input
                          key={idx}
                          type="text"
                          placeholder={`Variant ${idx + 1}`}
                          value={opt}
                          onChange={(e) => {
                            const next = [...pollOptions];
                            next[idx] = e.target.value;
                            setPollOptions(next);
                          }}
                          className="w-full px-3 py-1.5 text-xs bg-slate-950 text-white rounded-lg border border-slate-800 focus:outline-none"
                        />
                      ))}
                      <div className="flex items-center justify-between pt-1">
                        {pollOptions.length < 5 ? (
                          <button
                            type="button"
                            onClick={() => setPollOptions([...pollOptions, ''])}
                            className="text-xs text-cyan-400 hover:underline"
                          >
                            + Variant qo‘shish
                          </button>
                        ) : <span />}
                        <button
                          type="submit"
                          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white"
                        >
                          Ishga tushirish
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {polls.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-500">
                  Hozircha jonli so‘rovnomalar yo‘q.
                </div>
              ) : (
                polls.map(poll => {
                  const voteEntries = Object.entries(poll.votes || {});
                  const totalVotes = voteEntries.length;
                  const myVote = poll.votes?.[myUid];

                  return (
                    <div key={poll.id} className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-white leading-snug">{poll.question}</h4>
                        <span className={`text-[11px] font-semibold flex-shrink-0 ${poll.isOpen ? 'text-emerald-400' : 'text-slate-500'}`}>
                          {poll.isOpen ? 'Ochiq' : 'Yopilgan'}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {poll.options.map((opt, idx) => {
                          const count = voteEntries.filter(([, v]) => v === idx).length;
                          const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                          const selected = myVote === idx;

                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={!poll.isOpen}
                              onClick={() => liveSessionService.votePoll(sessionId, poll.id, myUid, idx)}
                              className={`w-full text-left relative overflow-hidden rounded-lg border px-3 py-2 text-xs transition-colors ${
                                selected
                                  ? 'border-indigo-500 bg-indigo-950/40 text-white'
                                  : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700'
                              }`}
                            >
                              <div
                                className="absolute inset-y-0 left-0 bg-indigo-500/20 transition-all duration-300"
                                style={{ width: `${pct}%` }}
                              />
                              <div className="relative flex items-center justify-between gap-2">
                                <span className="truncate font-medium">{opt}</span>
                                <span className="font-mono tabular-nums text-[11px] text-slate-300 flex-shrink-0">
                                  {pct}% ({count})
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                        <span className="tabular-nums">Jami ovoz: {totalVotes}</span>
                        {isTeacherHost && (
                          <button
                            type="button"
                            onClick={() => liveSessionService.togglePollOpen(sessionId, poll.id, !poll.isOpen)}
                            className="text-cyan-400 hover:underline font-medium"
                          >
                            {poll.isOpen ? 'So‘rovnomani yopish' : 'Qayta ochish'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* PARTICIPANTS & RAISE HAND TAB */}
          {sideTab === 'participants' && (
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {onlineParticipants.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-500">
                  Hozircha faol qatnashchilar yo‘q.
                </div>
              ) : (
                onlineParticipants.map(p => (
                  <div
                    key={p.uid}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                      p.handRaised
                        ? 'bg-amber-950/30 border-amber-500/40'
                        : 'bg-slate-900/70 border-slate-800'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">
                        {p.displayName} {p.uid === myUid ? '(Siz)' : ''}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {p.role === 'teacher' || p.role === 'admin' ? 'O‘qituvchi' : 'O‘quvchi'}
                        {p.handRaised ? ' · Qo‘l ko‘tardi' : ''}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      {p.handRaised && (
                        <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300" title="Qo'l ko'targan">
                          <Hand className="w-3.5 h-3.5" />
                        </span>
                      )}
                      {isTeacherHost && p.handRaised && (
                        <button
                          type="button"
                          onClick={() => handleLowerStudentHand(p.uid)}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
                        >
                          Tushirish
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
