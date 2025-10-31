"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Settings, Globe, Package, User, Search, ChevronDown, ChevronRight } from "lucide-react"

type SettingsSection =
  | "global"
  | "sales-pdv"
  | "sales-commission"
  | "sales-general"
  | "fiscal-taxes"
  | "fiscal-accounting"
  | "fiscal-general"
  | "inventory-stock"
  | "inventory-warehouse"
  | "inventory-general"
  | "user"

interface NavigationItem {
  id: string
  label: string
  icon: any
  submodules?: {
    id: SettingsSection
    label: string
  }[]
}

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<SettingsSection>("global")
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedModules, setExpandedModules] = useState<string[]>(["sales"])

  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY")
  const [currency, setCurrency] = useState("BRL")
  const [language, setLanguage] = useState("pt-BR")
  const [timezone, setTimezone] = useState("America/Sao_Paulo")

  const [autoInvoice, setAutoInvoice] = useState(true)
  const [taxCalculation, setTaxCalculation] = useState(false)
  const [lowStockAlert, setLowStockAlert] = useState(true)
  const [stockThreshold, setStockThreshold] = useState("10")

  const [emailNotifications, setEmailNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [compactView, setCompactView] = useState(false)

  const navigationItems: NavigationItem[] = [
    { id: "global", label: "Configurações Globais", icon: Globe },
    {
      id: "sales",
      label: "Vendas",
      icon: Package,
      submodules: [
        { id: "sales-pdv", label: "PDV" },
        { id: "sales-commission", label: "Comissão" },
        { id: "sales-general", label: "Geral" },
      ],
    },
    {
      id: "fiscal",
      label: "Fiscal",
      icon: Settings,
      submodules: [
        { id: "fiscal-taxes", label: "Impostos" },
        { id: "fiscal-accounting", label: "Contabilidade" },
        { id: "fiscal-general", label: "Geral" },
      ],
    },
    {
      id: "inventory",
      label: "Estoque",
      icon: Package,
      submodules: [
        { id: "inventory-stock", label: "Controle de Estoque" },
        { id: "inventory-warehouse", label: "Armazém" },
        { id: "inventory-general", label: "Geral" },
      ],
    },
    { id: "user", label: "Preferências do Usuário", icon: User },
  ]

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => (prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]))
  }

  const handleSave = () => {
    // Handle save logic here
    console.log("Settings saved")
  }

  const handleCancel = () => {
    // Handle cancel logic here
    console.log("Changes cancelled")
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-border bg-card">
        <div className="sticky top-0 flex h-screen flex-col">
          <div className="p-6">
            <h1 className="text-2xl font-semibold text-foreground">Configurações</h1>
            <p className="mt-1 text-sm text-muted-foreground">Gerencie as preferências da aplicação</p>
          </div>

          {/* Search */}
          <div className="px-4 pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar configurações..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <Separator />

          <nav className="flex-1 space-y-1 overflow-y-auto p-4">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const hasSubmodules = item.submodules && item.submodules.length > 0
              const isExpanded = expandedModules.includes(item.id)

              return (
                <div key={item.id}>
                  <button
                    onClick={() => {
                      if (hasSubmodules) {
                        toggleModule(item.id)
                      } else {
                        setActiveSection(item.id as SettingsSection)
                      }
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      activeSection === item.id && !hasSubmodules
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {hasSubmodules &&
                      (isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />)}
                  </button>

                  {/* Submodules */}
                  {hasSubmodules && isExpanded && (
                    <div className="ml-4 mt-1 space-y-1 border-l border-border pl-3">
                      {item.submodules!.map((submodule) => (
                        <button
                          key={submodule.id}
                          onClick={() => setActiveSection(submodule.id)}
                          className={`flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                            activeSection === submodule.id
                              ? "bg-accent text-accent-foreground font-medium"
                              : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                          }`}
                        >
                          {submodule.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <div className="mx-auto max-w-4xl p-8">
          {activeSection === "global" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-semibold text-foreground">Configurações Globais</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Configure preferências gerais que se aplicam a todos os módulos
                </p>
              </div>

              <Separator />

              <div className="space-y-6">
                {/* Date Format */}
                <div className="space-y-2">
                  <Label htmlFor="date-format">Formato de Data</Label>
                  <Select value={dateFormat} onValueChange={setDateFormat}>
                    <SelectTrigger id="date-format">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Escolha como as datas são exibidas na aplicação</p>
                </div>

                {/* Currency */}
                <div className="space-y-2">
                  <Label htmlFor="currency">Moeda Padrão</Label>
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger id="currency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="BRL">BRL - Real Brasileiro</SelectItem>
                      <SelectItem value="USD">USD - Dólar Americano</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="GBP">GBP - Libra Esterlina</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Defina a moeda padrão para transações financeiras</p>
                </div>

                {/* Language */}
                <div className="space-y-2">
                  <Label htmlFor="language">Idioma</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger id="language">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                      <SelectItem value="en">Inglês</SelectItem>
                      <SelectItem value="es">Espanhol</SelectItem>
                      <SelectItem value="fr">Francês</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Selecione o idioma preferido da interface</p>
                </div>

                {/* Timezone */}
                <div className="space-y-2">
                  <Label htmlFor="timezone">Fuso Horário</Label>
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger id="timezone">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/Sao_Paulo">Brasília (BRT)</SelectItem>
                      <SelectItem value="America/Manaus">Manaus (AMT)</SelectItem>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="America/New_York">Nova York</SelectItem>
                      <SelectItem value="Europe/London">Londres</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Defina seu fuso horário local para exibição precisa</p>
                </div>
              </div>
            </div>
          )}

          {activeSection === "sales-pdv" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-semibold text-foreground">PDV</h2>
                <p className="mt-2 text-sm text-muted-foreground">Configure as preferências do Ponto de Venda</p>
              </div>

              <Separator />

              <div className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="pdv-auto-print" className="text-base">
                      Impressão Automática de Cupom
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Imprimir cupom fiscal automaticamente após finalizar venda
                    </p>
                  </div>
                  <Switch id="pdv-auto-print" defaultChecked />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pdv-payment">Forma de Pagamento Padrão</Label>
                  <Select defaultValue="dinheiro">
                    <SelectTrigger id="pdv-payment">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dinheiro">Dinheiro</SelectItem>
                      <SelectItem value="debito">Cartão de Débito</SelectItem>
                      <SelectItem value="credito">Cartão de Crédito</SelectItem>
                      <SelectItem value="pix">PIX</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pdv-discount">Desconto Máximo Permitido (%)</Label>
                  <Input id="pdv-discount" type="number" placeholder="10" defaultValue="10" />
                  <p className="text-xs text-muted-foreground">
                    Descontos acima deste valor requerem aprovação do gerente
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeSection === "sales-commission" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-semibold text-foreground">Comissão</h2>
                <p className="mt-2 text-sm text-muted-foreground">Gerencie as configurações de comissão de vendas</p>
              </div>

              <Separator />

              <div className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="commission-auto" className="text-base">
                      Cálculo Automático de Comissão
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Calcular comissão automaticamente ao finalizar venda
                    </p>
                  </div>
                  <Switch id="commission-auto" defaultChecked />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="commission-rate">Taxa de Comissão Padrão (%)</Label>
                  <Input id="commission-rate" type="number" placeholder="5" defaultValue="5" />
                  <p className="text-xs text-muted-foreground">Percentual padrão de comissão sobre vendas</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="commission-type">Tipo de Comissão</Label>
                  <Select defaultValue="valor-venda">
                    <SelectTrigger id="commission-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="valor-venda">Sobre Valor da Venda</SelectItem>
                      <SelectItem value="lucro">Sobre Lucro</SelectItem>
                      <SelectItem value="mista">Mista</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {activeSection === "sales-general" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-semibold text-foreground">Vendas - Geral</h2>
                <p className="mt-2 text-sm text-muted-foreground">Configurações gerais do módulo de vendas</p>
              </div>

              <Separator />

              <div className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="auto-invoice" className="text-base">
                      Geração Automática de Nota Fiscal
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Gerar nota fiscal automaticamente quando pedidos são confirmados
                    </p>
                  </div>
                  <Switch id="auto-invoice" checked={autoInvoice} onCheckedChange={setAutoInvoice} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="payment-terms">Prazo de Pagamento Padrão</Label>
                  <Select defaultValue="30-dias">
                    <SelectTrigger id="payment-terms">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="a-vista">À Vista</SelectItem>
                      <SelectItem value="15-dias">15 Dias</SelectItem>
                      <SelectItem value="30-dias">30 Dias</SelectItem>
                      <SelectItem value="60-dias">60 Dias</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="order-prefix">Prefixo de Pedido</Label>
                  <Input id="order-prefix" type="text" placeholder="PED" defaultValue="PED" />
                  <p className="text-xs text-muted-foreground">Prefixo usado na numeração de pedidos de venda</p>
                </div>
              </div>
            </div>
          )}

          {activeSection === "fiscal-taxes" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-semibold text-foreground">Impostos</h2>
                <p className="mt-2 text-sm text-muted-foreground">Configure o cálculo e gestão de impostos</p>
              </div>

              <Separator />

              <div className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="tax-calc" className="text-base">
                      Cálculo Automático de Impostos
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Calcular impostos automaticamente com base na localização
                    </p>
                  </div>
                  <Switch id="tax-calc" checked={taxCalculation} onCheckedChange={setTaxCalculation} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tax-regime">Regime Tributário</Label>
                  <Select defaultValue="simples">
                    <SelectTrigger id="tax-regime">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="simples">Simples Nacional</SelectItem>
                      <SelectItem value="presumido">Lucro Presumido</SelectItem>
                      <SelectItem value="real">Lucro Real</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="icms-rate">Alíquota ICMS Padrão (%)</Label>
                  <Input id="icms-rate" type="number" placeholder="18" defaultValue="18" />
                </div>
              </div>
            </div>
          )}

          {activeSection === "fiscal-accounting" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-semibold text-foreground">Contabilidade</h2>
                <p className="mt-2 text-sm text-muted-foreground">Gerencie configurações contábeis e fiscais</p>
              </div>

              <Separator />

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="fiscal-year">Início do Ano Fiscal</Label>
                  <Select defaultValue="janeiro">
                    <SelectTrigger id="fiscal-year">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="janeiro">Janeiro</SelectItem>
                      <SelectItem value="abril">Abril</SelectItem>
                      <SelectItem value="julho">Julho</SelectItem>
                      <SelectItem value="outubro">Outubro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accounting-method">Método Contábil</Label>
                  <Select defaultValue="competencia">
                    <SelectTrigger id="accounting-method">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="competencia">Regime de Competência</SelectItem>
                      <SelectItem value="caixa">Regime de Caixa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="auto-reconciliation" className="text-base">
                      Conciliação Automática
                    </Label>
                    <p className="text-sm text-muted-foreground">Conciliar lançamentos contábeis automaticamente</p>
                  </div>
                  <Switch id="auto-reconciliation" />
                </div>
              </div>
            </div>
          )}

          {activeSection === "fiscal-general" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-semibold text-foreground">Fiscal - Geral</h2>
                <p className="mt-2 text-sm text-muted-foreground">Configurações gerais do módulo fiscal</p>
              </div>

              <Separator />

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="cnpj">CNPJ da Empresa</Label>
                  <Input id="cnpj" type="text" placeholder="00.000.000/0000-00" />
                  <p className="text-xs text-muted-foreground">Cadastro Nacional de Pessoa Jurídica</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ie">Inscrição Estadual</Label>
                  <Input id="ie" type="text" placeholder="000.000.000.000" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="im">Inscrição Municipal</Label>
                  <Input id="im" type="text" placeholder="00000000" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="certificate">Certificado Digital</Label>
                  <Input id="certificate" type="file" accept=".pfx,.p12" />
                  <p className="text-xs text-muted-foreground">
                    Certificado A1 para emissão de notas fiscais eletrônicas
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeSection === "inventory-stock" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-semibold text-foreground">Controle de Estoque</h2>
                <p className="mt-2 text-sm text-muted-foreground">Configure alertas e gestão de estoque</p>
              </div>

              <Separator />

              <div className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="low-stock" className="text-base">
                      Alertas de Estoque Baixo
                    </Label>
                    <p className="text-sm text-muted-foreground">Receber notificações quando o estoque estiver baixo</p>
                  </div>
                  <Switch id="low-stock" checked={lowStockAlert} onCheckedChange={setLowStockAlert} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stock-threshold">Limite de Estoque Baixo</Label>
                  <Input
                    id="stock-threshold"
                    type="number"
                    value={stockThreshold}
                    onChange={(e) => setStockThreshold(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">Alertar quando o estoque cair abaixo desta quantidade</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stock-method">Método de Avaliação</Label>
                  <Select defaultValue="peps">
                    <SelectTrigger id="stock-method">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="peps">PEPS (Primeiro a Entrar, Primeiro a Sair)</SelectItem>
                      <SelectItem value="ueps">UEPS (Último a Entrar, Primeiro a Sair)</SelectItem>
                      <SelectItem value="medio">Custo Médio</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {activeSection === "inventory-warehouse" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-semibold text-foreground">Armazém</h2>
                <p className="mt-2 text-sm text-muted-foreground">Configure localizações e gestão de armazéns</p>
              </div>

              <Separator />

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="default-warehouse">Armazém Padrão</Label>
                  <Select defaultValue="principal">
                    <SelectTrigger id="default-warehouse">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="principal">Armazém Principal</SelectItem>
                      <SelectItem value="secundario">Armazém Secundário</SelectItem>
                      <SelectItem value="loja">Loja Física</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="multi-warehouse" className="text-base">
                      Múltiplos Armazéns
                    </Label>
                    <p className="text-sm text-muted-foreground">Habilitar gestão de múltiplos armazéns</p>
                  </div>
                  <Switch id="multi-warehouse" />
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="location-tracking" className="text-base">
                      Rastreamento por Localização
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Rastrear produtos por corredor, prateleira e posição
                    </p>
                  </div>
                  <Switch id="location-tracking" />
                </div>
              </div>
            </div>
          )}

          {activeSection === "inventory-general" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-semibold text-foreground">Estoque - Geral</h2>
                <p className="mt-2 text-sm text-muted-foreground">Configurações gerais do módulo de estoque</p>
              </div>

              <Separator />

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="reorder-method">Método de Reposição</Label>
                  <Select defaultValue="manual">
                    <SelectTrigger id="reorder-method">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manual">Manual</SelectItem>
                      <SelectItem value="automatico">Automático</SelectItem>
                      <SelectItem value="sugerido">Sugerido</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="negative-stock" className="text-base">
                      Permitir Estoque Negativo
                    </Label>
                    <p className="text-sm text-muted-foreground">Permitir vendas mesmo com estoque zerado</p>
                  </div>
                  <Switch id="negative-stock" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="barcode-format">Formato de Código de Barras</Label>
                  <Select defaultValue="ean13">
                    <SelectTrigger id="barcode-format">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ean13">EAN-13</SelectItem>
                      <SelectItem value="ean8">EAN-8</SelectItem>
                      <SelectItem value="code128">Code 128</SelectItem>
                      <SelectItem value="qrcode">QR Code</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {activeSection === "user" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-semibold text-foreground">Preferências do Usuário</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Personalize sua experiência e configurações de notificação
                </p>
              </div>

              <Separator />

              <div className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="email-notif" className="text-base">
                      Notificações por E-mail
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Receber atualizações por e-mail sobre eventos importantes
                    </p>
                  </div>
                  <Switch id="email-notif" checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="dark-mode" className="text-base">
                      Modo Escuro
                    </Label>
                    <p className="text-sm text-muted-foreground">Usar tema escuro para a interface</p>
                  </div>
                  <Switch id="dark-mode" checked={darkMode} onCheckedChange={setDarkMode} />
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="compact-view" className="text-base">
                      Visualização Compacta
                    </Label>
                    <p className="text-sm text-muted-foreground">Exibir mais informações em menos espaço</p>
                  </div>
                  <Switch id="compact-view" checked={compactView} onCheckedChange={setCompactView} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="display-name">Nome de Exibição</Label>
                  <Input id="display-name" type="text" placeholder="João Silva" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Endereço de E-mail</Label>
                  <Input id="email" type="email" placeholder="joao@exemplo.com.br" />
                </div>
              </div>
            </div>
          )}

          <Separator className="my-8" />
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={handleCancel}>
              Cancelar
            </Button>
            <Button onClick={handleSave}>Salvar Alterações</Button>
          </div>
        </div>
      </main>
    </div>
  )
}
