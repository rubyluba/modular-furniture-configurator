import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Modular Furniture Configurator
        </h1>
        
        <p className="text-xl text-gray-600 mb-8">
          USM Haller와 Bosse에서 영감을 받은 3D 가구 배치 도구
        </p>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 bg-white rounded-lg shadow-lg">
            <div className="text-3xl mb-3">🎮</div>
            <h3 className="font-semibold mb-2">직관적인 3D 인터페이스</h3>
            <p className="text-sm text-gray-600">드래그 앤 드롭으로 쉽게 가구를 배치하세요</p>
          </div>
          
          <div className="p-6 bg-white rounded-lg shadow-lg">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="font-semibold mb-2">실시간 커스터마이징</h3>
            <p className="text-sm text-gray-600">색상, 크기, 재질을 자유롭게 변경하세요</p>
          </div>
          
          <div className="p-6 bg-white rounded-lg shadow-lg">
            <div className="text-3xl mb-3">💾</div>
            <h3 className="font-semibold mb-2">저장 및 공유</h3>
            <p className="text-sm text-gray-600">디자인을 저장하고 다른 사람과 공유하세요</p>
          </div>
        </div>
        
        <div className="flex gap-4 justify-center">
          <Link
            href="/configurator"
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            시작하기
          </Link>
          
          <a
            href="https://github.com/rubyluba/modular-furniture-configurator"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors font-semibold"
          >
            GitHub
          </a>
        </div>
        
        <div className="mt-12 text-sm text-gray-500">
          <p>21개의 모듈형 가구 모델 제공</p>
          <p>100mm 그리드 시스템 | 충돌 감지 | 스마트 스냅</p>
        </div>
      </div>
    </div>
  )
}