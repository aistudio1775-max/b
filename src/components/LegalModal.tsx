import React from 'react';
import { X, Shield, FileText, Lock, Check } from 'lucide-react';
import { LegalDocType } from '../types';
import { MASIA_INFO } from '../data/masiaData';

interface LegalModalProps {
  type: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const getContent = () => {
    switch (type) {
      case 'aviso-legal':
        return {
          title: 'Aviso Legal & Información General',
          subtitle: 'Cumplimiento con la Ley 34/2002 de Servicios de la Sociedad de la Información (LSSI-CE)',
          body: (
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed font-light">
              <p>
                En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico, se informa que este sitio web pertenece a la titularidad de la administración y explotación de la masía rural <strong>La Vila d'Argençola</strong>, situada en Argençola, Bages (Barcelona), Cataluña.
              </p>
              <h4 className="font-serif font-bold text-base text-slate-900 mt-4">1. Registro Turístico</h4>
              <p>
                El alojamiento rural opera con habilitación legal para uso turístico y de hospedaje de acuerdo con la normativa de la Generalitat de Catalunya sobre alojamientos rurales y viviendas de uso turístico (HUTCC / Allotjament Rural).
              </p>
              <h4 className="font-serif font-bold text-base text-slate-900 mt-4">2. Propiedad Intelectual</h4>
              <p>
                Todos los contenidos, fotografías, textos, logotipos y diseños exhibidos en este sitio web son propiedad exclusiva de La Vila d'Argençola o cuentan con las preceptivas licencias de uso, quedando expresamente prohibida su reproducción o distribución sin autorización previa por escrito.
              </p>
            </div>
          ),
        };
      case 'privacidad':
        return {
          title: 'Política de Privacidad y Protección de Datos',
          subtitle: 'Conforme al Reglamento General de Protección de Datos (RGPD UE 2016/679) y LOPDGDD 3/2018',
          body: (
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed font-light">
              <p>
                En <strong>La Vila d'Argençola</strong> tratamos la información facilitada por los usuarios y huéspedes con el único fin de gestionar las solicitudes de información, reservas de alojamiento y la comunicación directa relativa a su estancia.
              </p>
              <h4 className="font-serif font-bold text-base text-slate-900 mt-4">Responsable del Tratamiento</h4>
              <p>
                La Vila d'Argençola · Correo de contacto: <em>{MASIA_INFO.email}</em> · Teléfono: <em>{MASIA_INFO.phone}</em>.
              </p>
              <h4 className="font-serif font-bold text-base text-slate-900 mt-4">Derechos de los Usuarios</h4>
              <p>
                Usted tiene derecho a acceder a sus datos personales, rectificar los datos inexactos o solicitar su supresión en cualquier momento enviando un correo a la dirección de contacto ({MASIA_INFO.email}).
              </p>
            </div>
          ),
        };
      case 'cookies':
        return {
          title: 'Política de Cookies',
          subtitle: 'Información sobre cookies técnicas y funcionales',
          body: (
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed font-light">
              <p>
                Este sitio web utiliza exclusivamente cookies técnicas necesarias para el correcto funcionamiento de la navegación, accesibilidad y preferencias básicas del usuario.
              </p>
              <p>
                No se utilizan cookies publicitarias de terceros ni se realiza perfilado comercial invasivo sin el consentimiento explícito del usuario.
              </p>
            </div>
          ),
        };
      case 'condiciones':
        return {
          title: 'Condiciones de Estancia y Normas de la Masía',
          subtitle: 'Normativa de convivencia, fianza y uso responsable de las 166 ha',
          body: (
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed font-light">
              <p>
                Para garantizar la conservación del patrimonio histórico y el respeto del entorno natural de la finca:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Capacidad:</strong> No está permitido exceder la capacidad máxima pactada en la reserva.</li>
                <li><strong>Entorno natural y fuego:</strong> La zona de barbacoa debe utilizarse con máxima precaución y siguiendo la normativa forestal vigente de Cataluña. Prohibido hacer fuego fuera de los espacios habilitados.</li>
                <li><strong>Mascotas:</strong> Son bienvenidas con aviso previo y compromiso de respeto a las instalaciones y mobiliario.</li>
                <li><strong>Horarios:</strong> Check-in a partir de las 16:00 h y Check-out antes de las 11:00 h (ampliable según disponibilidad).</li>
              </ul>
            </div>
          ),
        };
      default:
        return { title: '', subtitle: '', body: null };
    }
  };

  const content = getContent();

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-xs border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-200 flex items-start justify-between bg-slate-50">
          <div>
            <h3 className="font-serif text-2xl font-bold text-slate-900">
              {content.title}
            </h3>
            <p className="text-[11px] text-slate-400 uppercase tracking-[0.2em] mt-1">
              {content.subtitle}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-200 text-slate-600 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {content.body}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xs"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
