'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Database, Shield, Zap, Server } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <nav className="border-b border-white/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Database className="h-8 w-8 text-purple-400" />
              <span className="text-2xl font-bold text-white">L-Cloud</span>
            </div>
            <div className="space-x-4">
              <Button variant="ghost" className="text-white" onClick={() => router.push('/login')}>
                Login
              </Button>
              <Button onClick={() => router.push('/register')}>
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Multi-Database Cloud Platform
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Manage PostgreSQL, MongoDB, Redis, Cassandra, Milvus and more with enterprise-grade IAM
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" onClick={() => router.push('/register')}>
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white/30">
              View Documentation
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader>
              <Database className="h-10 w-10 text-purple-400 mb-2" />
              <CardTitle className="text-white">Multi-Database</CardTitle>
              <CardDescription className="text-gray-400">
                Support for SQL, NoSQL, and Vector databases
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader>
              <Shield className="h-10 w-10 text-blue-400 mb-2" />
              <CardTitle className="text-white">IAM System</CardTitle>
              <CardDescription className="text-gray-400">
                Role-based access control and permissions
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader>
              <Zap className="h-10 w-10 text-yellow-400 mb-2" />
              <CardTitle className="text-white">High Performance</CardTitle>
              <CardDescription className="text-gray-400">
                Optimized for speed and scalability
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader>
              <Server className="h-10 w-10 text-green-400 mb-2" />
              <CardTitle className="text-white">Self-Hosted</CardTitle>
              <CardDescription className="text-gray-400">
                Deploy anywhere with Docker
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-2xl">Supported Databases</CardTitle>
            <CardDescription className="text-gray-400">
              Connect and manage all your databases from one platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                'PostgreSQL', 'MySQL', 'MongoDB', 'Redis',
                'Cassandra', 'Milvus', 'Qdrant', 'Weaviate',
                'Pinecone', 'ChromaDB', 'SQLite', 'MariaDB'
              ].map((db) => (
                <div key={db} className="bg-white/10 rounded-lg p-3 text-center text-white font-medium">
                  {db}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
