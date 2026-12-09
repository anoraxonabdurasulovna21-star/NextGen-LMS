import React, { useEffect, useRef, useState } from 'react';
import {
  Pen,
  Highlighter,
  Minus,
  Square,
  Type,
  Eraser,
  Undo2,
  Trash2,
  Lock,
  Unlock,
  Download
} from 'lucide-react';
import { BoardPoint, BoardStroke, BoardToolType } from '../../types';
import { liveSessionService } from '../../services/liveSessionService';

interface LiveWhiteboardProps {
  sessionId: string;
  userId: string;
  userName: string;
  isTeacherHost: boolean;
  allowStudentDraw: boolean;
  onToggleStudentDraw?: (next: boolean) => void;
}

const BOARD_COLORS = [
  { label: 'Oq', value: '#F8FAFC' },
  { label: 'Moviy', value: '#22D3EE' },
  { label: 'Yashil', value: '#34D399' },
  { label: 'Sariq', value: '#FBBF24' },
  { label: 'Pushti', value: '#FB7185' },
  { label: 'Binafsha', value: '#A78BFA' }
];

export const LiveWhiteboard: React.FC<LiveWhiteboardProps> = ({
  sessionId,
  userId,
  userName,
  isTeacherHost,
  allowStudentDraw,
  onToggleStudentDraw
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [strokes, setStrokes] = useState<BoardStroke[]>([]);
  const [tool, setTool] = useState<BoardToolType>('pen');
  const [color, setColor] = useState<string>('#F8FAFC');
  const [size, setSize] = useState<number>(3);
  const [isDrawing, setIsDrawing] = useState(false);
  const draftPointsRef = useRef<BoardPoint[]>([]);

  // Text annotation popover state (replaces window.prompt)
  const [textDraft, setTextDraft] = useState<{ x: number; y: number; value: string } | null>(null);

  const canDraw = isTeacherHost || allowStudentDraw;

  useEffect(() => {
    const unsub = liveSessionService.subscribeToBoardStrokes(sessionId, (list) => {
      setStrokes(list);
    });
    return () => unsub();
  }, [sessionId]);

  const drawStrokeOnCtx = (
    ctx: CanvasRenderingContext2D,
    stroke: Pick<BoardStroke, 'tool' | 'color' | 'size' | 'points' | 'text'>,
    width: number,
    height: number
  ) => {
    if (!stroke.points || stroke.points.length === 0) return;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (stroke.tool === 'eraser') {
      ctx.strokeStyle = '#0B1120';
      ctx.lineWidth = Math.max(14, stroke.size * 5);
    } else if (stroke.tool === 'highlighter') {
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = Math.max(12, stroke.size * 4);
    } else {
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.lineWidth = stroke.size;
    }

    if (stroke.tool === 'text' && stroke.text) {
      const pt = stroke.points[0];
      ctx.font = `600 ${Math.max(14, stroke.size * 4)}px system-ui, -apple-system, sans-serif`;
      ctx.fillText(stroke.text, pt.x * width, pt.y * height);
      ctx.restore();
      return;
    }

    if (stroke.tool === 'line' && stroke.points.length >= 2) {
      const start = stroke.points[0];
      const end = stroke.points[stroke.points.length - 1];
      ctx.beginPath();
      ctx.moveTo(start.x * width, start.y * height);
      ctx.lineTo(end.x * width, end.y * height);
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (stroke.tool === 'rect' && stroke.points.length >= 2) {
      const start = stroke.points[0];
      const end = stroke.points[stroke.points.length - 1];
      const x = start.x * width;
      const y = start.y * height;
      const w = (end.x - start.x) * width;
      const h = (end.y - start.y) * height;
      ctx.strokeRect(x, y, w, h);
      ctx.restore();
      return;
    }

    ctx.beginPath();
    const first = stroke.points[0];
    ctx.moveTo(first.x * width, first.y * height);
    if (stroke.points.length === 1) {
      ctx.lineTo(first.x * width + 0.01, first.y * height + 0.01);
    } else {
      for (let i = 1; i < stroke.points.length; i++) {
        const pt = stroke.points[i];
        ctx.lineTo(pt.x * width, pt.y * height);
      }
    }
    ctx.stroke();
    ctx.restore();
  };

  const renderCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.fillStyle = '#0B1120';
    ctx.fillRect(0, 0, width, height);

    // Subtle dot grid for clean classroom orientation
    ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
    const step = 28;
    for (let x = step; x < width; x += step) {
      for (let y = step; y < height; y += step) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }

    for (const s of strokes) {
      drawStrokeOnCtx(ctx, s, width, height);
    }

    if (isDrawing && draftPointsRef.current.length > 0) {
      drawStrokeOnCtx(
        ctx,
        {
          tool,
          color,
          size,
          points: draftPointsRef.current
        },
        width,
        height
      );
    }
  };

  useEffect(() => {
    const resize = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        canvas.width = Math.floor(rect.width);
        canvas.height = Math.floor(rect.height);
        renderCanvas();
      }
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    renderCanvas();
  }, [strokes, isDrawing, tool, color, size]);

  const getNormalizedPoint = (e: React.PointerEvent<HTMLCanvasElement>): BoardPoint => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    return { x: Number(x.toFixed(4)), y: Number(y.toFixed(4)) };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!canDraw) return;
    const pt = getNormalizedPoint(e);

    if (tool === 'text') {
      setTextDraft({ x: pt.x, y: pt.y, value: '' });
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    draftPointsRef.current = [pt];
    setIsDrawing(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canDraw) return;
    const pt = getNormalizedPoint(e);
    if (tool === 'line' || tool === 'rect') {
      draftPointsRef.current = [draftPointsRef.current[0], pt];
    } else {
      const prev = draftPointsRef.current[draftPointsRef.current.length - 1];
      const dist = prev ? Math.hypot(pt.x - prev.x, pt.y - prev.y) : 1;
      if (dist > 0.003 || draftPointsRef.current.length < 2) {
        draftPointsRef.current.push(pt);
      }
    }
    renderCanvas();
  };

  const handlePointerUp = async () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const points = [...draftPointsRef.current];
    draftPointsRef.current = [];
    if (points.length === 0) return;

    await liveSessionService.addBoardStroke(sessionId, {
      authorId: userId,
      authorName: userName,
      tool,
      color,
      size,
      points: points.slice(0, 1400)
    });
  };

  const handleSubmitText = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!textDraft || !textDraft.value.trim()) {
      setTextDraft(null);
      return;
    }
    await liveSessionService.addBoardStroke(sessionId, {
      authorId: userId,
      authorName: userName,
      tool: 'text',
      color,
      size,
      points: [{ x: textDraft.x, y: textDraft.y }],
      text: textDraft.value.trim()
    });
    setTextDraft(null);
  };

  const handleUndo = async () => {
    const ownStrokes = strokes.filter(s => isTeacherHost || s.authorId === userId);
    const last = ownStrokes[ownStrokes.length - 1];
    if (last) {
      await liveSessionService.deleteBoardStroke(sessionId, last.id);
    }
  };

  const handleClear = async () => {
    if (!isTeacherHost) return;
    await liveSessionService.clearBoard(sessionId, strokes);
  };

  const handleDownloadSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `sinxron-doska-${sessionId.slice(-5)}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const tools: { id: BoardToolType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'pen', label: 'Qalam', icon: Pen },
    { id: 'highlighter', label: 'Marker', icon: Highlighter },
    { id: 'line', label: 'Chiziq', icon: Minus },
    { id: 'rect', label: 'To‘rtburchak', icon: Square },
    { id: 'text', label: 'Matn', icon: Type },
    { id: 'eraser', label: 'O‘chirg‘ich', icon: Eraser }
  ];

  return (
    <div className="flex flex-col h-full bg-[#0B1120] rounded-2xl border border-slate-800 overflow-hidden">
      {/* Toolbar */}
      <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {tools.map(t => {
            const Icon = t.icon;
            const active = tool === t.id;
            return (
              <button
                key={t.id}
                type="button"
                disabled={!canDraw}
                onClick={() => setTool(t.id)}
                title={t.label}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            );
          })}

          <div className="h-5 w-px bg-slate-800 mx-1" />

          {/* Colors */}
          <div className="flex items-center gap-1">
            {BOARD_COLORS.map(c => (
              <button
                key={c.value}
                type="button"
                disabled={!canDraw}
                onClick={() => {
                  setColor(c.value);
                  if (tool === 'eraser') setTool('pen');
                }}
                title={c.label}
                className={`w-5 h-5 rounded-full border-2 transition-transform ${
                  color === c.value && tool !== 'eraser'
                    ? 'border-white scale-110'
                    : 'border-slate-700 hover:scale-105'
                }`}
                style={{ backgroundColor: c.value }}
              />
            ))}
          </div>

          <div className="h-5 w-px bg-slate-800 mx-1 hidden sm:block" />

          {/* Thickness */}
          <div className="flex items-center gap-1">
            {[2, 4, 7].map(w => (
              <button
                key={w}
                type="button"
                disabled={!canDraw}
                onClick={() => setSize(w)}
                className={`px-2 py-1 rounded text-[11px] font-mono tabular-nums ${
                  size === w ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {w}px
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {isTeacherHost && onToggleStudentDraw && (
            <button
              type="button"
              onClick={() => onToggleStudentDraw(!allowStudentDraw)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                allowStudentDraw
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              {allowStudentDraw ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              <span>{allowStudentDraw ? 'O‘quvchi doskasi: Ochiq' : 'O‘quvchi doskasi: Yopiq'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleUndo}
            disabled={!canDraw || strokes.length === 0}
            title="Ortga qaytarish"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-35 transition-colors"
          >
            <Undo2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleDownloadSnapshot}
            title="Doska rasmini yuklab olish"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <Download className="w-4 h-4" />
          </button>

          {isTeacherHost && (
            <button
              type="button"
              onClick={handleClear}
              disabled={strokes.length === 0}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 disabled:opacity-35 flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tozalash</span>
            </button>
          )}
        </div>
      </div>

      {/* Canvas Container */}
      <div ref={containerRef} className="relative flex-1 min-h-[340px] sm:min-h-[420px] select-none">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`w-full h-full touch-none block ${canDraw ? 'cursor-crosshair' : 'cursor-default'}`}
        />

        {!canDraw && (
          <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700 text-xs text-slate-300">
            Doska faqat ko‘rish rejimida (o‘qituvchi ruxsat bersa chizish mumkin)
          </div>
        )}

        {textDraft && (
          <form
            onSubmit={handleSubmitText}
            style={{
              left: `${Math.min(72, Math.max(4, textDraft.x * 100))}%`,
              top: `${Math.min(80, Math.max(6, textDraft.y * 100))}%`
            }}
            className="absolute z-10 flex items-center gap-1.5 p-1.5 rounded-xl bg-slate-900 border border-indigo-500 shadow-xl"
          >
            <input
              type="text"
              autoFocus
              placeholder="Doskaga matn..."
              value={textDraft.value}
              onChange={(e) => setTextDraft({ ...textDraft, value: e.target.value })}
              className="px-2.5 py-1 text-xs bg-slate-950 text-white rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-400 w-44"
            />
            <button
              type="submit"
              className="px-2.5 py-1 text-xs font-semibold bg-indigo-600 text-white rounded-lg"
            >
              Qo‘shish
            </button>
            <button
              type="button"
              onClick={() => setTextDraft(null)}
              className="px-2 py-1 text-xs text-slate-400 hover:text-white"
            >
              ×
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
