import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, senha } = await request.json();

    // Credenciais de demonstração conforme o documento
    const DEMO_EMAIL = 'anamaria@5s.com';
    const DEMO_SENHA = 'senha123';

    if (email === DEMO_EMAIL && senha === DEMO_SENHA) {
      return NextResponse.json({
        success: true,
        message: 'Login realizado com sucesso!',
        user: {
          email: DEMO_EMAIL,
          nome: 'Ana Maria',
          matricula: '0012345',
          cargo: 'Analista Junior'
        }
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'Credenciais inválidas. Use as credenciais de demonstração.'
      }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Erro ao processar login'
    }, { status: 500 });
  }
}