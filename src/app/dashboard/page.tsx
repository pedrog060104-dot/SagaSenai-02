'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  MessageCircle, 
  Users, 
  FileText, 
  Coins, 
  Send,
  Bell,
  Settings,
  TrendingUp,
  Award,
  Target,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star,
  Heart,
  Share2,
  Bookmark,
  MoreHorizontal,
  LogOut,
  Home
} from 'lucide-react';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('publicacoes');
  const [isFollowing, setIsFollowing] = useState(false);
  const [likes, setLikes] = useState(245);
  const [isLiked, setIsLiked] = useState(false);

  const publicacoes = [
    {
      id: 1,
      titulo: "Novo Projeto de Análise de Dados",
      conteudo: "Iniciando um novo projeto de análise de dados para otimização de processos industriais. Utilizando técnicas de machine learning para identificar padrões e melhorias.",
      data: "2 horas atrás",
      likes: 45,
      comentarios: 12,
      coins: 25,
      categoria: "Projetos"
    },
    {
      id: 2,
      titulo: "Certificação Concluída com Sucesso",
      conteudo: "Concluí com sucesso a certificação em Análise de Processos! Muito grata pela oportunidade de aprendizado e desenvolvimento profissional.",
      data: "1 dia atrás",
      likes: 89,
      comentarios: 23,
      coins: 50,
      categoria: "Conquistas"
    },
    {
      id: 3,
      titulo: "Workshop sobre Lean Manufacturing",
      conteudo: "Participando de workshop sobre Lean Manufacturing e metodologias 5S. Excelente experiência para aplicar no dia a dia da análise de processos.",
      data: "3 dias atrás",
      likes: 67,
      comentarios: 18,
      coins: 35,
      categoria: "Aprendizado"
    }
  ];

  const relatorios = [
    {
      id: 1,
      titulo: "Relatório Mensal de Desempenho",
      periodo: "Novembro 2024",
      status: "Concluído",
      eficiencia: "94%",
      projetos: 12,
      coins: 150
    },
    {
      id: 2,
      titulo: "Análise de Processos - Setor A",
      periodo: "Outubro 2024",
      status: "Em Andamento",
      eficiencia: "87%",
      projetos: 8,
      coins: 75
    },
    {
      id: 3,
      titulo: "Relatório de Otimização",
      periodo: "Setembro 2024",
      status: "Concluído",
      eficiencia: "91%",
      projetos: 15,
      coins: 200
    }
  ];

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const handleLogout = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <Home className="w-5 h-5" />
              </Button>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">Saga SENAI</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <MessageCircle className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Perfil Principal */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="text-center pb-4">
                <div className="relative inline-block">
                  <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <User className="w-16 h-16 text-white" />
                  </div>
                  <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <CardTitle className="text-2xl font-bold text-slate-900">Ana Maria</CardTitle>
                <p className="text-slate-600">Analista Junior</p>
                <Badge variant="secondary" className="mt-2">
                  Matrícula: 0012345
                </Badge>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Estatísticas */}
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-slate-900">30</div>
                    <div className="text-sm text-slate-600">Publicações</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">40</div>
                    <div className="text-sm text-slate-600">Seguidores</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">50</div>
                    <div className="text-sm text-slate-600">Seguindo</div>
                  </div>
                </div>

                {/* Coins */}
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border border-amber-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Coins className="w-6 h-6 text-amber-600" />
                      <span className="font-semibold text-amber-900">Coins</span>
                    </div>
                    <span className="text-2xl font-bold text-amber-600">1,250</span>
                  </div>
                </div>

                {/* Informações de Contato */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <Mail className="w-4 h-4" />
                    <span>anamaria@5s.com</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <Phone className="w-4 h-4" />
                    <span>(11) 98765-4321</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4" />
                    <span>São Paulo, SP</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <Calendar className="w-4 h-4" />
                    <span>Entrou em Set/2024</span>
                  </div>
                </div>

                {/* Ações */}
                <div className="flex space-x-2">
                  <Button 
                    className="flex-1" 
                    variant={isFollowing ? "outline" : "default"}
                    onClick={handleFollow}
                  >
                    <Users className="w-4 h-4 mr-2" />
                    {isFollowing ? "Seguindo" : "Seguir"}
                  </Button>
                  <Button variant="outline">
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                </div>

                {/* Habilidades */}
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Habilidades</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Análise de Dados</Badge>
                    <Badge variant="secondary">Lean Manufacturing</Badge>
                    <Badge variant="secondary">5S</Badge>
                    <Badge variant="secondary">Processos</Badge>
                    <Badge variant="secondary">Excel</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Conteúdo Principal */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="publicacoes">Publicações</TabsTrigger>
                <TabsTrigger value="relatórios">Relatórios</TabsTrigger>
                <TabsTrigger value="conquistas">Conquistas</TabsTrigger>
              </TabsList>

              <TabsContent value="publicacoes" className="space-y-6 mt-6">
                {publicacoes.map((post) => (
                  <Card key={post.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900">Ana Maria</h3>
                            <p className="text-sm text-slate-600">{post.data}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Badge variant="outline" className="mb-3">{post.categoria}</Badge>
                      <h4 className="text-lg font-semibold text-slate-900 mb-2">{post.titulo}</h4>
                      <p className="text-slate-700 mb-4">{post.conteudo}</p>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                        <div className="flex items-center space-x-4">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={handleLike}
                            className={isLiked ? "text-red-600" : "text-slate-600"}
                          >
                            <Heart className={`w-4 h-4 mr-1 ${isLiked ? 'fill-current' : ''}`} />
                            {likes}
                          </Button>
                          <Button variant="ghost" size="sm" className="text-slate-600">
                            <MessageCircle className="w-4 h-4 mr-1" />
                            {post.comentarios}
                          </Button>
                          <Button variant="ghost" size="sm" className="text-slate-600">
                            <Share2 className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-slate-600">
                            <Bookmark className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="flex items-center space-x-1 text-amber-600">
                          <Coins className="w-4 h-4" />
                          <span className="font-semibold">+{post.coins}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="relatórios" className="space-y-6 mt-6">
                {relatorios.map((relatorio) => (
                  <Card key={relatorio.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-lg font-semibold text-slate-900">{relatorio.titulo}</h4>
                          <p className="text-sm text-slate-600">{relatorio.periodo}</p>
                        </div>
                        <Badge variant={relatorio.status === "Concluído" ? "default" : "secondary"}>
                          {relatorio.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">{relatorio.eficiencia}</div>
                          <div className="text-sm text-slate-600">Eficiência</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">{relatorio.projetos}</div>
                          <div className="text-sm text-slate-600">Projetos</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-amber-600">{relatorio.coins}</div>
                          <div className="text-sm text-slate-600">Coins</div>
                        </div>
                      </div>
                      <Button className="w-full">
                        <FileText className="w-4 h-4 mr-2" />
                        Ver Relatório Completo
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="conquistas" className="space-y-6 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <Award className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle>Analista Certificado</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-slate-700 mb-2">Concluiu certificação em Análise de Processos</p>
                      <Badge variant="secondary">Novembro 2024</Badge>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <Target className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle>Meta de Eficiência</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-slate-700 mb-2">Atingiu 94% de eficiência em projetos</p>
                      <Badge variant="secondary">Outubro 2024</Badge>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <TrendingUp className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle>Top Performer</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-slate-700 mb-2">Melhor desempenho do trimestre</p>
                      <Badge variant="secondary">Setembro 2024</Badge>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <Star className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle>1.000 Coins</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-slate-700 mb-2">Alcançou marco de 1.000 coins</p>
                      <Badge variant="secondary">Novembro 2024</Badge>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}