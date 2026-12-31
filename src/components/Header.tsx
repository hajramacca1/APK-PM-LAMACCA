import type { WorkspaceMode } from '../types/lamacca';

interface HeaderProps {
  workspaceMode: WorkspaceMode;
  archiveCount: number;
  hasGenerated: boolean;
  onSwitchMode: (mode: WorkspaceMode) => void;
  onOpenArchive: () => void;
  onPrimaryAction: () => void;
}

export function Header({
  workspaceMode,
  archiveCount,
  hasGenerated,
  onSwitchMode,
  onOpenArchive,
  onPrimaryAction,
}: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-8">
        <button
          type="button"
          onClick={() => onSwitchMode('editor')}
          className="text-sm sm:text-lg font-extrabold tracking-tight text-lamacca-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lamacca-500 rounded-md"
        >
          GP - LAMACCA
        </button>

        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium shrink-0"
        >
          <button
            type="button"
            onClick={() => onSwitchMode('editor')}
            aria-current={workspaceMode === 'editor' ? 'page' : undefined}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lamacca-500 rounded ${
              workspaceMode === 'editor'
                ? 'text-lamacca-900 font-semibold border-b-2 border-lamacca-800'
                : 'text-slate-600 hover:text-lamacca-900'
            }`}
          >
            Perancang
          </button>
          <button
            type="button"
            onClick={() => onSwitchMode('output')}
            aria-current={workspaceMode === 'output' ? 'page' : undefined}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lamacca-500 rounded ${
              workspaceMode === 'output'
                ? 'text-lamacca-900 font-semibold border-b-2 border-lamacca-800'
                : 'text-slate-600 hover:text-lamacca-900'
            }`}
          >
            <span className="sm:hidden">Hasil</span>
            <span className="hidden sm:inline">
              Hasil Dokumen{hasGenerated ? ' · Siap' : ''}
            </span>
          </button>
          <button
            type="button"
            onClick={onOpenArchive}
            className="py-2 whitespace-nowrap shrink-0 text-slate-600 hover:text-lamacca-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lamacca-500 rounded tabular-nums"
          >
            Arsip ({archiveCount})
          </button>
        </nav>

        <div className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-lamacca-800 hover:bg-lamacca-900 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lamacca-500 focus-visible:ring-offset-2"
          >
            {workspaceMode === 'output' ? 'Cetak / PDF' : 'Generate Dokumen'}
          </button>
        </div>
      </div>
    </header>
  );
}
