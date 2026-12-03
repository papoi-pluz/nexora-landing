import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bike,
  Building2,
  Check,
  Copy,
  ExternalLink,
  FilePlus2,
  KeyRound,
  ShieldCheck,
  Smartphone,
  UserCheck
} from 'lucide-react';

interface PortalItem {
  id: string;
  step: string;
  title: string;
  role: string;
  description: string;
  url: string;
  displayPath: string;
  username?: string;
  password?: string;
  directAccessNote?: string;
  accentBar: string;
  iconBg: string;
  buttonBg: string;
  badgeText: string;
  badgeClass: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PORTALS: PortalItem[] = [
  {
    id: 'comercial',
    step: '01',
    title: 'Portal Comercial',
    role: 'Área Comercial Pluz',
    description:
      'Registra nuevas solicitudes de suministro, consulta historial y dispara al instante el enlace oficial por WhatsApp y correo.',
    url: 'https://pluz.eastus2.cloudapp.azure.com/comercial/',
    displayPath: 'pluz.eastus2.cloudapp.azure.com/comercial/',
    username: 'operador',
    password: 'operador123',
    accentBar: 'bg-[#3C5A9F]',
    iconBg: 'bg-[#3C5A9F]/10 text-[#3C5A9F]',
    buttonBg: 'bg-[#3C5A9F] hover:bg-[#314b87]',
    badgeText: 'Ingreso de órdenes',
    badgeClass: 'bg-blue-50 text-[#3C5A9F] border-blue-200/80',
    icon: FilePlus2
  },
  {
    id: 'cliente',
    step: '02',
    title: 'Portal Cliente',
    role: 'Cliente Solicitante',
    description:
      'Micro-web móvil sin descarga ni cuenta: pin GPS del predio, foto de fachada, turno, persona a cargo y mapa en vivo.',
    url: 'https://pluz.eastus2.cloudapp.azure.com/',
    displayPath: 'pluz.eastus2.cloudapp.azure.com/',
    directAccessNote: 'Acceso directo sin contraseña (enlace de agendamiento y seguimiento GPS)',
    accentBar: 'bg-[#6CAB5E]',
    iconBg: 'bg-[#6CAB5E]/15 text-[#467e3a]',
    buttonBg: 'bg-[#6CAB5E] hover:bg-[#5b984e]',
    badgeText: 'Sin login · Vía enlace',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    icon: Smartphone
  },
  {
    id: 'seguimiento',
    step: '03',
    title: 'Seguimiento SLA',
    role: 'Control y Supervisión Pluz',
    description:
      'Tablero en tiempo real de semáforos SLA de 3 y 5 días, escalamiento omnicanal, Voz IA automática y actas digitales.',
    url: 'https://pluz.eastus2.cloudapp.azure.com/seguimiento/',
    displayPath: 'pluz.eastus2.cloudapp.azure.com/seguimiento/',
    username: 'operador',
    password: 'operador123',
    accentBar: 'bg-[#0555FA]',
    iconBg: 'bg-[#0555FA]/10 text-[#0555FA]',
    buttonBg: 'bg-[#0555FA] hover:bg-[#0447d4]',
    badgeText: 'Monitoreo y SLA',
    badgeClass: 'bg-sky-50 text-[#0555FA] border-sky-200/80',
    icon: Activity
  },
  {
    id: 'contratista',
    step: '04',
    title: 'Portal Contratista',
    role: 'Despacho Equans',
    description:
      'Bandeja de citas confirmadas, gestión de capacidad AM/PM por zona y asignación de técnico motorizado con credencial.',
    url: 'https://pluz.eastus2.cloudapp.azure.com/contratista/',
    displayPath: 'pluz.eastus2.cloudapp.azure.com/contratista/',
    username: 'despacho.equans',
    password: 'equans123',
    accentBar: 'bg-[#FBC140]',
    iconBg: 'bg-[#FBC140]/20 text-amber-800',
    buttonBg: 'bg-[#222222] hover:bg-slate-800',
    badgeText: 'Despacho y flota',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200/80',
    icon: Building2
  },
  {
    id: 'motorizado',
    step: '05',
    title: 'App Motorizado',
    role: 'Técnico en Campo',
    description:
      'Hoja de ruta con fachada de referencia, alerta de salida en tiempo real, registro de llegada, foto de murete y firma digital.',
    url: 'https://pluz.eastus2.cloudapp.azure.com/motorizado/',
    displayPath: 'pluz.eastus2.cloudapp.azure.com/motorizado/',
    username: '49012345',
    password: 'tecnico123',
    accentBar: 'bg-[#D3135A]',
    iconBg: 'bg-[#D3135A]/10 text-[#D3135A]',
    buttonBg: 'bg-[#D3135A] hover:bg-[#b50e4c]',
    badgeText: 'Operación en ruta',
    badgeClass: 'bg-rose-50 text-[#D3135A] border-rose-200/80',
    icon: Bike
  }
];

function buildAllCredentialsText(): string {
  return PORTALS.map((p) => {
    const auth = p.username
      ? `Usuario: ${p.username} | Contraseña: ${p.password}`
      : p.directAccessNote || 'Acceso directo';
    return `${p.step}. ${p.title}: ${p.url}\n   ${auth}`;
  }).join('\n\n');
}

export default function App() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable on non-secure origins; ignore silently
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#222222] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <img
              src="/nexora-logo.png"
              alt="Nexora"
              className="h-5 sm:h-6 w-auto object-contain shrink-0"
            />
            <span className="h-5 w-px bg-slate-200 shrink-0" />
            <img
              src="/0015_logo.svg"
              alt="Pluz Energía Perú"
              className="h-6 sm:h-7 w-auto object-contain shrink-0"
            />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-1 text-[11px] font-semibold text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-[#6CAB5E] animate-pulse" />
              Entorno HTTPS en vivo
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#3C5A9F] via-[#0555FA] to-[#6CAB5E]" />

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3C5A9F]">
                <ShieldCheck className="w-4 h-4 text-[#6CAB5E]" />
                <span>Nexora · Solución Pluz Conecta</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#222222]">
                Centro de Acceso a Plataformas
              </h1>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Accede en un clic a los cinco portales conectados en tiempo real y copia directamente las credenciales de cada perfil para la demostración en vivo.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy('all', buildAllCredentialsText())}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition cursor-pointer"
              >
                {copiedKey === 'all' ? (
                  <>
                    <Check className="w-4 h-4 text-[#6CAB5E]" />
                    <span>Accesos copiados</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#3C5A9F]" />
                    <span>Copiar todos los accesos</span>
                  </>
                )}
              </button>
              <a
                href="https://pluz.eastus2.cloudapp.azure.com/comercial/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3C5A9F] hover:bg-[#314b87] text-xs font-semibold text-white shadow-xs transition"
              >
                <span>Iniciar flujo en Comercial</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Connected flow strip */}
          <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {PORTALS.map((portal) => (
              <a
                key={portal.id}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 rounded-xl bg-[#F7F7F7] hover:bg-blue-50/60 border border-slate-200/70 hover:border-[#3C5A9F]/30 px-3 py-2 transition"
              >
                <span className="text-[11px] font-extrabold text-[#3C5A9F] tabular-nums">
                  {portal.step}
                </span>
                <span className="text-xs font-semibold text-slate-700 group-hover:text-[#3C5A9F] truncate">
                  {portal.title}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Cards Grid */}
        <section aria-label="Portales del ecosistema" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PORTALS.map((portal) => {
            const Icon = portal.icon;
            const userKey = `${portal.id}-user`;
            const passKey = `${portal.id}-pass`;

            return (
              <article
                key={portal.id}
                className="relative bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition overflow-hidden flex flex-col"
              >
                <div className={`h-1.5 w-full ${portal.accentBar}`} />

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${portal.iconBg}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Paso {portal.step} · {portal.role}
                          </div>
                          <h2 className="text-base font-bold text-[#222222] truncate">
                            {portal.title}
                          </h2>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${portal.badgeClass}`}
                      >
                        {portal.badgeText}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {portal.description}
                    </p>

                    <div className="rounded-lg bg-slate-50 border border-slate-200/70 px-3 py-1.5 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-slate-600 truncate">
                        {portal.displayPath}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(`${portal.id}-url`, portal.url)}
                        className="text-slate-400 hover:text-[#3C5A9F] shrink-0 p-1 transition cursor-pointer"
                        title="Copiar enlace"
                      >
                        {copiedKey === `${portal.id}-url` ? (
                          <Check className="w-3.5 h-3.5 text-[#6CAB5E]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Credentials / Direct Access Box */}
                  <div className="space-y-3 pt-1">
                    {portal.username && portal.password ? (
                      <div className="rounded-xl bg-[#F7F7F7] border border-slate-200/80 p-3 space-y-2 text-xs">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                          <KeyRound className="w-3.5 h-3.5 text-[#3C5A9F]" />
                          <span>Credenciales de acceso</span>
                        </div>

                        <div className="flex items-center justify-between gap-2 bg-white rounded-lg border border-slate-200/70 px-2.5 py-1.5">
                          <div className="min-w-0">
                            <span className="text-[10px] text-slate-400 block leading-none mb-0.5">
                              Usuario
                            </span>
                            <code className="font-mono font-semibold text-[#222222] text-xs">
                              {portal.username}
                            </code>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(userKey, portal.username!)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3C5A9F] hover:text-[#0555FA] px-2 py-1 rounded-md hover:bg-blue-50 transition cursor-pointer"
                          >
                            {copiedKey === userKey ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#6CAB5E]" />
                                <span className="text-[#467e3a]">Copiado</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copiar</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 bg-white rounded-lg border border-slate-200/70 px-2.5 py-1.5">
                          <div className="min-w-0">
                            <span className="text-[10px] text-slate-400 block leading-none mb-0.5">
                              Contraseña
                            </span>
                            <code className="font-mono font-semibold text-[#222222] text-xs">
                              {portal.password}
                            </code>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(passKey, portal.password!)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3C5A9F] hover:text-[#0555FA] px-2 py-1 rounded-md hover:bg-blue-50 transition cursor-pointer"
                          >
                            {copiedKey === passKey ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#6CAB5E]" />
                                <span className="text-[#467e3a]">Copiado</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copiar</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/70 p-3 text-xs text-emerald-900 flex items-start gap-2.5">
                        <UserCheck className="w-4 h-4 text-[#6CAB5E] shrink-0 mt-0.5" />
                        <div className="space-y-0.5">
                          <div className="font-bold text-[11px] uppercase tracking-wider text-emerald-800">
                            Acceso directo sin contraseña
                          </div>
                          <p className="text-[11px] text-emerald-800/90 leading-relaxed">
                            {portal.directAccessNote}
                          </p>
                        </div>
                      </div>
                    )}

                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white shadow-xs transition ${portal.buttonBg}`}
                    >
                      <span>Abrir {portal.title}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2.5">
            <img src="/nexora-logo.png" alt="Nexora" className="h-3.5 w-auto object-contain" />
            <span>·</span>
            <span>Plataforma Pluz Conecta · Infraestructura Azure HTTPS</span>
          </div>
          <span>5 módulos sincronizados en tiempo real</span>
        </div>
      </footer>
    </div>
  );
}
