'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'

// Dynamic import to avoid SSR issues with Three.js
const Scene3D = dynamic(() => import('@/components/viewer/Scene'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  ),
})

export default function ConfiguratorPage() {
  return (
    <div className="flex h-screen">
      {/* Left Sidebar - Furniture Library */}
      <div className="w-80 bg-gray-50 border-r border-gray-200 p-4 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">가구 라이브러리</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">선반</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white p-3 rounded-lg border border-gray-200 cursor-pointer hover:border-blue-500 transition-colors">
                <div className="aspect-square bg-gray-100 rounded mb-2"></div>
                <p className="text-xs">6단 선반 W400</p>
              </div>
              <div className="bg-white p-3 rounded-lg border border-gray-200 cursor-pointer hover:border-blue-500 transition-colors">
                <div className="aspect-square bg-gray-100 rounded mb-2"></div>
                <p className="text-xs">6단 선반 W600</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">서랍</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white p-3 rounded-lg border border-gray-200 cursor-pointer hover:border-blue-500 transition-colors">
                <div className="aspect-square bg-gray-100 rounded mb-2"></div>
                <p className="text-xs">2단 서랍</p>
              </div>
              <div className="bg-white p-3 rounded-lg border border-gray-200 cursor-pointer hover:border-blue-500 transition-colors">
                <div className="aspect-square bg-gray-100 rounded mb-2"></div>
                <p className="text-xs">3단 서랍</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main 3D Viewer */}
      <div className="flex-1 relative">
        {/* Top Toolbar */}
        <div className="absolute top-4 left-4 right-4 z-10 bg-white rounded-lg shadow-lg p-3 flex items-center justify-between">
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm bg-gray-100 rounded hover:bg-gray-200 transition-colors">
              실행 취소
            </button>
            <button className="px-3 py-1.5 text-sm bg-gray-100 rounded hover:bg-gray-200 transition-colors">
              다시 실행
            </button>
          </div>
          
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm bg-gray-100 rounded hover:bg-gray-200 transition-colors">
              그리드 표시
            </button>
            <button className="px-3 py-1.5 text-sm bg-gray-100 rounded hover:bg-gray-200 transition-colors">
              스크린샷
            </button>
            <button className="px-4 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
              저장
            </button>
          </div>
        </div>
        
        {/* 3D Canvas */}
        <div className="w-full h-full bg-gray-100">
          <Suspense fallback={<div>Loading 3D Scene...</div>}>
            <Scene3D />
          </Suspense>
        </div>
        
        {/* Right Properties Panel */}
        <div className="absolute top-20 right-4 w-72 bg-white rounded-lg shadow-lg p-4">
          <h3 className="font-semibold mb-3">속성</h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600">색상</label>
              <div className="flex gap-2 mt-1">
                <div className="w-8 h-8 bg-red-500 rounded cursor-pointer"></div>
                <div className="w-8 h-8 bg-blue-500 rounded cursor-pointer"></div>
                <div className="w-8 h-8 bg-gray-500 rounded cursor-pointer"></div>
                <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded cursor-pointer"></div>
              </div>
            </div>
            
            <div>
              <label className="text-sm text-gray-600">크기 (mm)</label>
              <div className="grid grid-cols-3 gap-2 mt-1">
                <input type="number" placeholder="W" className="px-2 py-1 border rounded text-sm" />
                <input type="number" placeholder="H" className="px-2 py-1 border rounded text-sm" />
                <input type="number" placeholder="D" className="px-2 py-1 border rounded text-sm" />
              </div>
            </div>
            
            <div>
              <label className="text-sm text-gray-600">회전</label>
              <div className="flex gap-2 mt-1">
                <button className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200">0°</button>
                <button className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200">90°</button>
                <button className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200">180°</button>
                <button className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200">270°</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}