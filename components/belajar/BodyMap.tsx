'use client'

import { useState } from 'react'
import type { BodymapZonaFull } from '@/types/app'
import { AlertTriangle, Activity, Cpu } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

interface BodyMapProps {
  zonaList: BodymapZonaFull[]
  activeTopikId?: string
}

type TabType = 'organ' | 'gejala' | 'redflag'

export function BodyMap({ zonaList, activeTopikId }: BodyMapProps) {
  const [selectedZona, setSelectedZona] = useState<BodymapZonaFull | null>(null)
  const [activeTab, setActiveTab] = useState<TabType>('organ')

  const tabs: { id: TabType; label: string; icon: typeof Cpu }[] = [
    { id: 'organ', label: 'Organ', icon: Cpu },
    { id: 'gejala', label: 'Gejala', icon: Activity },
    { id: 'redflag', label: 'Red Flags', icon: AlertTriangle },
  ]

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* Zona buttons */}
      <div className="flex flex-wrap lg:flex-col gap-2 lg:w-48 shrink-0">
        {zonaList.map((zona) => {
          const isLinked = zona.topik_id === activeTopikId
          const isSelected = selectedZona?.id === zona.id
          return (
            <button
              key={zona.id}
              onClick={() => {
                setSelectedZona(zona)
                setActiveTab('organ')
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all duration-200 spring w-full ${
                isSelected
                  ? 'border-[#4f80ff] bg-[#e8eeff] text-[#4f80ff]'
                  : isLinked
                  ? 'border-[#2ec97a] bg-[#e0faf0] text-[#2ec97a]'
                  : 'border-[#dde3f8] bg-white text-[#8b95b8] hover:border-[#4f80ff] hover:text-[#4f80ff]'
              }`}
            >
              <span className="text-2xl">{zona.icon}</span>
              <div>
                <div className="font-bold text-sm">{zona.name}</div>
                {isLinked && (
                  <Badge variant="success" className="mt-0.5 text-[10px]">
                    Topik ini
                  </Badge>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Detail panel */}
      {selectedZona ? (
        <div className="flex-1 bg-white rounded-2xl border border-[#dde3f8] overflow-hidden">
          {/* Header */}
          <div className="px-6 py-4 border-b border-[#dde3f8] flex items-center gap-3">
            <span className="text-3xl">{selectedZona.icon}</span>
            <div>
              <h3 className="font-display font-800 text-[#2d3561] text-xl">{selectedZona.name}</h3>
              <p className="text-[#8b95b8] text-sm">{selectedZona.description}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-[#dde3f8]">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold transition-all duration-200 ${
                  activeTab === id
                    ? id === 'redflag'
                      ? 'border-b-2 border-[#ff4d6a] text-[#ff4d6a]'
                      : 'border-b-2 border-[#4f80ff] text-[#4f80ff]'
                    : 'text-[#8b95b8] hover:text-[#2d3561]'
                }`}
              >
                <Icon size={14} />
                {label}
                {id === 'redflag' && (
                  <span className="bg-[#ff4d6a] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                    {selectedZona.bodymap_redflag.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-6">
            {activeTab === 'organ' && (
              <div className="space-y-3">
                {selectedZona.bodymap_organ.length === 0 ? (
                  <p className="text-[#8b95b8] text-sm">Tidak ada data organ.</p>
                ) : (
                  selectedZona.bodymap_organ.map((organ) => (
                    <div key={organ.id} className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#4f80ff] mt-2 shrink-0" />
                      <div>
                        <div className="font-bold text-[#2d3561] text-sm">{organ.name}</div>
                        <div className="text-[#8b95b8] text-sm">{organ.description}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'gejala' && (
              <div className="space-y-2">
                {selectedZona.bodymap_gejala.length === 0 ? (
                  <p className="text-[#8b95b8] text-sm">Tidak ada data gejala.</p>
                ) : (
                  selectedZona.bodymap_gejala.map((gejala) => (
                    <div key={gejala.id} className="flex items-start gap-2 p-3 bg-[#f0f4ff] rounded-xl">
                      <Activity size={14} className="text-[#4f80ff] mt-0.5 shrink-0" />
                      <span className="text-[#2d3561] text-sm">{gejala.text}</span>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'redflag' && (
              <div className="space-y-2">
                {selectedZona.bodymap_redflag.length === 0 ? (
                  <p className="text-[#8b95b8] text-sm">Tidak ada red flags.</p>
                ) : (
                  <>
                    <p className="text-[#8b95b8] text-sm mb-3">
                      Segera ke IGD jika mengalami salah satu dari ini:
                    </p>
                    {selectedZona.bodymap_redflag.map((flag) => (
                      <div
                        key={flag.id}
                        className="flex items-start gap-2 p-3 bg-[#fff0f2] border border-[#ff4d6a]/20 rounded-xl"
                      >
                        <AlertTriangle size={14} className="text-[#ff4d6a] mt-0.5 shrink-0" />
                        <span className="text-[#2d3561] text-sm font-bold">{flag.text}</span>
                      </div>
                    ))}
                  </>
                )}

                {selectedZona.bodymap_referred_pain.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-[#dde3f8]">
                    <h4 className="font-bold text-[#2d3561] text-sm mb-2">Referred Pain</h4>
                    {selectedZona.bodymap_referred_pain.map((rp) => (
                      <div key={rp.id} className="text-sm text-[#8b95b8]">
                        <span className="text-[#2d3561] font-bold">{rp.source}</span>
                        {' '}→{' '}
                        <span>{rp.destination}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-white rounded-2xl border border-[#dde3f8] p-12 text-center">
          <div>
            <div className="text-5xl mb-3">🫀</div>
            <h3 className="font-display font-800 text-[#2d3561] text-lg mb-1">Pilih Zona Tubuh</h3>
            <p className="text-[#8b95b8] text-sm">
              Klik salah satu zona di sebelah kiri untuk melihat detail organ, gejala, dan red flags.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
