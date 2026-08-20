export default function Header() {
  return (
    <header className="bg-red-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">🚨 SOS Petrópolis</h1>
            <p className="text-red-100">Sistema Comunitário de Mapeamento de Risco e Alertas</p>
          </div>
        </div>
      </div>
    </header>
  );
}
